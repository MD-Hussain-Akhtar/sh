const express = require('express');
const { submitController, deleteProduct } = require('../controller/allControler');

const Submitrouter = express.Router();

// CREATE
Submitrouter.post('/submit', submitController);

// DELETE  ✅ ADD THIS
Submitrouter.get('/delete/:id', deleteProduct);

module.exports = Submitrouter;