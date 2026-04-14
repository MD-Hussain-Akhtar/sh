const express = require("express");
const HostRouter = express.Router();

HostRouter.get("/host", (req, res) => {
  res.render("Host",{active:"Host"});
});

module.exports = HostRouter;