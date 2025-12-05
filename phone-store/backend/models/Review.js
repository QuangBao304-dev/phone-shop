const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },

    // --- THÊM PHẦN NÀY ---
    adminResponse: { type: String }, // Câu trả lời của Admin
    respondedAt: { type: Date }, // Thời gian trả lời
    // ---------------------
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Review", reviewSchema);
