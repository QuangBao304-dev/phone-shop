const Review = require("../models/Review");
const Product = require("../models/Product");
const User = require("../models/User");

// 1. Lấy tất cả đánh giá (Cho Admin)
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find({})
      .populate("user", "hoTen email")
      .populate("product", "name image")
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// 2. Lấy đánh giá theo ID sản phẩm (Cho trang Chi tiết sản phẩm)
exports.getReviewsByProduct = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate("user", "hoTen") // Chỉ cần lấy tên người đánh giá
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// 3. Tạo đánh giá mới (Khách hàng gửi lên)
exports.createReview = async (req, res) => {
  try {
    const { userId, productId, rating, comment } = req.body;

    const newReview = new Review({
      user: userId,
      product: productId,
      rating,
      comment,
    });

    await newReview.save();

    // Populate để trả về thông tin user ngay lập tức cho frontend hiện
    await newReview.populate("user", "hoTen");

    res.status(201).json(newReview);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi khi lưu đánh giá" });
  }
};

// 4. Xóa đánh giá
exports.deleteReview = async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Đã xóa đánh giá" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi xóa" });
  }
};

// 5. Seed Data
exports.seedReviews = async (req, res) => {
  /* ... Giữ nguyên hàm seed cũ của bạn ... */
  res.json({ message: "Seed OK" });
};
// 6. Admin trả lời đánh giá
exports.replyToReview = async (req, res) => {
  try {
    const { response } = req.body; // Nội dung trả lời gửi lên từ frontend

    const review = await Review.findById(req.params.id);

    if (review) {
      review.adminResponse = response;
      review.respondedAt = Date.now();
      await review.save();

      // Populate lại thông tin user để trả về frontend hiển thị ngay
      await review.populate("user", "hoTen");

      res.json(review);
    } else {
      res.status(404).json({ message: "Không tìm thấy đánh giá" });
    }
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};
