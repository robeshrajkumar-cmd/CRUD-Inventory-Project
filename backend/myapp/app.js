var express = require('express');
var cors = require('cors');
var products = require("./routes/products");
var app = express();

app.use(cors());
app.use(express.json());
app.use("/products", products);
app.use(express.urlencoded({ extended: false }));

app.use('/', require('./routes/index'));
app.use('/users', require('./routes/users'));

module.exports = app;