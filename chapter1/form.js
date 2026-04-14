    const http = require('http');
    const fs = require('fs');

    const server = http.createServer((req, res) => {
        console.log(req.url, req.headers, req.method);

        if (req.url === "/") {
            res.setHeader('Content-Type', 'text/html');
            res.write('<html><head><title>First Node.js Code</title></head>');
            res.write('<body><form action="/submit-details" method="POST">');
            res.write('<input type="text" name="username" placeholder="Enter your name">');
            res.write('<label for="male">Male</label><input type="radio" name="gender" value="male" id="male">');
            res.write('<label for="female">Female</label><input type="radio" name="gender" value="female" id="female">');
            res.write('<button type="submit">Submit</button></form></body></html>');
            return res.end();
        } else if (req.url.toLowerCase() === '/submit-details' && req.method === 'POST') {
        
                fs.writeFileSync('userInfo.txt', "mallick ");
                res.statusCode = 302;
                res.setHeader('Location', '/');
                return res.end();
        
        
        } else {
            res.setHeader('Content-Type', 'text/html');
            res.write('<html><head><title>First Node.js Code</title></head>');
            res.write('<body><h1>Home</h1></body></html>');
            res.end();
        }
    });

    const PORT = 4000;
    server.listen(PORT, () => {
        console.log("My server running on port " + PORT);
    });