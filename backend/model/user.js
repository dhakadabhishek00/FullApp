const mongoose = require("mongoose");
const bcrypt=require("bcrypt");
const userSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  gmail: {
    type: String,
    required: true,
    unique:true
  },
  username:{
    type:String,
    required:true,
     unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum:["user","seller"],
    default:"seller"
  },
  card: {
    type: [String],
    default: [],
  },
  buy:{
      type:[[String]],
      default:[]
  }
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparepassword=async function(userpassword){
       try{
           const ismatch=await bcrypt.compare(userpassword,this.password);
           return ismatch;        
       }
       catch(err){
           throw err;
       }
}

const User = mongoose.model("User", userSchema);
module.exports = User;
