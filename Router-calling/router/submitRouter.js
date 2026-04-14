const express=require('express')
const submitForm=express.Router()

submitForm.post('/submit',(req,res)=>{
    res.send(`Name: ${req.body.username}`)
   const {username,password}=req.body;
   console.log(username)
   console.log(password)
})

module.exports=submitForm