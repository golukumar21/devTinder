const express = require("express");

const app = express();
const { adminAuth, userAuth } = require("./middlewares/auth");

// Handle Auth Middleware for all request GET, POST, PUT, PATCH, DELETE
app.use("/admin", adminAuth);
// app.use("/user", userAuth);

app.post("/user/login", (req, res) => {
  res.send("User logged in successfully!");
});

app.get("/user", userAuth, (req, res) => {
  res.send("User Data Sent");
});

app.get("/admin/getAllData", (req, res) => {
  res.send("All Data Sent");
});

app.get("/admin/deleteUser", (req, res) => {
  res.send("Deleted a User");
});

app.listen(7777, () => {
  console.log("Server running successfully on port 7777...");
});
