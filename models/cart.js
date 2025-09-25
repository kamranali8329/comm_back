import mongoose from "mongoose";

const Schema = mongoose.Schema;

const cartSchema = new Schema({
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
    quantity:{
    type:Number,
    required:true
   },
   price:{
    type:Number,
    required:true
   },

}],
totalprice:{
    type:Number,
    required:true
}

});

export default mongoose.model("Cart",cartSchema);