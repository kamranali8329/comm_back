import mongoose from "mongoose";

const Schema = mongoose.Schema;

const wishlistSchema = new Schema({
 userid:{
     type:mongoose.Schema.Types.ObjectId,
     ref:'User',
     required:true
 },
 items:[{
     productid:{
     type:mongoose.Schema.Types.ObjectId,
     ref:'Product',
     required:true
     },
     productname:{
     type:String,
     required:true
     },
     description:{
     type:String,
     required:true
    },
    price:{
     type:Number,
     required:true
    },
    images:[
        {
            type:String,
            required:true
        }
    ]
 
 }],
 });

 export default mongoose.model("Wishlist",wishlistSchema);
 