const mongoose = require("mongoose");
const Aisle = require("./Aisle");

const productSchema = mongoose.Schema({
        name:{type:String ,required:true, trim:true},
        brand:{type:String,trim:true},
        category:{type:String , required:true , trim :true},
        barcode:{type:String,required:true,unique:true,match:/^\d{8,14}$/},
        aisle:{type:mongoose.Schema.Types.ObjectId , ref : Aisle, required:true},
        price:{type:Number , required:true,min:0.01},
        stock:{
             status: { type: String, enum: ["in_stock", "low_stock", "out_of_stock"], default: "in_stock" },
        quantity: { type: Number, min: 0, default: 0 },
        updatedAt: { type: Date, default: Date.now },
        },

});

module.exports = mongoose.model("Products" , productSchema);
