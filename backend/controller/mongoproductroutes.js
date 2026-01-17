const express=require("express");
const product=require("../model/product");
const User = require("../model/user");
const mongoose = require('mongoose');
const { ObjectId } = mongoose.Types;






exports.AddProduct=(async (req,res)=>{
  try{
           const data=req.body;
           const NewProduct=new product(data);
           const SavedData= await NewProduct.save();
           res.json({SavedData});
  }
  catch(error){
    
      res.json({messege:"error occured"});
  }
})

exports.getallproducts=(async(req,res)=>{
            try{
                 const data=await product.find();
                 res.status(200).json(data);
            }
            catch(err){
                 res.status(500).json({message:"data can't fetched"});
            }
})

