var express = require("express");
var router = express.Router();

var db = require("../dbconnect");
var { ObjectId } = require("mongodb");

// Add Product
router.post("/add", (req, res) => {
    db.collection("products")
    .insertOne(req.body)
    .then(() => {
        res.send("Product Added Successfully");
    });
});

// Get All Products
router.get("/get", (req, res) => {
    db.collection("products")
    .find()
    .toArray()
    .then((data) => {
        res.json(data);
    });
});

// Get One Product
router.get("/get/:id", (req, res) => {
    db.collection("products")
    .findOne({ _id: new ObjectId(req.params.id) })
    .then((data) => {
        res.json(data);
    });
});

// Update Product
router.put("/update/:id", (req, res) => {
    db.collection("products")
    .updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: req.body }
    )
    .then(() => {
        res.send("Product Updated Successfully");
    });
});

// Delete Product
router.delete("/delete/:id", (req, res) => {
    db.collection("products")
    .deleteOne({ _id: new ObjectId(req.params.id) })
    .then(() => {
        res.send("Product Deleted Successfully");
    });
});

module.exports = router;