const Category = require("../models/Category");

// 1. Lấy tất cả danh mục
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({})
      .populate("parent", "name") // Lấy tên danh mục cha
      .sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// 2. Tạo danh mục mới
exports.createCategory = async (req, res) => {
  try {
    let { name, parent, description } = req.body;

    // Nếu frontend gửi lên "" (không có cha), ta đổi thành null
    if (parent === "") {
      parent = null;
    }

    const category = new Category({ name, parent, description });
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Lỗi tạo danh mục: " + error.message });
  }
};

// 3. Cập nhật danh mục
exports.updateCategory = async (req, res) => {
  try {
    let { name, parent, description } = req.body;
    const category = await Category.findById(req.params.id);

    if (parent === "") {
      parent = null;
    }

    if (category) {
      category.name = name || category.name;
      category.parent = parent;
      category.description = description || category.description;
      await category.save();
      res.json(category);
    } else {
      res.status(404).json({ message: "Không tìm thấy danh mục" });
    }
  } catch (error) {
    res.status(500).json({ message: "Lỗi cập nhật" });
  }
};

// 4. Xóa danh mục
exports.deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Đã xóa danh mục" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi xóa" });
  }
};

// 5. Seed Data (Dữ liệu mẫu từ HTML)
exports.seedCategories = async (req, res) => {
  try {
    await Category.deleteMany({});

    // Danh mục gốc
    const phoneCat = await Category.create({
      name: "Điện thoại",
      productCount: 125,
    });
    const tabletCat = await Category.create({
      name: "Máy tính bảng",
      productCount: 72,
    });
    const accessoryCat = await Category.create({
      name: "Phụ kiện",
      productCount: 250,
    });
    const laptopCat = await Category.create({
      name: "Laptop",
      productCount: 45,
    });

    // Danh mục con
    await Category.create([
      { name: "Điện thoại iPhone", parent: phoneCat._id, productCount: 45 },
      { name: "Điện thoại Samsung", parent: phoneCat._id, productCount: 38 },
      { name: "Ốp lưng", parent: accessoryCat._id, productCount: 110 },
      { name: "Tai nghe", parent: accessoryCat._id, productCount: 80 },
    ]);

    res.json({ message: "Đã nạp danh mục mẫu!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
