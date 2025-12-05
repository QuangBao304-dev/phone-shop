const multer = require("multer");
const path = require("path");

// Cấu hình nơi lưu trữ và tên file
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/"); // Ảnh sẽ được lưu vào thư mục 'backend/uploads'
  },
  filename(req, file, cb) {
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

// Kiểm tra định dạng file
function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb("Images only!");
  }
}

const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

module.exports = upload;
