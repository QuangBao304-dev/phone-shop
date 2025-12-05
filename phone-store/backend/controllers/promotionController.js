const Promotion = require("../models/Promotion");

// 1. Lấy tất cả khuyến mãi
exports.getPromotions = async (req, res) => {
  try {
    const promotions = await Promotion.find({}).sort({ createdAt: -1 });
    res.json(promotions);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// 2. Tạo khuyến mãi mới
exports.createPromotion = async (req, res) => {
  try {
    const {
      name,
      code,
      discountType,
      discountValue,
      minOrderValue,
      startDate,
      endDate,
      description,
    } = req.body;

    // Tự động xác định trạng thái dựa vào ngày
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);
    let status = "active";

    if (now < start) status = "upcoming";
    if (now > end) status = "expired";

    const promotion = new Promotion({
      name,
      code,
      discountType,
      discountValue,
      minOrderValue,
      startDate,
      endDate,
      status,
      description,
    });

    await promotion.save();
    res.status(201).json(promotion);
  } catch (error) {
    res.status(400).json({ message: "Lỗi tạo khuyến mãi: " + error.message });
  }
};

// 3. Xóa khuyến mãi
exports.deletePromotion = async (req, res) => {
  try {
    await Promotion.findByIdAndDelete(req.params.id);
    res.json({ message: "Đã xóa khuyến mãi" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi xóa" });
  }
};

// 4. Seed Data (Dữ liệu mẫu từ file HTML của bạn)
exports.seedPromotions = async (req, res) => {
  try {
    await Promotion.deleteMany({});
    const sampleData = [
      {
        name: "Giảm giá mừng lễ 30/4",
        code: "SALE3004",
        discountType: "percent",
        discountValue: 15,
        minOrderValue: 2000000,
        startDate: new Date("2024-04-25"),
        endDate: new Date("2024-05-05"),
        status: "active",
        description: "Đơn hàng từ 2.000.000đ",
      },
      {
        name: "Flash Sale cuối tuần",
        code: "FLASHWK",
        discountType: "fixed",
        discountValue: 200000,
        minOrderValue: 0,
        startDate: new Date("2024-05-24"),
        endDate: new Date("2024-05-26"),
        status: "active",
        description: "Sản phẩm iPhone 15 Pro Max",
      },
      {
        name: "Chào hè rực rỡ",
        code: "HELLOSUMMER",
        discountType: "percent",
        discountValue: 10,
        minOrderValue: 0,
        startDate: new Date("2024-06-01"),
        endDate: new Date("2024-06-15"),
        status: "upcoming",
        description: "Tất cả sản phẩm",
      },
    ];
    await Promotion.insertMany(sampleData);
    res.json({ message: "Đã nạp dữ liệu khuyến mãi mẫu!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// 5. Kiểm tra mã giảm giá (Cho khách hàng dùng)
exports.checkPromotion = async (req, res) => {
  try {
    const { code, orderValue } = req.body; // Frontend gửi mã code và tổng tiền đơn hàng lên

    const promotion = await Promotion.findOne({ code: code });

    if (!promotion) {
      return res.status(404).json({ message: "Mã giảm giá không tồn tại!" });
    }

    // Kiểm tra thời hạn
    const now = new Date();
    if (now < new Date(promotion.startDate)) {
      return res
        .status(400)
        .json({ message: "Chương trình khuyến mãi chưa bắt đầu!" });
    }
    if (now > new Date(promotion.endDate) || promotion.status === "expired") {
      return res.status(400).json({ message: "Mã giảm giá đã hết hạn!" });
    }

    // Kiểm tra điều kiện đơn hàng tối thiểu
    if (orderValue < promotion.minOrderValue) {
      return res.status(400).json({
        message: `Đơn hàng phải từ ${new Intl.NumberFormat("vi-VN").format(
          promotion.minOrderValue
        )}đ mới được áp dụng!`,
      });
    }

    // Nếu mọi thứ OK -> Trả về thông tin giảm giá
    res.json({
      success: true,
      discountType: promotion.discountType,
      discountValue: promotion.discountValue,
      name: promotion.name,
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server khi kiểm tra mã" });
  }
};
