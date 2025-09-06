//import express and instantiate router
const express = require("express");
const router = express.Router();

//import the controller of the ingredient
const ingredientController = require("../controller/ingredientsController");

//ingredient routes
router.get("/ingredient", ingredientController.getAllIngredient);
router.post("/ingredient", ingredientController.addIngredient);
router.put("/ingredient/:_id", ingredientController.updateIngredient);
router.delete("/ingredient/:_id", ingredientController.deleteItem);

//export the router
module.exports = router;
