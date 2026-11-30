var express = require('express');
var app = express();

app.use(function(request, response){
    console.log("In comes a request to: " + request.url);
    response.end("Hello, World!");
});

app.listen(3000, function(){
    console.log("App started on port 3000");
})