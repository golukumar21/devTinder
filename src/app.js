const express = require("express");

const app = express();

app.get(
  "/user",
  (req, res, next) => {
    // Route Handler
    console.log("Handling the route user!!");
    next();
    // res.send("Response!!!");
  },
  (req, res, next) => {
    // route handler 2
    console.log("Handling the route user 2!!");
    // res.send("2nd Response!!");
    next();
  },
  (req, res, next) => {
    // route handler 3
    console.log("Handling the route user 3!!");
    // res.send("3rd Response!!");
    next();
  },
  (req, res, next) => {
    // route handler 4
    console.log("Handling the route user 4!!");
    res.send("4th Response!!");
    // next();
  },
);

app.listen(7777, () => {
  console.log("Server running successfully on port 7777...");
});
