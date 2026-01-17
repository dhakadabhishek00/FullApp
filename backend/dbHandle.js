const express = require("express");
const db = require("./dbpool");
// import {pool} from './dbpool';

const getuser = async () => {
  const [rows] = await db.execute("select * from accounts");
  return rows;
};

const getproducts = async () => {
  const [products] = await db.execute("select * from products");
  return products;
};

const getidpassword = async (id) => {
  const logindetail = await db.execute("select * from accounts where id=?", [
    id,
  ]);
  return logindetail[0];
};

const createUser = async (form) => {
  const { name, email, password, role } = form;
  const status = await db.execute("insert into accounts values(?,?,?,?)", [
    email,
    password,
    role,
    name,
  ]);
  return status;
};
const addtocard = async (userid, product_id) => {
  const status = await db.execute("insert into card values (?,?)", [
    userid,
    product_id,
  ]);
  return status;
};

const isexistcard = async (product_id) => {
  const [data] = await db.execute("select * from card where product_id=?", [
    product_id,
  ]);
  return data;
};
const getcard = async (userid) => {
  const [data] = await db.execute(
    "select distinct  product_id from card where userid=?",
    [userid]
  );
  const productIds = data.map((d) => d.product_id);

  if (productIds.length === 0) {
    return []; // no products
  }

  // Build placeholders for the IN clause
  const placeholders = productIds.map(() => "?").join(",");
  const query = `SELECT * FROM products WHERE id IN (${placeholders})`;

  const [cards] = await db.execute(query, productIds);
  return cards;
};

const removecard=async (userid,product_id)=>{
        statusbar=await db.execute("delete from card where userid=? and product_id=? ",[userid,product_id]);
         return statusbar;
}
module.exports = {
  getuser,
  getproducts,
  getidpassword,
  createUser,
  addtocard,
  isexistcard,
  getcard,
  removecard,
};
