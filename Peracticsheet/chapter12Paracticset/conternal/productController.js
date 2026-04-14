exports.showForm = (req, res) => {
    res.render("Form");
};

exports.addProduct = (req, res) => {

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    res.send(`
        <h2>Product Added Successfully</h2>
        <p>Name: ${req.body.name}</p>
        <p>Price: ${req.body.price}</p>
        <p>Rating: ${req.body.rating}</p>
        <img src="/uploads/${req.file.filename}" width="200"/>
    `);
};