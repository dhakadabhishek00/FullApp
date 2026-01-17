const mongoose = require("mongoose");
const productSchema = mongoose.Schema({
      name:{
          type:String,
          required:true
      },
      category:{
             type:String,
          required:true
      },
      price:{
           type:Number,
           required:true           
      },
      stock:{
          type:Number,
           required:true
      },
      rating:{
          type:Number,
          required:true
      },
      discription:{
           type:String
      },
      images:{
          type:[String],
          default:[]
      }
})

const product=mongoose.model("product",productSchema);
module.exports=product;