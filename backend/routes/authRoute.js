const express = require("express");
const router = express.Router();
const c = require("../controllers/authController");

router.post("/auth/register", c.register);
router.post("/auth/login", c.login);

module.exports = router;