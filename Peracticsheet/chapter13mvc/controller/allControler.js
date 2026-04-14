const path=require('path');
const fs=require('fs');


let ProductData=[]
exports.submitController=(req,res)=>{
    const {name,email,img,password}=req.body;
     const filePath=path.join(__dirname,'..','data','productData.json');
     if(fs.existsSync(filePath)){
        const fileData=fs.readFileSync(filePath,'utf-8');
        ProductData=fileData ? JSON.parse(fileData):[];
     }

     ProductData.push({id:Date.now(),name,email,img,password})
     fs.writeFileSync(filePath,JSON.stringify(ProductData,null,2))

     res.render('viewsProduct',{data:ProductData})
}
exports.deleteProduct = (req, res) => {
    const id = Number(req.params.id);

    const filePath = path.join(__dirname, '..', 'data', 'productData.json');
     console.log(filePath);
    let data = [];

    if (fs.existsSync(filePath)) {
        const fileData = fs.readFileSync(filePath, 'utf-8');
        data = fileData ? JSON.parse(fileData) : [];
    }

    // delete item
    data = data.filter(item => item.id !== id);

    // save updated data
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    // show updated page
    res.render('viewsProduct', { data });
};