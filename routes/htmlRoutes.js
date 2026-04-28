const express = require("express");
const htmlRoutes = express.Router();

htmlRoutes.get("/", (req, res) => {
  res.send("<h1>Home Page<h1>");
});

module.exports.htmlRoutes = htmlRoutes;
