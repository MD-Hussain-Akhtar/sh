const express=require('express')
const formRouter=express.Router()
const path=require('path')

formRouter.get("",(req,res)=>{
    res.sendFile(path.join(__dirname,'../','view','form.html'))
    console.log("file is runing");
})

module.exports=formRouter