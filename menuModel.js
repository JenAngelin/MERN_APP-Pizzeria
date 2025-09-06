//import mongoose
const mongoose = require("mongoose");

//prepare the schema
const Schema = mongoose.Schema;

//define the menu Schema
const menuSchema = new Schema({
  name: { type: String },
  price: { type: Number },
  ingredients: { type: [String] },
  toppings: { type: [String] },
  image: { type: String },
});

//export & model the Schema
module.exports = mongoose.model("menu", menuSchema, "menus");
