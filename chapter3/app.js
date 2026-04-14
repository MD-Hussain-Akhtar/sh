const http = require('http');

const Server = http.createServer((req, res) => {

    console.log(req.url, req.method);

    if (req.url === "/") {
        res.write("hussain akhter");
        let a=10;
       
    
        res.end();   // 👈 ये जरूरी है
    }




});

const PORT = 3000;

Server.listen(PORT, () => {
    console.log("your server is ready " + PORT);
});