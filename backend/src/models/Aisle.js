const mongoose = require("mongoose");

const aisleSchema = mongoose.Schema({
        code:{
            type:String,
            required:true,
            unique:true,
            trim:true,
        },

        name:{
            type:String,
            required:true,
            trim:true,
        },

        position:{
            x:{type:Number,required:true, min:0, max:100},
            y:{type:Number,required:true, min:0, max:100}
        }
});

module.exports = mongoose.model("Aisle",aisleSchema);