const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const cartFile = path.join(__dirname, "../data/carts.json");

router.post("/add", (req, res) => {
  const carts = JSON.parse(fs.readFileSync(cartFile));
  carts.push(req.body);
  fs.writeFileSync(cartFile, JSON.stringify(carts, null, 2));
  res.json({ message: "Added to cart" });
});

router.get("/", (req, res) => {
  const carts = JSON.parse(fs.readFileSync(cartFile));
  res.json(carts);
});

module.exports = router;