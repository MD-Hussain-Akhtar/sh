const express = require('express');
const app = express();
const fs = require('fs');
const bodyParser = require('body-parser');
const Formrouter = require('./Router/formRouter');
const Submitrouter = require('./Router/submitRouter');
const { deleteProduct } = require('./controller/allControler');

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');


app.use('/',Formrouter);
app.use('/',Submitrouter);

app.listen(4000, () => {
    console.log("server is running on port 4000");
});