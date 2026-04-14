const express = require("express");
const router = express.Router();

const controller = require("../conternal/productController"); // must exist

const multer = require("multer");

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

router.post("/add-product", upload.single("image"), controller.addProduct);

module.exports = router;