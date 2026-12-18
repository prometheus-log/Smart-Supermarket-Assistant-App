//Importing express  framework library for API Creation 
const express = require("express");

//Creation of express app,saare routes isi pe judenge 
const app = express();

//Incoming json body ke liye middleware ka use 
app.use(express.json());

//Health check endpoint :
app.get("/api/v1/health" , (request ,response) => {
    response.json({"status" : "ok"});
})

//Exporting the current app
module.exports = app;