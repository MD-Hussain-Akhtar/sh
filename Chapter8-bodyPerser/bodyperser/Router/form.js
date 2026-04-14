const express=require('express');
const path=require('path')
const formRouter=express.Router()
formRouter.get('/home',(req,res)=>{
    res.sendFile(path.join(__dirname,'../','views','form.html'))
     console.log("form painal")
})
module.exports=formRouter