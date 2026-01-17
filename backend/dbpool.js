const mysql=require("mysql2");
const pool=mysql.createPool({
     host:"localhost",
     user: "root",
  password: "Ad123#*0",
  database: "e-commerce",
  waitForConnections: true,
});
module.exports=pool.promise();