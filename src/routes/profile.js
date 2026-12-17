const express = require("express");
const profileRouter = express.Router();
const validator = require("validator");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const { userAuth } = require("../middlewares/auth");
const { validateEditProfileData } = require("../utils/validation");

// Get Profile
profileRouter.get("/profile/view", userAuth, async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      throw new Error("User does not exist");
    }

    res.send(user);
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// Edit Profile
profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    if (!validateEditProfileData(req)) {
      throw new Error("Invalid Edit Request");
    }
    const loggedInUser = req.user;
    Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));
    await loggedInUser.save();

    res.json({
      message: `${loggedInUser.firstName} Profile updated successfully!`,
      data: loggedInUser,
    });
    // res.send(`${loggedInUser.firstName} Profile updated successfully!`);
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// Forgot Password
profileRouter.patch("/profile/password", userAuth, async (req, res) => {
  try {
    const { emailId, password, newPassword } = req.body;

    if (!validator.isEmail(emailId)) {
      throw new Error("Invalid Email Id");
    } else {
      const user = await User.findOne({ emailId: emailId });
      if (!user) {
        throw new Error("Invalid Credentials!");
      }
      const isValidPassword = await user.validatePassword(password);
      if (isValidPassword) {
        // Encrypt the password
        const passwordHash = await bcrypt.hash(newPassword, 10);
        console.log(passwordHash);
        user.password = passwordHash;
        await user.save();
      } else {
        throw new Error("Invalid Credentials!");
      }
    }
    res.send("Password Updated Successfully!");
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

module.exports = profileRouter;
