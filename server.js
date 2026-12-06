var express = require("express");

const port = process.env.PORT || 3000;
var app = express();
var cors = require("cors");
var path = require("path");

require('dotenv').config({ path: './config.env' });

const { MongoClient, ObjectId } = require('mongodb');
const uri = process.env.MongoDB_Prefix + process.env.MongoDB_Username + ":" + process.env.MongoDB_Password + process.env.MongoDB_URL;
const client = new MongoClient(uri);
const DatabaseName = client.db("SchoolProducts");

app.use(cors());
app.use(express.json());

let SchoolSubjects = [
    {
        id: 1,
        name: "Maths",
        description: "Purchase maths if your child is interested into the study of numbers and symbols",
                    description2: "Maths is the language in which God has written the universe",
                    Location: "Hendon, United Kingdom",
                    price: 200,
                    image: 'images/Maths.png',
                    availability: 7,
                },
                {
                    id: 2,
                    name: "English",
                    description: "Purchase english if your child is interested to improve in writing, reading, spelling, poetry and communication",
                    Location: "Barnet, United Kingdom",
                    price: 200,
                    image: 'images/English.png',
                    availability: 7,
                },
                {
                    id: 3,
                    name: "Science",
                    description: "If you love science and you want to improve on it, science is the way.",
                    description2: "You'll explore experiements, chemicals, nature, earth and more!",
                    Location: "Chelsea, United Kingdom",
                    price: 200,
                    image: 'images/Science.png',
                    availability: 7,
                },
                {
                    id: 4,
                    name: "Computer Science",
                    description: "Do you love technology and want to improve your tech skills, do you want to be best at coding, theory and curious about how gadgets, apps and games work. Join our computer science study",
                    Location: "Tottenham, United Kingdom",
                    price: 250,
                    image: 'images/Computer Science.png',
                    availability: 7, 
                },
                {
                    id: 5,
                    name: "Economics",
                    description: "Ecouraging children to work out the economy and to understand the value of goods.",
                    description2: "Figuring out how the economy works and where money comes from",
                    Location: "Hendon, United Kingdom",
                    price: 150,
                    image: 'images/Economics.png',
                    availability: 7,
                },
                {
                    id: 6,
                    name: "Geography",
                    description: "Understanding how the world works, elements that contains the earth making in terms of oceans, countries, capital, cities. Studying human and physical geograpghy to do with farming, cities, trade, climate change",
                    Location: "Finchley, United Kingdom",
                    price: 100,
                    image: 'images/Geography.png',
                    availability: 7,
                },
                {
                    id: 7,
                    name: "History",
                    description: "Wanna learn historical facts, time periods of anglo saxon period, cold war, nazi germany and many more.",
                    description2: "Learning about the history that shapes britain, russia, germany, china and other countries involved",
                    Location: "Archway, United Kingdom",
                    price: 150,
                    image: 'images/History.png',
                    availability: 7,
                },
                {
                    id: 8,
                    name: "Religious Studies",
                    description: "Studying christianity, buddasim, islam, jewish, sikhism to understand how they work, how they operate, what they believe in and how it impacts people's lives everyday.",
                    description2: "Interested in the study of religions and about God, this course is for you!",
                    Location: "Hendon, United Kingdom",
                    price: 100,
                    image: 'images/Religious Studies.png',
                    availability: 7,
                },
                {
                    id: 9,
                    name: "Design and Technology (DT)",
                    description: "Design and Technology (DT) is about designing, creating and developing practical products using creativity, technical knowledge, materials and problem-solving skills to meet everyday needs.",
                    Location: "Chelsea, United Kingdom",
                    price: 100,
                    image: 'images/Design and Technology.png',
                    availability: 7,
                },
                {
                    id: 10,
                    name: "Physical Education (PE)",
                    description: "Physical Education (PE) is about developing physical fitness, learning sports skills and understanding the importance of exercise, teamwork and a healthy lifestyle",
                    Location: "Colindale, United Kingdom",
                    price: 100,
                    image: 'images/Physical Education.png',
                    availability: 7,
                },
            ];

app.listen(port, function(){
    console.log("App started on port " + port);
});

//Logger middleware
app.use(function(request, response, next){
    console.log("In comes a request to: " + request.method + " " + request.url);
    next();
});

//Static files middleware
var publicPath = path.resolve(__dirname, "StaticFiles");
//Sends static files from the image publicPath directory
app.use("/images", express.static(publicPath));
//If file not found, return error message
app.use("/images", function(request, response){
    response.status(404).send("Image not found!");
});

app.post("/subjectorders", async function(request, response){
    let mainbody = request.body;
    let collection = DatabaseName.collection("Orders");
    let result = await collection.insertOne(mainbody);
    response.json(result);
});

app.put("/lessons/:_id", async function(request, response) {
    var mainbody = request.body;
    let collection = await DatabaseName.collection("Lessons");
    let tempid = request.params._id;

    const query = {_id: new ObjectId(tempid)};
    const updates = {
        $set: request.body
    };
    result = await collection.updateOne(query, updates);
    response.send(result);
    console.log(result);
});

app.get("/lessons", async function(request, response){
    let collection = await DatabaseName.collection("Lessons");
    let results = await collection.find({}).toArray();
    response.json(results);
});

app.use(function(request, response, next){
    response.status(404).send("Page not found");
});