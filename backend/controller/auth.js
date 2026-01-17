const passport=require("passport");
const LocalStategy=require("passport-local");
const User=require("../model/user");

passport.use(new LocalStategy(async(username,password,done)=>{

           try{
               const userdata=await User.findOne({username:username});
               if(!userdata){
                return done(null,false,{message:"username does not exist"});
               }
               const ismatch= await userdata.comparepassword(password);
               if(ismatch){
                   return done(null,true);
               }
               else{
                return  done(null,false,{message:"incorrect password"});
               }
           }
           catch(err){
               done(null,false,{message:"error occured"});
           }
}));

module.exports=passport;