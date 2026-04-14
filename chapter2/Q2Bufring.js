const http = require('http');
const fs = require('fs')

const server = http.createServer((req, res) => {
    console.log(req.url, req.method);
    if (req.url === '/') {
        res.setHeader("Content-Type", 'text/html');
        let form = '<form action="/submit-details" method="POST"> <input type="text" name="userName" placeholder="Enter your name"> <label for="male">Male</label><input type="radio" name="gender" value="male" id="male"><label for="female">Female</label><input type="radio" name="gender" value="   female   " id="female"><button type="submit">Submit</button> </form>';
        res.write(form)
        return res.end()
    } else if (req.url.toLowerCase() === '/submit-details' && req.method === "POST") {

        console.log('back to home page')
        const body = [];
        req.on('data', (chunk) => {
            console.log(chunk);
            body.push(chunk);
        })

        req.on('end', () => {
    const parsedBody = Buffer.concat(body).toString();
//     const Objectbody = {};        ek ya type sa bhi kar sakta hai
//    const prams=new URLSearchParams(parsedBody);
//     for (const [key, value] of  prams.entries()) {
//         Objectbody[key] = value.trim(); // remove extra spaces
//     }
const Objectbody=Object.fromEntries(parsedBody) //ya type sa bhi kar sakta hai

    let StudentData;

    try {
        const fileData = fs.readFileSync('demo.json', 'utf-8');
        StudentData = JSON.parse(fileData);
    } catch (err) {
        StudentData = { students: [] }; // if file doesn't exist
    }

    StudentData.students.push(Objectbody);
  console.log(StudentData)
  console.log(Objectbody)
    fs.writeFileSync('demo.json', JSON.stringify(StudentData, null, 2));
});

        res.statusCode = 302;
        res.setHeader('Location', '/')
        return res.end();
    }
})

const PORT = 5000;

server.listen(PORT, () => {
    console.log("server is runing locallhost:" + PORT);
})