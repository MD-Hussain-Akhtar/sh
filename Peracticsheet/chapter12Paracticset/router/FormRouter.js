const express = require("express");
const { FormController } = require("../conternal/Controler");
const FormRouter = express.Router();

FormRouter.get("/Form",FormController );
module.exports = FormRouter;
