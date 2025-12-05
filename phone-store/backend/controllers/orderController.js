const Order = require("../models/Order");
const User = require("../models/User"); // Để lấy ID user ngẫu nhiên khi seed

// 1. Lấy tất cả đơn hàng (Cho Admin)
exports.getAllOrders = async (req, res) => {
  try {
    // populate('user', 'hoTen email') để lấy tên người mua từ bảng User
    const orders = await Order.find({})
      .populate("user", "id hoTen email")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// 2. Cập nhật trạng thái đơn hàng
exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      order.status = req.body.status || order.status;
      if (req.body.status === "Delivered") {
        order.isPaid = true;
        order.paidAt = Date.now();
      }
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: "Không tìm thấy đơn hàng" });
    }
  } catch (error) {
    res.status(500).json({ message: "Lỗi cập nhật đơn hàng" });
  }
};

// 3. Tạo dữ liệu mẫu (Seeding)
exports.seedOrders = async (req, res) => {
  try {
    await Order.deleteMany({});

    // Lấy đại 1 user làm chủ đơn hàng (nếu có)
    const user = await User.findOne({ role: "customer" });
    if (!user)
      return res.json({ message: "Cần tạo User trước khi tạo Order mẫu!" });

    const sampleOrders = [
      {
        user: user._id,
        orderItems: [
          {
            name: "iPhone 15 Pro Max",
            qty: 1,
            image:
              "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg",
            price: 32990000,
            product: "65f1a2b3c4d5e6f7a8b9c0d1",
          },
        ],
        shippingAddress: {
          fullName: "Nguyễn Văn A",
          address: "123 Đường Láng, HN",
          phone: "0912345678",
        },
        totalPrice: 32990000,
        status: "Pending",
      },
      {
        user: user._id,
        orderItems: [
          {
            name: "Samsung S24 Ultra",
            qty: 2,
            image:
              "https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-grey-thumbnew-600x600.jpg",
            price: 28490000,
            product: "65f1a2b3c4d5e6f7a8b9c0d2",
          },
        ],
        shippingAddress: {
          fullName: "Trần Thị B",
          address: "456 Lê Lợi, HCM",
          phone: "0987654321",
        },
        totalPrice: 56980000,
        status: "Shipping",
      },
      {
        user: user._id,
        orderItems: [
          {
            name: "Xiaomi 14",
            qty: 1,
            image:
              "https://cdn.tgdd.vn/Products/Images/42/314143/xiaomi-14-black-thumb-600x600.jpg",
            price: 20990000,
            product: "65f1a2b3c4d5e6f7a8b9c0d3",
          },
        ],
        shippingAddress: {
          fullName: "Lê Văn C",
          address: "789 Nguyễn Trãi, ĐN",
          phone: "0905123123",
        },
        totalPrice: 20990000,
        status: "Delivered",
        isPaid: true,
      },
    ];

    await Order.insertMany(sampleOrders);
    res.json({ message: "Đã tạo đơn hàng mẫu thành công!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi tạo dữ liệu mẫu" });
  }
};
