const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// 1. ĐĂNG KÝ (Register)
exports.register = async (req, res) => {
  try {
    // Frontend gửi lên các biến tiếng Anh
    const { fullName, email, password, phone } = req.body;

    // 1. Kiểm tra xem email hoặc tên đăng nhập đã có chưa
    // Vì Schema yêu cầu 'tenDangNhap' và 'email' đều unique
    const existingUser = await User.findOne({
      $or: [{ email: email }, { tenDangNhap: email }],
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Email hoặc Tên đăng nhập đã tồn tại" });
    }

    // 2. Mã hóa mật khẩu
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Tạo user mới (MAP ĐÚNG VỚI SCHEMA TIẾNG VIỆT)
    const newUser = new User({
      tenDangNhap: email, // Bắt buộc: Lấy email làm tên đăng nhập mặc định
      matKhau: hashedPassword, // Bắt buộc: Lưu mật khẩu đã mã hóa
      hoTen: fullName, // Optional
      email: email, // Bắt buộc
      sdt: phone || "0000000000", // Bắt buộc: Nếu ko có sdt thì lưu số tạm
      diaChi: "",
      trangThai: true,
      role: "customer", // Mặc định là khách
    });

    await newUser.save();

    res.status(201).json({ message: "Đăng ký tài khoản thành công!" });
  } catch (err) {
    console.error("Lỗi đăng ký:", err);
    res.status(500).json({ message: "Lỗi Server: " + err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Tìm user trong DB (Trường email)
    const user = await User.findOne({ email: email });

    // Kiểm tra xem có user không
    if (!user) {
      return res.status(400).json({ message: "Tài khoản không tồn tại" });
    }

    // So sánh mật khẩu (Trường matKhau)
    const isMatch = await bcrypt.compare(password, user.matKhau);
    if (!isMatch) {
      return res.status(400).json({ message: "Mật khẩu không đúng" });
    }

    // Tạo Token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Trả về dữ liệu (Map sang tiếng Anh để Frontend dễ dùng)
    res.json({
      token,
      user: {
        id: user._id,
        fullName: user.hoTen,
        email: user.email,
        role: user.role, // <--- Quan trọng: Frontend sẽ dựa vào cái này để phân quyền
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi Server" });
  }
};

// 2. TẠO TÀI KHOẢN ADMIN GỐC (Chạy 1 lần)
exports.seedAdmin = async (req, res) => {
  try {
    // Thông tin Admin mặc định
    const email = "admin@techphone.vn";
    const password = "admin123456";
    const tenDangNhap = "admin";

    // Kiểm tra xem đã có chưa
    let admin = await User.findOne({ email: email });
    if (admin) {
      return res.json({ message: "Admin đã tồn tại, không cần tạo lại." });
    }

    // Mã hóa mật khẩu
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Tạo mới theo đúng Schema tiếng Việt của bạn
    admin = new User({
      tenDangNhap: tenDangNhap,
      matKhau: hashedPassword,
      hoTen: "Administrator",
      email: email,
      sdt: "0999999999",
      diaChi: "Headquarter",
      role: "admin", // <--- Đánh dấu là Admin
      trangThai: true,
    });

    await admin.save();
    res.json({
      message: "Tạo Admin thành công!",
      account: { email, password },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi tạo Admin: " + err.message });
  }
};
