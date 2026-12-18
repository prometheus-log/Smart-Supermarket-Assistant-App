//Importing express  framework library for API Creation 
const express = require("express");
const { notfound , errorHandler } = require("./middleware/errorHandler");

//Creation of express app,saare routes isi pe judenge 
const app = express();

//Incoming json body ke liye middleware ka use 
app.use(express.json());

//Health check endpoint :
app.get("/api/v1/health" , (request ,response) => {
    response.json({"status" : "ok"});
})

app.use(notfound);
app.use(errorHandler);
//Exporting the current app
module.exports = app;