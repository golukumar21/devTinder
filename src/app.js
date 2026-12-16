const express = require("express");

const app = express();

app.use("/user", (req, res) => {
  res.send("HAHAHAHAHAHAAAA");
});

// This will only handle DELETE call to /user
app.delete("/user", (req, res) => {
  console.log("Delete Data from the database");
  res.send("Data successfully deleted to the database!");
});

// This will only handle POST call to /user
app.post("/user", (req, res) => {
  console.log("Save Data to the database");
  res.send("Data successfully saved to the database!");
});

// This will only handle GET call to /user
app.get("/user", (req, res) => {
  res.send({ firstName: "Kumar", lastName: "Abhishek" });
});

// this will match all the HTTP method API calls to /test
app.use("/test", (req, res) => {
  res.send("Namaste from the server");
});

app.listen(7777, () => {
  console.log("Server running successfully on port 7777...");
});
