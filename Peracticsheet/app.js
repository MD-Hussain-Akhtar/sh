const { Addiction } = require('./Sum')

const app = (req, res) => {

    console.log(req.url, req.method)
    if (req.url === '/') {

        res.setHeader('Content-type', 'text/html');
        res.write("Welcome to my calculater app:");
        res.write('<a href="/calCulater">got to calculater</a>')
        return res.end();
    } else if (req.url === "/calCulater") {
        res.setHeader('Content-type', 'text/html')
        res.write(`<form action="/submit" method="POST">
                    <h1>go to calculater</h1>
                    <input type="text" placeholder='first Number' name="firstNumber">
                    <input type="text" placeholder="Second Number" name="SecondNumber">
                    <button type="/submit">Add</button>
                    </form>`);
        return res.end();
    } else if (req.url === '/submit' && req.method === 'POST') {

        return Addiction(req, res)
       
    }

}

module.exports = { app }