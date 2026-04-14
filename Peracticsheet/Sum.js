

const Addiction=(req,res)=>{
    
    const body=[];
    req.on('data',(chunk)=>{
        body.push(chunk);
        console.log(chunk)
        
    })
    req.on('end',()=>{
        const pairents= Buffer.concat(body).toString();
        const parms=new URLSearchParams(pairents);
        const first=parms.get('firstNumber');
        const second=parms.get('SecondNumber');
        res.setHeader('Content-Type','text/html');
        const Result=Number(first)+Number(second);
        res.write("Addiction to number:- "+Result);
        
              
        

        return res.end();
    })

}

module.exports={Addiction}