const express = require("express");
const User = require("../model/user");
const { generatetoken } = require("../controller/jwt")
const product = require("../model/product");

exports.Profile = async (req, res) => {
  try {
    const id = req.userpayload.id;
    const user = await User.findById(id);

    res.status(200).json({ user });
  }
  catch (err) {
    res.status(500).json({ err: err });
  }
}


exports.Login = async (req, res) => {
  try {
    const { username, password } = req.body;
   

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const isMatch = await user.comparepassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const payload = {
      id: user._id,
      username: user.username
    };

    const token = generatetoken(payload);

    res.status(200).json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.SignUp = async (req, res) => {
  try {
    const data = req.body;
    const NewUser = new User(data);

    const SavedData = await NewUser.save();
    const payload = {
      id: SavedData.id,
      username: SavedData.username
    }
    const token = generatetoken(payload);
    res.json({ data: SavedData, token: token });
  } catch (err) {
    res.status(500).json({ message: "user already exist" });
  }
};

exports.getUser = async (req, res) => {
  try {
    const data = await User.find();

    res.json(data);
  } catch (err) {
    res.status(500).json("error occored");
  }
};

exports.addtocard = async (req, res) => {
  try {
    const { id } = req.body;
    const userid = req.userpayload.username;
    const userdata = await User.updateOne(
      { username: userid },
      { $addToSet: { card: id } }
    );

    res.status(200).json(userdata);
  } catch (err) {
    res.status(200).json("cannot update card");
  }
};

exports.removefromcard = async (req, res) => {
  try {
    const { id } = req.body;

    const userid = req.userpayload.username;

    const userdata = await User.updateOne(
      { username: userid },
      { $pull: { card: id } }
    );
    res.status(200).json(userdata);
  } catch (err) {
    res.status(200).json("cannot update card");
  }
};
exports.buy = async (req, res) => {
  try {
    const { id, date } = req.body;
    const userid = req.userpayload.username;
    const userdata = await User.updateOne(
      { username: userid },
      { $push: { buy: [id, date] } }
    );
    res.status(200).json(userdata);
  } catch (err) {
    res.status(200).json("cannot update card");
  }
};


exports.getcards = (async (req, res) => {
  try {
    const id = req.userpayload.id;
    const user = await User.findById(id);
    const cardids = user.card;
    const data = await product.find({ _id: { $in: cardids } });
    res.status(200).json(data);
  }
  catch (err) {

    res.status(500).json({ err: err, message: "data can't fetched" });
  }
})
exports.getbuyitems = (async (req, res) => {
  try {
    const id = req.userpayload.id;
    const userdata = await User.findById(id);
    const buydata = userdata.buy; 

    const productIds = buydata.map(a => a[0]);
    const times = buydata.map(a => a[1]);

    
    const products = await product.find({ _id: { $in: productIds } });

    
    const merged = products.map(p => {
     
      const match = buydata.find(a => a[0].toString() === p._id.toString());
      return {
        ...p.toObject(),   
        buyTime: match ? match[1] : null
      };
    });
    res.status(200).json({ data: merged });
  }
   catch (err) {
      res.status(500).json({message:"internal error "});
    }
  });