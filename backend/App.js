const express=require("express");
const cors=require("cors");
const axios=require("axios");
const db=require("./db");
const {handleuserroutes}=require('./routes/HandleUserRoutes');
const {handleproductroutes}=require('./routes/HandleProductRoutes');
const passport=require("./controller/auth")
const app=express();
const port=5000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());
const path=require('path');
require("dotenv").config();
app.get("/",(req,res)=>{
    res.send("<h1>running </h1>");
})
app.use(handleuserroutes);
app.use(handleproductroutes);


app.listen(port,()=>{
     console.log("server running at",port);
})