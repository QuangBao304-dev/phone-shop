const express = require("express");
const router = express.Router();
const {
  getAllReviews,
  getReviewsByProduct,
  createReview,
  deleteReview,
  seedReviews,
  replyToReview,
} = require("../controllers/reviewController");

router.get("/", getAllReviews); // Admin lấy tất cả
router.get("/product/:productId", getReviewsByProduct); // Lấy review của 1 sp
router.post("/", createReview); // Tạo review mới
router.delete("/:id", deleteReview); // Xóa review
router.get("/seed", seedReviews);
router.put("/:id/reply", replyToReview); // <--- Thêm dòng này (PUT để cập nhật)
module.exports = router;
