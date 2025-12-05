const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    tenDangNhap: { type: String, required: true, unique: true }, // TenDangNhap
    matKhau: { type: String, required: true }, // MatKhau
    hoTen: { type: String }, // (Bổ sung cho Profile)
    sdt: { type: String, required: true }, // SDT
    email: { type: String, required: true, unique: true }, // Email
    diaChi: { type: String }, // DiaChi
    trangThai: { type: Boolean, default: true }, // TrangThai

    // Thay vì bảng Loaitaikhoan riêng, ta dùng field này
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
