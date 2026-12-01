var express = require("express");
var cors = require("cors");
var app = express();

app.use(cors());

let SchoolSubjects = [
    {
        id: 1,
        name: "Subject 1: Maths",
        description: "Purchase maths if your child is interested into the study of numbers and symbols",
                    description2: "Maths is the language in which God has written the universe",
                    Location: "Hendon, United Kingdom",
                    price: 200,
                    image: 'School Images/Maths.png',
                    avaliability: 5,
                },
                {
                    id: 2,
                    name: "Subject 2: English",
                    description: "Purchase english if your child is interested to improve in writing, reading, spelling, poetry and communication",
                    Location: "Hendon, United Kingdom",
                    price: 200,
                    image: 'School Images/English.png',
                    avaliability: 5,
                },
                {
                    id: 3,
                    name: "Subject 3: Science",
                    description: "If you love science and you want to improve on it, science is the way.",
                    description2: "You'll explore experiements, chemicals, nature, earth and more!",
                    Location: "Hendon, United Kingdom",
                    price: 200,
                    image: 'School Images/Science.png',
                    avaliability: 5,
                },
                {
                    id: 4,
                    name: "Subject 4: Computer Science",
                    description: "Do you love technology and want to improve your tech skills, do you want to be best at coding, theory and curious about how gadgets, apps and games work. Join our computer science study",
                    Location: "Hendon, United Kingdom",
                    price: 250,
                    image: 'School Images/Computer Science.png',
                    avaliability: 5, 
                },
                {
                    id: 5,
                    name: "Subject 5: Economics",
                    description: "Ecouraging children to work out the economy and to understand the value of goods.",
                    description2: "Figuring out how the economy works and where money comes from",
                    Location: "Hendon, United Kingdom",
                    price: 150,
                    image: 'School Images/Economics.png',
                    avaliability: 5,
                },
                {
                    id: 6,
                    name: "Subject 6: Geography",
                    description: "Understanding how the world works, elements that contains the earth making in terms of oceans, countries, capital, cities. Studying human and physical geograpghy to do with farming, cities, trade, climate change",
                    Location: "Hendon, United Kingdom",
                    price: 100,
                    image: 'School Images/Geography.png',
                    avaliability: 5,
                },
                {
                    id: 7,
                    name: "Subject 7: History",
                    description: "Wanna learn historical facts, time periods of anglo saxon period, cold war, nazi germany and many more.",
                    description2: "Learning about the history that shapes britain, russia, germany, china and other countries involved",
                    Location: "Hendon, United Kingdom",
                    price: 150,
                    image: 'School Images/History.png',
                    avaliability: 5,
                },
                {
                    id: 8,
                    name: "Subject 8: Religious Studies",
                    description: "Studying christianity, buddasim, islam, jewish, sikhism to understand how they work, how they operate, what they believe in and how it impacts people's lives everyday.",
                    description2: "Interested in the study of religions and about God, this course is for you!",
                    Location: "Hendon, United Kingdom",
                    price: 100,
                    image: 'School Images/Religious Studies.png',
                    avaliability: 5,
                },
                {
                    id: 9,
                    name: "Subject 9: Design and Technology (DT)",
                    description: "Design and Technology (DT) is about designing, creating and developing practical products using creativity, technical knowledge, materials and problem-solving skills to meet everyday needs.",
                    Location: "Hendon, United Kingdom",
                    price: 100,
                    image: 'School Images/Design and Technology.png',
                    avaliability: 5,
                },
                {
                    id: 10,
                    name: "Subject 10: Physical Education (PE)",
                    description: "Physical Education (PE) is about developing physical fitness, learning sports skills and understanding the importance of exercise, teamwork and a healthy lifestyle",
                    Location: "Hendon, United Kingdom",
                    price: 100,
                    image: 'School Images/Physical Education.png',
                    avaliability: 5,
                },
            ];
            

app.use(function(request, response){
    console.log("In comes a request to: " + request.url);
    response.json(SchoolSubjects);
});

app.listen(3000, function(){
    console.log("App started on port 3000");
})