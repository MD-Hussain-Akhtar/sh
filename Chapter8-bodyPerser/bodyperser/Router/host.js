const express=require('express')
const path=require('path')
const hostRouter=express.Router();

hostRouter.post("/",(req,res)=>{

  const userName=req.body.username;
     res.render("dashboard", {
    userName: req.body.username,
    password: req.body.password
  });
})

module.exports=hostRouter