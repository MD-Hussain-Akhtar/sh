
const http=require('http')
const os=require('os')


const server=http.createServer((req,res)=>{
    console.log(req.url)
    res.setHeader('content-Type','text/html')
    let form=`
        <h2>Contact Form</h2>
       <form action="/submit" method="POST">
            <label>Full Name</label>
            <input type="text" name="name" placeholder="Enter your name"  required>
    
            <label>Email</label>
            <input type="email" name="email" placeholder="Enter your email" required>
    
            <label>Phone Number</label>
            <input type="tel" name="phone" placeholder="Enter your phone number">
    
            <label>Message</label>
            <textarea name="message" rows="4" placeholder="Write your message"></textarea>
    
            <button type="submit">Submit</button>
        </form>
    </div>
    `;
    if(req.url==='/'){  
        res.write(form)
}else if(req.url==='/submit' && req.method==='POST'){
const body=[]
  req.on('data',(chunk)=>{

    console.log(chunk);
    body.push(chunk)
  })
  req.on("end",()=>{
    const pairensbody={};
    const buffer= Buffer.concat(body).toString();
    console.log(buffer)
    for(const [key,value] of new URLSearchParams(buffer).entries()){
        pairensbody[key]=value;
    }

    console.log(pairensbody)
    console.log(os.networkInterfaces())
    
        res.statusCode=302;
    res.setHeader('location','/')
    
res.end();
  })
}
})

const PORT=3000;

server.listen(PORT,()=>{
    console.log("your server is ready")
})

