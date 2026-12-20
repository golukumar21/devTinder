const express = require("express");

const authRouter = express.Router();
const User = require("../models/user");
const bcrypt = require("bcrypt");
const validator = require("validator");
const { validateSignUpData } = require("../utils/validation");

authRouter.post("/signup", async (req, res) => {
  try {
    // Validation of data
    validateSignUpData(req);

    const { firstName, lastName, emailId, password } = req.body;

    // Encrypt the password
    const passwordHash = await bcrypt.hash(password, 10);
    console.log(passwordHash);

    // Creating a new instance of the User Model

    const user = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });
    await user.save();
    res.send("User Added successfully!");
  } catch (err) {
    res.status(400).send("ERROR : " + err.message);
  }
});

// Login API
authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;

    if (!validator.isEmail(emailId)) {
      throw new Error("Invalid Email address: " + emailId);
    } else {
      const user = await User.findOne({ emailId: emailId });
      if (!user) {
        throw new Error("Invalid Credentials!");
      }
      const isPasswordValid = await user.validatePassword(password);
      if (isPasswordValid) {
        const token = await user.getJWT();
        console.log(token);
        res.cookie("token", token, {
          maxAge: 8 * 60 * 60 * 1000,
          httpOnly: true,
          secure: false,
          sameSite: "lax",
          path: "/",
        });
        res.send("Login Successfull!!");
      } else {
        throw new Error("Invalid Credentials!");
      }
    }
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// Logout
authRouter.post("/logout", async (req, res) => {
  try {
    res.cookie("token", null, {
      expires: new Date(Date.now()),
    });
    res.send("User Logged Out Successfully!");
  } catch (err) {
    throw new Error("Error Logging Out!");
  }
});

module.exports = authRouter;
