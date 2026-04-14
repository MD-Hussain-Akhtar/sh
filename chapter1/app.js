
const http=require('http')
const fs=require('fs')

const server=http.createServer((req,res)=>{
    console.log(req.url,req.headers,req.method);

if(req.url ==="/"){
res.setHeader('content-type','text/html');
//     res.write('<html <head><title>First node js code</title><head');
//     res.write('<body> <h1>hell hussain </h1></body></html>');
//     return res.end()
// }else if(req.url==="/pr"){
// res.setHeader('content-type','text/html');
//     res.write('<html <head><title>First node js code</title><head');
//     res.write('<body> <h1>Slect Product </h1></body></html>');
res.write('<html <head><title>First node js code</title><head');
res.write('<body> <form action="/submit-details" method="POST"> <input type="text" name="userName" placeholder="Enter your name"> <label for="male">Male</label> <input type="radio" name="gender" value="  male    " id="male"> <label for="female">Female</label> <input type="radio" name="gender" value="   female   " id="female"> <button type="submit">Submit</button> </form></body></html>');  


return res.end()
}else if(req.url.toLowerCase==='/submit-details' && req.method ==='POST'){
    fs.writeFileSync("userInfo.text","Hussain");
    res.statusCode(302);
    res.setHeader('location','/');

}
    
res.setHeader('content-type','text/html');
    res.write('<html <head><title>First node js code</title><head');
    res.write('<body> <h1>Home </h1></body></html>');
    res.end()
   
})

const PORT=3000;
server.listen(PORT,()=>{
    console.log("MY SERVER runing  "+PORT)
});