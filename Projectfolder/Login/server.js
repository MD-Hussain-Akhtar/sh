const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// signup
app.post('/signup', (req, res) => {
    const { username, password } = req.body;

    let users = JSON.parse(fs.readFileSync('users.json'));

    const exists = users.find(u => u.username === username);
    if (exists) {
        return res.send('User already exists ❌');
    }

    users.push({ username, password });

    fs.writeFileSync('users.json', JSON.stringify(users, null, 2));

    res.send('Account created ✅');
});

// login
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    let users = JSON.parse(fs.readFileSync('users.json'));

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        res.send('Login successful ✅');
    } else {
        res.send('Invalid credentials ❌');
    }
});

app.listen(4000, () => console.log('http://localhost:4000'));