const jwt = require("jsonwebtoken");
require("dotenv").config();
const jwtauth = (req, res,next) => {
 const auth=req.header('Authorization');
  if (!auth) {
    return res.status(405).json({ error: "token missing" });
  }
  const token = auth.split(' ')[1];
  if (!token) {
    return res.status(402).json({ error: "invalid token" });
  }
  try {
    const decoded = jwt.verify(token, process.env.authkey);
    req.userpayload = decoded;
    next();
  } catch (err) {
    res.status(500).json({ error: "invaid user error" });
  }
};

const generatetoken = (userdata) => {
  return jwt.sign(userdata, process.env.authkey);
};

module.exports = { jwtauth, generatetoken };
