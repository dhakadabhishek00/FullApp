const express=require("express");
const {getuser}=require("../dbHandle");
const {getproducts}=require("../dbHandle");
const {getidpassword}=require("../dbHandle")
const {createUser,addtocard,isexistcard,getcard,removecard}=require("../dbHandle")
const {generatetoken}=require("../controller/jwt")

exports.Login=async (req,res)=>{
const { email, password } = req.body;
const detail =await getidpassword(email);
const {id,_password,usertype}=(detail[0]);
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  if (email == id && password == _password) {
    return res.json({ success: true, message: "Login successful" ,type: usertype});
  } else {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

};

exports.getcard=async(req,res)=>{
         const userid=req.body.userid;
         try{
         const cards=await getcard(userid);
        
            res.json({cards});
         }
         catch(e){
             res.status(400).json("error occour");
         }
}
exports.removecards=async (req,res)=>{
           const {userid,product_id}=req.body;
           try{
               const d= await removecard(userid,product_id);
               res.json({message:"done"});
           }
           catch(e){
               res.status(400).json("errr");
           }
}
exports.addtocard=async (req,res)=>{
               const {product_id, userid }=req.body;
               const data=await isexistcard(product_id);
             try{  
               if(data.length>0){
                  res.json({ success: false, message: " card exist"});
               }
               else{
               const status=await addtocard(userid,product_id);
               res.json({ success: true, message: "Add successful"});
               }
              }
              catch(e){
                   res.status(401).json({ success: false, message: "Invalid credentials" });
              }           
}

exports.Signup=(async (req,res)=>{
  const form=req.body;

  const detail =await getidpassword(form.email);
  if(detail.length>0){
         res.json({message:"user already exist"});   
  }
  const newuser=await createUser(form);
  
   res.json({message:"done"});
});

 exports.getuser=(async (req,res)=>{
  
    try {
    const users = await getuser();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

exports.getproducts=(async (req,res)=>{
    try {
    const users = await getproducts();
   
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});