const express=require("express");
const handleuserroutes=express.Router();
const UserRoutes=require("../controller/mongouserroutes");
const userroutes=require("../controller/userroutes")
const passport=require("../controller/auth")

const authenticate=passport.authenticate("local",{session:false});
const {jwtauth}=require("../controller/jwt")


handleuserroutes.post("/login",UserRoutes.Login);
handleuserroutes.post("/signup",UserRoutes.SignUp);
handleuserroutes.get("/getuser",jwtauth,UserRoutes.getUser);
handleuserroutes.get("/profile",jwtauth,UserRoutes.Profile);
handleuserroutes.put("/addtocard",jwtauth,UserRoutes.addtocard);
handleuserroutes.put("/removefromcard",jwtauth,UserRoutes.removefromcard);
handleuserroutes.put("/buy",jwtauth,UserRoutes.buy);
handleuserroutes.get("/getbuyitems",jwtauth,UserRoutes.getbuyitems);
// handleroutes.get("/user",userroutes.getuser);
handleuserroutes.get("/getcards",jwtauth,UserRoutes.getcards);
// handleroutes.post("/removecard",userroutes.removecards);
// handleroutes.delete("/delete/:id",userroutes.deleteAccount);
exports.handleuserroutes=handleuserroutes;