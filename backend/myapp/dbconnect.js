const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://localhost:27017");

client.connect()
.then(() => {
    console.log("mongodb connected");
});

const db = client.db("school");

module.exports = db;