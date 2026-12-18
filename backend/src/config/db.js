const mongoose=require("mongoose");

async function connectDB(){
    const uri = process.env.MONGODB_URI;

    if(!uri){
        //If connection string hi missing hoti toh error to dena padega na 
        console.error("Missing Connection String!");
        process.exit(1);
    }

    try{
        //mongoose .connect main woh variablle jisme connectiion string aayi hai 
        //
        await mongoose.connect(uri);
        console.log("MongoDB Connected!");
    }catch(error){
        console.error("MongoDB Connection Failed : ",error.message);
        process.exit(1);
        //process.exit means ki kuch galat hua hai exit kardo abhi 1 here refers to error 
    }
}

module.exports = connectDB ;