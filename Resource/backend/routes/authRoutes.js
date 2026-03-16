const express = require("express");
const { register, login } = require("../controllers/authController");

const router = express.Router();

// Public route to create a student/faculty account.
router.post("/register", register);

// Public route to authenticate and return JWT token.
router.post("/login", login);

module.exports = router;
