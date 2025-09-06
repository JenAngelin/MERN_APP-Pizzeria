//import the Menu model
const Menu = require("../models/menuModel");

//Get All Menu Items
exports.getAllMenu = function (req, res) {
  Menu.find()
    .then((menu) => res.json(menu))
    .catch((err) => res.status(500).send("Internal Server Error"));
};

//Get menu by ID
exports.getMenuById = function (req, res) {
  Menu.findById(req.params.id)
    .then((menu) => {
      if (!menu) return res.status(404).send("Menu Not Found");
      res.json(menu);
    })
    .catch((err) => res.status(500).send("Internal Server Error"));
};

//Create new menu Item
exports.createMenu = function (req, res) {
  const menu = new Menu(req.body);
  menu
    .save()
    .then((savedMenu) => res.status(201).json(savedMenu))
    .catch((err) => res.status(500).send("Internal Server Error"));
};

//update menu item
exports.updateMenu = function (req, res) {
  Menu.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((updatedMenu) => {
      if (!updatedMenu) return res.status(404).send("Menu Not Found");
      res.json(updatedMenu);
    })
    .catch((err) => res.status(500).send("Internal Server Error"));
};

//delete an item
exports.deleteMenu = function (req, res) {
  Menu.findByIdAndDelete(req.params.id)
    .then((deletedMenu) => {
      if (!deletedMenu) return res.status(404).send("Menu Not Found");
      res.json(deletedMenu);
    })
    .catch((err) => res.status(500).send("Internal Server Error"));
};
