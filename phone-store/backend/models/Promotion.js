const mongoose = require("mongoose");

const promotionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // Tên chương trình
    code: { type: String, required: true, unique: true }, // Mã giảm giá (VD: SALE3004)
    discountType: {
      type: String,
      enum: ["percent", "fixed"],
      default: "percent",
    }, // Loại giảm: % hoặc số tiền
    discountValue: { type: Number, required: true }, // Giá trị giảm
    minOrderValue: { type: Number, default: 0 }, // Giá trị đơn hàng tối thiểu
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["active", "upcoming", "expired"],
      default: "active",
    }, // Trạng thái
    description: { type: String }, // Mô tả điều kiện
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Promotion", promotionSchema);
