const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs"); // <--- 1. Import thư viện fs

// --- CẤU HÌNH UPLOAD ẢNH ---
const storage = multer.diskStorage({
  destination(req, file, cb) {
    const dir = "uploads/";
    // 2. Kiểm tra xem thư mục có tồn tại không, nếu không thì tạo mới
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    cb(null, dir);
  },
  filename(req, file, cb) {
    // Đặt tên file: tên-gốc-ngày-giờ.jpg
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error("Chỉ chấp nhận file ảnh (jpg, jpeg, png)!")); // Trả về Error object
  }
}

const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});
// ----------------------------

// Import Controller
const {
  getProducts,
  getProductById,
  seedProducts,
  deleteProduct,
  createProduct,
  updateProduct,
} = require("../controllers/productController");

// --- ĐỊNH NGHĨA CÁC ROUTE ---

// 1. Route Upload Ảnh
router.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).send("Không có file nào được tải lên");
  }
  // Trả về đường dẫn chuẩn (thay thế dấu \ ngược trên Windows thành /)
  res.send(`/${req.file.path.replace(/\\/g, "/")}`);
});

router.get("/", getProducts);
router.get("/seed", seedProducts);
router.get("/:id", getProductById);
router.post("/", createProduct);
router.delete("/:id", deleteProduct);
router.put("/:id", updateProduct);

module.exports = router;
