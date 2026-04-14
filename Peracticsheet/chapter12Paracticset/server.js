const express = require("express");

const FormRouter = require("./router/FormRouter");
const HostRouter = require("./router/Host");
const contRouter = require("./router/ContactRouter");
const NavaRouter = require("./router/NavRouter");
const AboutRouter = require("./router/About");
const productRouter = require("./router/productRoutes");
const router = require("./router/productRoutes");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

app.set("view engine", "ejs");

// Routes
app.use("/", NavaRouter);
app.use("/", AboutRouter);
app.use("/", contRouter);
app.use("/", HostRouter);
app.use("/", FormRouter);

// 👉 IMPORTANT: product router use karo
app.use("/add-product", productRouter);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});