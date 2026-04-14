const express = require("express");
const { navController } = require("../conternal/Controler");
const NavaRouter = express.Router();

NavaRouter.get("/",navController);

module.exports = NavaRouter;