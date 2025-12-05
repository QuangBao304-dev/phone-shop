const Product = require("../models/Product");

// 1. Lấy tất cả sản phẩm
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};

// 2. Lấy chi tiết 1 sản phẩm
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    let product;

    // KIỂM TRA LOGIC TÌM KIẾM THÔNG MINH
    // Nếu id là một con số (Ví dụ: 1, 101) -> Tìm theo trường 'id' (custom)
    if (!isNaN(id)) {
      product = await Product.findOne({ id: id });
    }
    // Nếu id không phải số (là chuỗi ký tự dài của Mongo) -> Tìm theo '_id'
    else {
      // Kiểm tra xem có đúng định dạng ObjectId của MongoDB không (24 ký tự)
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        product = await Product.findById(id);
      }
    }

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
  } catch (err) {
    console.error("Lỗi getProductById:", err);
    // Trả về lỗi chi tiết để dễ debug (nếu cần)
    res.status(500).json({ message: "Lỗi Server: " + err.message });
  }
};

// 3. XÓA SẢN PHẨM
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await product.deleteOne();
      res.json({ message: "Đã xóa sản phẩm" });
    } else {
      res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
  } catch (error) {
    res.status(500).json({ message: "Lỗi xóa sản phẩm" });
  }
};

// 4. TẠO SẢN PHẨM MỚI
exports.createProduct = async (req, res) => {
  try {
    const {
      name,
      rawPrice,
      image,
      category,
      brand,
      description,
      specs,
      colors,
      storage,
    } = req.body;

    // Tự động tạo ID số (Lấy max ID hiện tại + 1)
    const lastProduct = await Product.findOne().sort({ id: -1 });
    const newId = lastProduct ? lastProduct.id + 1 : 1;

    const formattedPrice = new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(rawPrice);

    const product = new Product({
      id: newId,
      name,
      price: formattedPrice,
      rawPrice,
      image, // Link ảnh (có thể là link upload hoặc link online)
      images: [image], // Mặc định cho vào mảng images
      brand,
      category,
      description,
      specs,
      colors:
        typeof colors === "string"
          ? colors.split(",").map((c) => c.trim())
          : colors,
      storage:
        typeof storage === "string"
          ? storage.split(",").map((s) => s.trim())
          : storage,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi tạo sản phẩm" });
  }
};

// 5. CẬP NHẬT SẢN PHẨM
exports.updateProduct = async (req, res) => {
  try {
    const {
      name,
      rawPrice,
      image,
      brand,
      category,
      description,
      specs,
      colors,
      storage,
    } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.rawPrice = rawPrice || product.rawPrice;
      product.price = rawPrice
        ? new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(rawPrice)
        : product.price;
      product.image = image || product.image;
      if (image && !product.images.includes(image)) {
        product.images = [image]; // Cập nhật lại ảnh chính
      }

      product.brand = brand || product.brand;
      product.category = category || product.category;
      product.description = description || product.description;
      product.specs = specs || product.specs;

      if (colors)
        product.colors =
          typeof colors === "string"
            ? colors.split(",").map((c) => c.trim())
            : colors;
      if (storage)
        product.storage =
          typeof storage === "string"
            ? storage.split(",").map((s) => s.trim())
            : storage;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }
  } catch (error) {
    res.status(500).json({ message: "Lỗi cập nhật" });
  }
};

// 6. SEED DATA (Nạp dữ liệu mẫu)
exports.seedProducts = async (req, res) => {
  try {
    await Product.deleteMany({}); // Xóa sạch

    const sampleData = [
      // === ĐIỆN THOẠI ===
      {
        id: 1,
        name: "iPhone 15 Pro Max",
        brand: "Apple",
        category: "Phone",
        price: "32.990.000₫",
        rawPrice: 32990000,
        oldPrice: "34.990.000₫",
        specs: 'RAM 8GB, Màn hình 6.7"',
        tag: "Mới",
        tagColor: "bg-green-500",
        description: "iPhone 15 Pro là iPhone đầu tiên có thiết kế từ titan...",
        images: [
          "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg",
        ],
        colors: ["Titan Tự Nhiên", "Titan Xanh", "Titan Đen"],
        storage: ["256GB", "512GB", "1TB"],
      },
      {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        brand: "Samsung",
        category: "Phone",
        price: "28.490.000₫",
        rawPrice: 28490000,
        oldPrice: "37.490.000₫",
        specs: 'RAM 12GB, Màn hình 6.8"',
        tag: "Bán chạy",
        tagColor: "bg-orange-500",
        description: "Galaxy S24 Ultra mở ra kỷ nguyên AI mới.",
        images: [
          "https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-grey-thumbnew-600x600.jpg",
        ],
        colors: ["Xám Titan", "Vàng Titan"],
        storage: ["256GB", "512GB"],
      },
      // ... (Bạn có thể thêm các điện thoại khác ở đây nếu muốn) ...

      // === PHỤ KIỆN (Link ảnh TGDD chuẩn) ===
      {
        id: 101,
        name: "AirPods Pro 2 USB-C",
        brand: "Apple",
        category: "Accessory",
        price: "5.990.000₫",
        rawPrice: 5990000,
        description: "Tai nghe chống ồn chủ động.",
        images: [
          "https://cdn.tgdd.vn/Products/Images/54/315364/airpods-pro-gen-2-magsafe-type-c-thumb-600x600.jpg",
        ],
        colors: ["Trắng"],
      },
      {
        id: 102,
        name: "Sạc Anker 20W Nano III",
        brand: "Anker",
        category: "Accessory",
        price: "390.000₫",
        rawPrice: 390000,
        description: "Củ sạc siêu nhỏ gọn.",
        images: [
          "https://cdn.tgdd.vn/Products/Images/60/296758/adapter-sac-type-c-20w-anker-nano-3-a2147-trang-thumb-600x600.jpeg",
        ],
        colors: ["Trắng"],
      },
      {
        id: 108,
        name: "Chuột Logitech MX Master 3S",
        brand: "Logitech",
        category: "Accessory",
        price: "2.490.000₫",
        rawPrice: 2490000,
        description: "Chuột công thái học.",
        images: [
          "https://cdn.tgdd.vn/Products/Images/86/285747/chuot-bluetooth-logitech-mx-master-3s-xam-thumb-600x600.jpg",
        ],
        colors: ["Đen", "Trắng"],
      },
    ];

    await Product.insertMany(sampleData);
    res.json({ message: "Đã nạp dữ liệu thành công!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi khi nạp dữ liệu" });
  }
};
