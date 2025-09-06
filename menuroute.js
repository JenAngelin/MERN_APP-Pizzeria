//import express and instantiate router
const express = require("express");
const router = express.Router();

//import the respective menu Controller
const menuController = require("../controller/menuController");

//menu routes
router.get("/menu", menuController.getAllMenu);
router.get("/menu/:id", menuController.getMenuById);
router.post("/menu", menuController.createMenu);
router.put("/menu/:id", menuController.updateMenu);
router.delete("/menu/:id", menuController.deleteMenu);

//export the router

module.exports = router;
