const express=require('express')
const app=express();
const path=require('path')
const bodyParser=require('body-parser')
const formRouter=require('./router/formRouter')
const submitForm=require('./router/submitRouter');
const fs=require('fs');


app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json())

let dataFolder=path.join(__dirname,'data')
const dataFile=path.join(dataFolder,'user.json')

if(!fs.existsSync(dataFolder)){
  fs.mkdirSync(dataFolder)
}

if(!fs.existsSync(dataFile)){
  fs.writeFileSync(dataFile,JSON.stringify([]))
}


  const users = JSON.parse(fs.readFileSync(dataFile));
// Handle form submission
app.post('/submit', (req, res) => {
    const { name, password } = req.body;

    if (!name  || !password) {
        return res.send('All fields are required!');
    }

  

    // Add new user
    users.push({ name,password });

    // Save back to file
    fs.writeFileSync(dataFile, JSON.stringify(users, null, 2));

    res.send(`Registration successful! <a href="/users">user all see</a>`);
});


// Route to display all users
app.get('/users', (req, res) => {
    

    // Create HTML to show users
    let html = '<ul>';
const seenNames = new Set();

users.map(user => {
    if (!seenNames.has(user.name)) {
        html += `<li>Name: ${user.name}, password: ${user.password}</li>`;
        seenNames.add(user.name); // mark this name as seen
    }
});
html += '</ul>';

res.send(html);
});

app.use('/',formRouter)
// app.use(submitForm)
app.use((req,res)=>{
   res.sendFile(path.join(__dirname,'./','view','404.html'))
})
let Portost=3000;

app.listen(Portost,()=>{
  console.log("your server is ready http://localhost"+Portost)
})