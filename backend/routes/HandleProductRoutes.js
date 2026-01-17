const express=require('express');
const handleproductroutes=express.Router();
const productroutes=require("../controller/mongoproductroutes");
const passport=require("../controller/auth")
const {jwtauth}=require("../controller/jwt");
const authenticate=passport.authenticate("local",{session:false});


handleproductroutes.post("/addproduct",authenticate,productroutes.AddProduct);
handleproductroutes.get("/getallproducts",productroutes.getallproducts);
// handleproductroutes.get("/getproducts",jwtauth,productroutes.getproducts);

// handleproductroutes.post("/addproduct",authenticate,productroutes.AddProduct);

exports.handleproductroutes=handleproductroutes;