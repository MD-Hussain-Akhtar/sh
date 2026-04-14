const http=require('http');
const fs=require('fs');
const { URLSearchParams } = require('url');

const server=http.createServer((req,res)=>{
    console.log(req.method,req.url)

    const totalData={};
    if(req.url ==="/"){
        res.setHeader('Content-type','text/html');
        res.write('<html> <head><title>First node js code</title><head>');
        res.write('<body> <form action="/submit" method="POST"> <input type="text" name="username" placeholder="Enter your name"/><br/><input type="email" name="email" placeholder="Enter your email"/><br/><button type="submit">Submit</button></form></body></html>');
        return res.end()
    }else if(req.url.toLowerCase() ==="/submit" && req.method=="POST"){
         const body=[];
         req.on('data',(chunk)=>{
            console.log(chunk);
            body.push(chunk)
         });
      req.on('end',()=>{
        const parsentBody=new Buffer.concat(body).toString();
        console.log(parsentBody)
        const parms=new URLSearchParams(parsentBody);
        const bodyObject={};
        for(const [key,value]of parms.entries()){
                       bodyObject[key]=value;
        }

             console.log(bodyObject);
      })
        fs.writeFileSync('user.txt','Hussain Akhtar');
        res.statusCode=302;
        res.setHeader('Location','/')
        res.end();
          
    }
})

const  PORT=3000;
server.listen(PORT,()=>{
    console.log("Server isruning localhost"+PORT)
})