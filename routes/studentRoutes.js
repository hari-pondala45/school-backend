const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { getStudentProfile } = require("../controllers/studentController");

router.get("/profile", auth, getStudentProfile);

module.exports = router;
