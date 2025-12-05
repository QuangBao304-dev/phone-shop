const express = require("express");
const router = express.Router();
const { getUsers, deleteUser } = require("../controllers/userController");

// Định nghĩa đường dẫn
router.get("/", getUsers);
router.delete("/:id", deleteUser);

module.exports = router;
