const validator = require('validator');

const validateSignUpData = (req) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName) {
    throw new Error('First and last name are required');
  }

  if (!validator.isEmail(email)) {
    throw new Error('Invalid email format');
  }

  if (!validator.isLength(password, { min: 6 })) {
    throw new Error('Password must be at least 6 characters long');
  }
};
module.exports = {validateSignUpData};
