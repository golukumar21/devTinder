const validator = require("validator");

const validateSignUpData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;

  if (!firstName || !lastName) {
    throw new Error("Name is not valid!");
  } else if (firstName.length < 4 && firstName.length > 30) {
    throw new Error("FirstName should be 4-30 characters");
  } else if (!validator.isEmail(emailId)) {
    throw new Error("Email id is not valid!");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("Please enter a strong password!");
  }
};

const validateEditProfileData = (req) => {
  const alloweedEditFields = [
    "firstName",
    "lastName",
    "emailId",
    "photoUrl",
    "gender",
    "age",
    "about",
    "skills",
  ];

  const isEditAllowed = Object.keys(req.body).every((field) =>
    alloweedEditFields.includes(field),
  );

  return isEditAllowed;
};

module.exports = { validateSignUpData, validateEditProfileData };
