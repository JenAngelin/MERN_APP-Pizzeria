//import express, mongoose, cors
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//get the routes
const menuRoutes = require("./routes/menuroute");
const ingredientRoutes = require("./routes/ingredientroute");

//instantiate the express and cors
const app = express();
app.use(cors());
app.use(express.json());

//connect the DB
mongoose
  .connect("mongodb://localhost:27017/Pizzeria")
  .then(() => {
    console.log("MongoDB connected successfully");

    // attach routes after DB connection
    app.use("/pizzeria", menuRoutes);
    app.use("/pizzeria", ingredientRoutes);

    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch((err) => {
    console.error("DB connection error:", err);
  });
