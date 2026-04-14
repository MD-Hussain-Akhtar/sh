const exptress = require("express");
const { contactController } = require("../conternal/Controler");
const contRouter = exptress.Router();
contRouter.get("/Contact",contactController);

module.exports = contRouter;