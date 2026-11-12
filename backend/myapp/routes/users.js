
var express = require('express');
var router = express.Router();

var db = require("../dbconnect");
var bcrypt = require("bcryptjs");
var jwt = require("jsonwebtoken");

let data = [];

// CREATE ADMIN
router.post('/create-admin', async function(req, res) {
    try {
        var existingUser = await db.collection("users").findOne({
            email: "admin@gmail.com"
        });

        if (existingUser) {
            return res.send("Admin Already Exists");
        }

        var hashedPassword = await bcrypt.hash("Admin@123", 10);

        await db.collection("users").insertOne({
            email: "admin@gmail.com",
            password: hashedPassword,
            role: "admin"
        });

        res.send("Admin Created Successfully");
    }
    catch (err) {
        res.status(500).send(err.message);
    }
});

// ADMIN LOGIN
router.post('/login', async function(req, res) {
    try {
        var user = await db.collection("users").findOne({
            email: req.body.email
        });

        if (!user) {
            return res.status(401).send("Invalid Email or Password");
        }

        var result = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!result) {
            return res.status(401).send("Invalid Email or Password");
        }

        var token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            "myinventory_secret_key",
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login Successful",
            token: token,
            user: user.email
        });
    }
    catch (err) {
        res.status(500).send(err.message);
    }
});

// EXISTING POST
router.post('/', function(req, res) {
    data.push(req.body);

    res.json({
        message: "Added successfully"
    });
});

// EXISTING GET
router.get('/', function(req, res) {
    res.json(data);
});

// EXISTING PUT
router.put('/:id', function(req, res) {
    var id = req.params.id;

    data[id] = req.body;

    res.json({
        message: "Updated successfully"
    });
});

// EXISTING DELETE
router.delete('/:id', function(req, res) {
    var id = req.params.id;

    data.splice(id, 1);

    res.json({
        message: "Deleted successfully"
    });
});

module.exports = router;
