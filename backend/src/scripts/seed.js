require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Aisle = require("../models/Aisle");
const products=require("./seed-products");
const Product=require("../models/Product");

const aisles = [
  {
    code: "A1",
    name: "Fruits & Vegetables",
    position: { x: 10, y: 20 }
  },
  {
    code: "A2",
    name: "Dairy & Eggs",
    position: { x: 30, y: 20 }
  },
  {
    code: "A3",
    name: "Bakery & Bread",
    position: { x: 50, y: 20 }
  },
  {
    code: "A4",
    name: "Snacks & Biscuits",
    position: { x: 70, y: 20 }
  },
  {
    code: "A5",
    name: "Beverages & Juices",
    position: { x: 10, y: 50 }
  },
  {
    code: "A6",
    name: "Rice, Pulses & Grains",
    position: { x: 30, y: 50 }
  },
  {
    code: "A7",
    name: "Personal Care & Hygiene",
    position: { x: 50, y: 50 }
  },
  {
    code: "A8",
    name: "Household & Cleaning",
    position: { x: 70, y: 50 }
  }
];

async function seed(){
    try{
        await connectDB();
        await Aisle.deleteMany({});
        await Aisle.insertMany(aisles);

        console.log(`Seeded ${aisles.length} aisles`);

                await Product.deleteMany({});

        const savedAisles = await Aisle.find();
        const idByCode = {};
        savedAisles.forEach((aisle) => {
            idByCode[aisle.code] = aisle._id;
        });

        const docs = products.map((p) => ({
            name: p.name,
            brand: p.brand,
            category: p.category,
            barcode: p.barcode,
            aisle: idByCode[p.aisleCode],
            price: p.price,
            stock: {
                status: p.stockStatus,
                quantity: p.stockQuantity,
                updatedAt: new Date(Date.now() - p.stockAgeHours * 60 * 60 * 1000),
            },
        }));

        await Product.insertMany(docs);
        console.log(`Seeded ${docs.length} products`);

    }catch(err){
        console.error("Seeding Failed : ", err.message);
        process.exit(1);
    }finally{
        await mongoose.disconnect();
    } 
}

seed();