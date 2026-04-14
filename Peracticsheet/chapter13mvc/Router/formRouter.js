const express = require('express');
const Formrouter = express.Router();

Formrouter.get('/', (req, res) => {
    res.render('Form');
});

module.exports = Formrouter;