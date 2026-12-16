const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

app.post("/signup", async (req, res) => {
  // Creating a new instance of the User Model
  const user = new User({
    firstName: "Virat",
    lastName: "Kohli",
    emailId: "virat.kohli@gmail.com",
    password: "password@777",
  });

  try {
    await user.save();
    res.send("User Added successfully!");
  } catch (err) {
    res.status(400).send("Error saving the user: " + err.message);
  }
});

connectDB()
  .then(() => {
    console.log("Database connection established");
    app.listen(7777, () => {
      console.log("Server running successfully on port 7777...");
    });
  })
  .catch((err) => {
    console.log("Database connection cannot be established");
  });
