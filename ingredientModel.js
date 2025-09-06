//import mongoose
const mongoose = require("mongoose");

//prepare the Schema
const Schema = mongoose.Schema;

//define the Schema
const ingredientSchema = new Schema({
  name: { type: String },
  price: { type: Number },
  image: { type: String },
});

//export and model the Schema
module.exports = mongoose.model("ingredient", ingredientSchema, "ingredients");
