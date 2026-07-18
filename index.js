import mongoose from "mongoose";
import fs from "fs";
import dotenv from "dotenv"
import { RestaurantsModel } from "./Restaurant-model.js";
dotenv.config()

const newRestaurant = {
  name: "Cha Cha",
  cuisine: ["Spanish"],
  location: "123 Main Street, Anytown",
  rating: 4.0,
  reviews: [],
  website: "https://example.com",
  phoneNumber: "+1234567890",
  openHours: "Mon-Sun: 11:00 AM - 10:00 PM",
  priceRange: "$$ (11-30)",
  reservationsNeeded: true,
  isDeliveryAvailable: true,
  menuUrl: "https://example.com/menu",
  photos: ["https://example.com/photo1.jpg", "https://example.com/photo2.jpg"],
  menuURL:"https://example.com/menu.pdf"
};

const start =async()=>{
    try{
        await mongoose.connect(process.env.ConnectionURL);
        console.log("connected to the Database");
       await RestaurantsModel.deleteMany({});
        console.log("Restaurants data cleared");
       await      RestaurantsModel.insertMany(newRestaurant);
console.log("data inserted to the database")
    }
    catch(error){
         console.error("an error oqured",error)
    }
    finally{await mongoose.disconnect()
        console.log("disconnect from the database")
    }
}
start()