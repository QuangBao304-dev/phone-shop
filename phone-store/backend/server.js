require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const userRoutes = require("./routes/userRoutes");
const path = require("path"); // Thêm dòng này ở đầu file nếu chưa có
const reviewRoutes = require("./routes/reviewRoutes");
const promotionRoutes = require("./routes/promotionRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));
app.use("/api/reviews", reviewRoutes); // Sử dụng
app.use("/api/promotions", promotionRoutes);
// --- THÊM ĐOẠN NÀY ---
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
// ---------------------
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => res.send("API is running..."));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
