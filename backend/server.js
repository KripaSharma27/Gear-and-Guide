const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// TEMPORARY USER STORAGE
let users = [];

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running");
});


// SIGNUP API
app.post("/api/auth/signup", (req, res) => {

  const { name, email, password } = req.body;

  // CHECK IF USER ALREADY EXISTS
  const existingUser = users.find(user => user.email === email);

  if (existingUser) {
    return res.json({
      message: "User already exists"
    });
  }

  // SAVE NEW USER
  users.push({
    name,
    email,
    password
  });

  console.log("New user registered:", email);

  res.json({
    message: "Signup successful"
  });

});


// LOGIN API
app.post("/api/auth/login", (req, res) => {

  const { email, password } = req.body;

  // FIND USER
  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.json({
      message: "User not found. Please sign up first."
    });
  }

  res.json({
    message: "Login successful",
    token: "sampletoken123"
  });

});


// CART API
app.post("/cart", (req, res) => {

  const product = req.body;

  console.log("Product received:", product);

  res.json({
    message: "Product added",
    product: product
  });

});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});