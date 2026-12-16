const express = require("express");

const app = express();

app.use("/", (err, req, res, next) => {
  if (err) {
    // Log your errors
    res.status(500).send("Somwthing went wrong");
  }
});

app.get("/getUserData", (req, res) => {
  // Logic of DB call and get user data
  try {
    throw new Error("Error");
    res.send("User Data Sent");
  } catch (err) {
    res.status(500).send("Somwthing went wrong, Contact Support Team");
  }
});

app.use("/", (err, req, res, next) => {
  if (err) {
    // Log your errors
    res.status(500).send("Somwthing went wrong");
  }
});

app.listen(7777, () => {
  console.log("Server running successfully on port 7777...");
});
