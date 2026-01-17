const mongoose = require("mongoose");

const mongoUrl = "mongodb://localhost:27017/websitedata";

mongoose.connect(mongoUrl);

const db = mongoose.connection;

db.on("connected", () => {
  console.log("MongoDB connected successfully 🚀");
});

db.on("error", (error) => {
  console.error("MongoDB connection error:", error);
});

db.on("disconnected", () => {
  console.log("MongoDB disconnected ❌");
});

module.exports = db;
