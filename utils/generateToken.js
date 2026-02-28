const jwt = require("jsonwebtoken");

// Generate JWT token for user with id & role
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d", // token valid for 7 days
  });
};

module.exports = generateToken;