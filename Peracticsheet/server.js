const http=require('http');
const { app }= require('./app');
const server=http.createServer(app);

const PORT=4000;
server.listen(PORT,()=>{
    console.log("Server is Runing https://localhost:"+PORT);
})