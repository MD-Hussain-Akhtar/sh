const express = require('express');
const app = express();
const bodyParser=require('body-parser')
// First middleware for all requests to "/"
app.use("/", (req, res, next) => {
    console.log("First middleware executed");
    next(); // pass control to next route
});

app.use(bodyParser.urlencoded())
// Route for GET /
app.get("/", (req, res) => {
    res.send(`
        <h2>Enter Your Name</h2>
        <form action="/submit" method="POST">
            <input type="text" name="username" placeholder="Enter name" required>
            <button type="submit">Submit</button>
        </form>
    `);
});

// Route for POST /home
app.post("/submit", (req, res) => {
    console.log("Second middleware executed");
    res.send("SH Page");
    console.log(req.body.username)
});

app.listen(3000, () => {
    console.log("Your server is ready at http://localhost:3000");
});