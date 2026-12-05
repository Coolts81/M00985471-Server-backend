require("dotenv").config({ path: "./config.env" });

const {MongoClient} = require("mongodb");

const uri = process.env.MongoDB_Prefix + process.env.MongoDB_Username + ":" + process.env.MongoDB_Password + process.env.MongoDB_URL;
const client = new MongoClient(uri);

async function connectToMongoDB() {
    try{
        await client.connect();
        console.log("Successfully connected to MongoDB");
        return client;
    } catch (error) {
        console.dir(error);
    }
}

connectToMongoDB();