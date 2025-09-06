//import the ingredient model
const Ingredient = require("../models/ingredientModel");

//get All ingredient
exports.getAllIngredient = function (req, res) {
  Ingredient.find()
    .then((items) => {
      console.log("Found items:", items); // <--- debug log
      res.json(items);
    })
    .catch((err) => res.status(500).send("Internal Server Error"));
};

//add new Ingredient
exports.addIngredient = function (req, res) {
  const ingredient = new Ingredient(req.body);
  ingredient
    .save()
    .then((savedItem) => {
      if (!savedItem) return res.status(404).send("Item Not Found");
      res.json(savedItem);
    })
    .catch((err) => res.status(500).send("Internal Server Error"));
};

//update ingredient
exports.updateIngredient = function (req, res) {
  Ingredient.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((updatedItem) => {
      if (!updatedItem) return res.status(404).send("Item Not Found");
      res.json(updatedItem);
    })
    .catch((err) => res.status(500).send("Internal Server Error"));
};

//delete ingredient
exports.deleteItem = function (req, res) {
  Ingredient.findByIdAndDelete(req.params.id)
    .then((deletedItem) => {
      if (!deletedItem) return res.status(404).send("Item Not Found");
      res.json(deletedItem);
    })
    .catch((err) => res.status(500).send("Internal Server Error"));
};
