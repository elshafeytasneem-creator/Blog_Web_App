# 📝 Blog Web App

A simple blog application built with **Node.js** and **Express.js** as a project in my full-stack development course. It lets users create, view, edit, and delete blog posts, and it demonstrates the core ideas of server-side web development: routing, middleware, templating, and handling form data.

## ✨ Features

- Create a new blog post
- View all posts on the home page
- Read a single post
- Edit an existing post
- Delete a post
- Responsive, clean layout

## 🛠️ Built With

- [Node.js](https://nodejs.org/) – JavaScript runtime
- [Express.js](https://expressjs.com/) – web framework
- [EJS](https://ejs.co/) – templating engine for dynamic HTML
- HTML5 and CSS3
- Git and GitHub for version control

## 📂 Project Structure

```
Blog_Web_App/
├── public/            # Static files (CSS, images, client-side JS)
│   └── styles/
├── views/             # EJS templates
│   ├── partials/      # Header and footer
│   ├── index.ejs
│   ├── post.ejs
│   └── ...
├── index.js           # Main server file (routes + middleware)
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/elshafeytasneem-creator/Blog_Web_App.git

# Go into the project folder
cd Blog_Web_App

# Install dependencies
npm install
```

### Run the app

```bash
node index.js
```

Then open **http://localhost:3000** in your browser.

## 🧭 Routes

| Method | Route          | Description               |
| ------ | -------------- | ------------------------- |
| GET    | `/`            | Show all posts            |
| GET    | `/new`         | Form to create a post     |
| POST   | `/posts`       | Save a new post           |
| GET    | `/posts/:id`   | View a single post        |
| GET    | `/edit/:id`    | Form to edit a post       |
| POST   | `/edit/:id`    | Update a post             |
| POST   | `/delete/:id`  | Delete a post             |

## 📚 What I Learned

- Setting up an Express server and organizing a Node.js project
- Handling GET and POST requests and using route parameters
- Using middleware such as `express.static` and `body-parser` / `express.urlencoded`
- Passing data from Express to EJS templates and reusing partials
- Implementing CRUD operations
- Using Git and GitHub to track and publish my work

## ⚠️ Limitations

Posts are stored in memory, so they reset when the server restarts. There is no database or user authentication yet.

## 🔮 Future Improvements

- Store posts in a database (MongoDB or PostgreSQL)
- Add user accounts and authentication
- Add timestamps, categories, and search
- Deploy online (Render, Railway, etc.)

## 👩‍💻 Author

**Tasneem Elshafey**
GitHub: [@elshafeytasneem-creator](https://github.com/elshafeytasneem-creator)

## 🙏 Acknowledgements

Built as part of a full-stack web development course.
