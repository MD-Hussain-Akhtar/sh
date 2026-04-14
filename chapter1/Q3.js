const http=require('http')
const fs=require("fs")
const sh=http.createServer((req,res)=>{
  console.log(req.url,req.headers,req.method)
  if(req.url==="/" ){
    res.setHeader("Content-Type","text/html")
    res.write("<h1>hello word</h1>")
    res.write(
      `
        <form action="/submit-details" method="POST">
        <input type="text" placeholder="Enter your name" name="user_name">
        <label for="male">Male</label>
         <input type="radio" name="gender"  value="male" id="male">
        <label for="female">Female</label>
            <input type="radio" name="gender"  value="female" id="female">
        <button type="submit">Submit</button>
    </form>
      `
    )
    return res.end()
  }else if(req.url.toLowerCase() ==="/submit-details" && req.method==="POST"){
    res.statusCode=302;
  fs.writeFileSync("Student_data.text","sdsd")
    res.setHeader("Location","/")
   return res.end()
  } else {
            res.setHeader('Content-Type', 'text/html');
            res.write('<html><head><title>First Node.js Code</title></head>');
            res.write('<body><h1>Home</h1></body></html>');
            res.end();
        }

})
const PORT=3000;
sh.listen(PORT ,()=>{
  console.log("your server is ready")
})