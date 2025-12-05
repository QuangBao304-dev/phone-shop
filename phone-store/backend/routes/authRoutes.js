const express = require("express");
const router = express.Router();
// Import đủ 3 hàm: đăng ký, đăng nhập, và tạo admin
const { register, login, seedAdmin } = require("../controllers/authController");

// Định nghĩa các đường dẫn
router.post("/register", register);
router.post("/login", login);

// --- QUAN TRỌNG: Dòng này giúp link seed-admin hoạt động ---
router.get("/seed-admin", seedAdmin);

module.exports = router;
