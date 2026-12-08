const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const usersFile = path.join(__dirname, "../data/users.json");

// REGISTER
router.post("/register", (req, res) => {
  const users = JSON.parse(fs.readFileSync(usersFile));
  users.push(req.body);
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  res.json({ message: "User registered" });
});

// LOGIN
router.post("/login", (req, res) => {
  const users = JSON.parse(fs.readFileSync(usersFile));
  const user = users.find(
    u => u.email === req.body.email && u.password === req.body.password
  );

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  res.json({ message: "Login successful", user });
});

module.exports = router;