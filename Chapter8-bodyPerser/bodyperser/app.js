const express = require('express');
const app = express();
const formRouter = require('./Router/form');
const hostRouter = require('./Router/host');

// Body parser
app.use(express.urlencoded({ extended: true }));

// EJS setup
app.set("view engine", "ejs");  // ✅ views folder default hai, ab extra set karne ki zarurat nahi

// Routers
app.use(formRouter);
app.use("/host", hostRouter);

// Home route
app.get('/', (req, res) => {
  res.send(`<h1>Welcome to body-parser demo</h1>
            <a href="/home">Go to home</a>`);
});

// 404 handler
app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});