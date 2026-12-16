const express = require("express");

const app = express();

// GET /users => It checks all the app.xxx("matching route") function

app.use("/", (req, res, next) => {
  //   res.send("Handling / route");
  next();
});

app.get(
  "/user",
  (req, res, next) => {
    console.log("Handling /user route");
    next();
  },
  (req, res, next) => {
    res.send("1st Route Handler");
  },
  (req, res, next) => {
    res.send("1s2ndt Route Handler");
  },
);

app.listen(7777, () => {
  console.log("Server running successfully on port 7777...");
});
