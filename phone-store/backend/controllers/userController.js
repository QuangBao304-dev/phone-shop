const User = require("../models/User");

// 1. Lấy danh sách tất cả người dùng
exports.getUsers = async (req, res) => {
  try {
    // Lấy tất cả user nhưng KHÔNG lấy trường mật khẩu (.select('-matKhau'))
    const users = await User.find({})
      .select("-matKhau")
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi Server" });
  }
};

// 2. Xóa người dùng
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (user) {
      // Ngăn không cho xóa Admin (để tránh lỗi hệ thống)
      if (user.role === "admin") {
        return res
          .status(400)
          .json({ message: "Không thể xóa tài khoản Admin!" });
      }

      await user.deleteOne();
      res.json({ message: "Đã xóa người dùng thành công" });
    } else {
      res.status(404).json({ message: "Không tìm thấy người dùng" });
    }
  } catch (error) {
    res.status(500).json({ message: "Lỗi xóa người dùng" });
  }
};
