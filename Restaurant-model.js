import mongoose from "mongoose";
const RestaurantSchema=new mongoose.Schema({
    name:{type:String,required:true},
    cuisine:{type:[String],required:true, enum:['American', 'Italian', 'Chinese', 'Indian', 'Japanese', 'Mexican', 'Thai', 'French', 'Mediterranean', 'Greek', 'Spanish', 'Other']},
    location:{type:String,required:true},
    rating:{type:Number,min:0,max:5,default:0},
    reviews:[{type:String}],
    website:{type:String},
    phoneNumber:{type:String,required:true},
    openHours:{type:String},
    priceRange:{type:String,enum:['$ (0-10)', '$$ (11-30)', '$$$ (31-60)', '$$$$ (61+)' , 'Other']},
    reservationsNeeded:{type:Boolean,required:true,default:false},
    isDeliveryAvailable:{type:Boolean,default:false},
    menuURL:{type:String,required:true},
    photos:[{type:String}],
},{timestamps:true})
const RestaurantsModel=mongoose.model("RestaurantsModel",RestaurantSchema)
export{RestaurantsModel}