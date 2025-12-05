const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true }, // Giữ ID số để khớp với frontend hiện tại
    name: { type: String, required: true },
    price: { type: String, required: true }, // Lưu chuỗi "28.990.000₫" để hiển thị
    rawPrice: { type: Number, required: true }, // Lưu số 28990000 để tính toán/lọc
    oldPrice: { type: String },
    description: { type: String },

    // Các mảng dữ liệu chi tiết
    images: [String], // Mảng chứa các link ảnh
    colors: [String], // ["Titan Tự Nhiên", "Titan Xanh"]
    storage: [String], // ["256GB", "512GB"]
    highlights: [String], // ["Chip A17", "Titan siêu nhẹ"]

    specs: { type: String }, // Thông số ngắn gọn
    tag: { type: String }, // "Mới", "Bán chạy"
    tagColor: { type: String }, // Màu của tag

    brand: { type: String }, // "Apple", "Samsung"
    category: { type: String, default: "Phone" }, // "Phone", "Accessory"

    // Cho phụ kiện
    rating: { type: Number, default: 5 },
    reviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
