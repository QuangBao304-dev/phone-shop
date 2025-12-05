const express = require("express");
const router = express.Router();
const {
  getAllOrders,
  updateOrderStatus,
  seedOrders,
} = require("../controllers/orderController");

router.get("/", getAllOrders);
router.put("/:id", updateOrderStatus);
router.get("/seed", seedOrders); // Chạy link này để tạo dữ liệu

module.exports = router;
