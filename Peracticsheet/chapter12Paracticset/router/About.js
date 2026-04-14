const express = require("express");

const AboutRouter = express.Router();

AboutRouter.get("/about",(req,res)=>{
    res.render("About",{active:"About"});
});

module.exports = AboutRouter;