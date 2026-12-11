import express from "express";

const app = express();
const port = 3000;



// Middleware to parse URL-encoded data from HTML forms
app.use(express.urlencoded({ extended: true }));

// Global variable to store the username
let username = "";
let posts = [];
// Route to render the entry page (index.ejs)
app.get("/", (req, res) => {
  res.render("entry.ejs");
});

// 1. Change your POST route to REDIRECT instead of render
app.post("/create-post", (req, res) => {
  const newPost = {
    id: Date.now(),
    title: req.body.postTitle,
    content: req.body.postContent,
    pinned: false
  };
  
  posts.push(newPost);
  
  // Redirect to the home GET route instead of rendering directly
  res.redirect("/home"); 
});

// 2. Create a GET route specifically for rendering the home page
app.get("/home", (req, res) => {
  res.render("home.ejs", { username: username, posts: posts });
});

// (Optional: update your "/start" POST route to also redirect or render safely)
app.post("/start", (req, res) => {
  username = req.body.username;
  res.redirect("/home");
});


// Route to handle updating an existing post (No images version)
app.post("/edit-post/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find(p => p.id === postId);

  if (post) {
    post.title = req.body.postTitle;
    post.content = req.body.postContent;
  }
  
  res.redirect("/home");
});
// Route to handle deleting a post
app.post("/delete-post/:id", (req, res) => {
  const postId = Number(req.params.id);
  posts = posts.filter(p => p.id !== postId);
  res.redirect("/home");
});

// Start the server on port 3000
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});