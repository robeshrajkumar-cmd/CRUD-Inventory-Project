
require("dotenv").config();

const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URL);

client.connect()
.then(function () {
    console.log("MongoDB Atlas Connected Successfully");
})
.catch(function (err) {
    console.log("MongoDB Connection Error:", err);
});

const db = client.db("crudproject");

module.exports = db;
