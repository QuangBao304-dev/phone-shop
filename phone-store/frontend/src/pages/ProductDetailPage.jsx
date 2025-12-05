import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // State Giao diện
  const [mainImage, setMainImage] = useState("");
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState(0);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [activeTab, setActiveTab] = useState("desc");
  const [showSuccessMsg, setShowSuccessMsg] = useState(false);

  // State Đánh giá
  const [reviews, setReviews] = useState([]);
  const [userRating, setUserRating] = useState(5);
  const [userComment, setUserComment] = useState("");
  const [replyText, setReplyText] = useState(""); // State lưu tạm nội dung trả lời
  const [replyingTo, setReplyingTo] = useState(null); // ID đánh giá đang trả lời

  // 1. Fetch Dữ liệu
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Lấy thông tin sản phẩm
        const productRes = await axios.get(
          `http://localhost:5000/api/products/${id}`
        );
        const data = productRes.data;
        setProduct(data);

        // Setup ảnh & giá mặc định
        if (data.images && data.images.length > 0) setMainImage(data.images[0]);
        else if (data.image) setMainImage(data.image);

        if (data.variantPrices && data.variantPrices.length > 0)
          setCurrentPrice(data.variantPrices[0]);
        else setCurrentPrice(data.rawPrice);

        // Lấy danh sách đánh giá từ Server (quan trọng)
        try {
          // Lưu ý: route này cần được hỗ trợ bởi backend
          // Nếu bạn dùng ID số (1, 2) thì backend cần tìm theo field product (custom id)
          // Nếu dùng MongoID thì tìm theo _id.
          // Ở đây ta giả định backend đã xử lý tìm kiếm thông minh hoặc ta tìm theo MongoID
          const reviewsRes = await axios.get(
            `http://localhost:5000/api/reviews/product/${data._id}`
          );
          setReviews(reviewsRes.data);
        } catch (err) {
          setReviews([]); // Nếu chưa có review nào hoặc lỗi thì để rỗng
        }

        setLoading(false);
      } catch (error) {
        console.error("Lỗi tải dữ liệu:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Cập nhật giá khi chọn dung lượng
  useEffect(() => {
    if (
      product &&
      product.variantPrices &&
      product.variantPrices[selectedStorage]
    ) {
      setCurrentPrice(product.variantPrices[selectedStorage]);
    }
  }, [selectedStorage, product]);

  const handleAddToCart = (buyNow = false) => {
    if (user?.role === "admin") return;
    const itemToAdd = {
      id: product.id,
      name: product.name,
      price: currentPrice,
      img: mainImage,
      variant: `${product.colors?.[selectedColor] || ""} ${
        product.storage?.[selectedStorage] || ""
      }`.trim(),
    };
    addToCart(itemToAdd);
    if (buyNow) navigate("/checkout");
    else {
      setShowSuccessMsg(true);
      setTimeout(() => setShowSuccessMsg(false), 2000);
    }
  };

  // --- GỬI ĐÁNH GIÁ (KHÁCH HÀNG) ---
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!userComment.trim()) return;

    try {
      const res = await axios.post("http://localhost:5000/api/reviews", {
        userId: user.id || user._id,
        productId: product._id, // Dùng MongoID để liên kết chuẩn
        rating: userRating,
        comment: userComment,
      });
      setReviews([res.data, ...reviews]);
      setUserComment("");
      setUserRating(5);
      alert("Đánh giá của bạn đã được gửi!");
    } catch (error) {
      alert("Lỗi khi gửi đánh giá.");
    }
  };

  // --- TRẢ LỜI ĐÁNH GIÁ (ADMIN) ---
  const handleAdminReply = async (reviewId) => {
    if (!replyText.trim()) return;
    try {
      // Gọi API cập nhật câu trả lời
      const res = await axios.put(
        `http://localhost:5000/api/reviews/${reviewId}/reply`,
        {
          response: replyText,
        }
      );

      // Cập nhật lại UI
      const updatedReviews = reviews.map((r) =>
        r._id === reviewId
          ? { ...r, adminResponse: replyText, respondedAt: new Date() }
          : r
      );
      setReviews(updatedReviews);
      setReplyingTo(null);
      setReplyText("");
      alert("Đã gửi câu trả lời!");
    } catch (error) {
      alert("Lỗi khi gửi câu trả lời.");
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span
        key={i}
        className={`material-symbols-outlined text-sm ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      >
        star
      </span>
    ));
  };

  const formatCurrency = (val) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(val);
  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("vi-VN");

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        ).toFixed(1)
      : 0;

  if (loading || !product)
    return (
      <div className="min-h-screen flex justify-center items-center">
        Đang tải...
      </div>
    );

  return (
    <main className="w-full max-w-[1200px] mx-auto px-4 sm:px-10 lg:px-20 py-5 bg-[#f5f6f8] dark:bg-[#101622] relative">
      {/* Toast */}
      {showSuccessMsg && user?.role !== "admin" && (
        <div className="fixed top-24 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-xl z-50 animate-fade-in-down flex items-center gap-2">
          <span className="material-symbols-outlined">check_circle</span>
          <span className="font-bold">Đã thêm vào giỏ hàng!</span>
        </div>
      )}

      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 py-4 mb-4">
        <Link
          to="/"
          className="text-gray-500 hover:text-primary text-sm font-medium"
        >
          Trang chủ
        </Link>{" "}
        <span className="text-gray-500 text-sm">/</span>
        <Link
          to="/products"
          className="text-gray-500 hover:text-primary text-sm font-medium"
        >
          Sản phẩm
        </Link>{" "}
        <span className="text-gray-500 text-sm">/</span>
        <span className="text-[#111318] dark:text-white text-sm font-medium">
          {product.name}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16">
        {/* Gallery */}
        <div className="flex flex-col gap-4">
          <div className="w-full aspect-square rounded-xl overflow-hidden bg-white border flex items-center justify-center p-4">
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {(product.images && product.images.length > 0
              ? product.images
              : [product.image]
            ).map((img, index) => (
              <div
                key={index}
                onClick={() => setMainImage(img)}
                className={`cursor-pointer rounded-lg border-2 overflow-hidden p-1 ${
                  mainImage === img ? "border-primary" : "border-transparent"
                }`}
              >
                <img
                  src={img}
                  className="w-full h-full object-contain aspect-square"
                  alt=""
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-6">
          <h1 className="text-3xl font-black text-[#111318] dark:text-white">
            {product.name}
          </h1>
          <p className="text-primary text-3xl font-bold">
            {formatCurrency(currentPrice)}
          </p>

          {/* Options */}
          {product.colors && (
            <div className="flex flex-col gap-2">
              <p className="font-semibold text-sm">Màu sắc:</p>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    className={`border px-4 py-2 rounded ${
                      selectedColor === i
                        ? "border-primary text-primary bg-primary/5"
                        : "hover:border-gray-400"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}
          {product.storage && (
            <div className="flex flex-col gap-2">
              <p className="font-semibold text-sm">Phiên bản:</p>
              <div className="flex gap-2 flex-wrap">
                {product.storage.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedStorage(i)}
                    className={`border px-4 py-2 rounded ${
                      selectedStorage === i
                        ? "border-primary text-primary bg-primary/5"
                        : "hover:border-gray-400"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Buttons / Admin Mode */}
          {user?.role === "admin" ? (
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-blue-600">
                visibility
              </span>
              <div>
                <p className="font-bold text-blue-800 dark:text-blue-200">
                  Chế độ Quản trị viên
                </p>
                <p className="text-sm text-blue-600 dark:text-blue-300">
                  Chức năng mua hàng đã bị ẩn.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex gap-4 mt-4">
              <button
                onClick={() => handleAddToCart(false)}
                className="flex-1 bg-primary/10 text-primary py-3 rounded-lg font-bold hover:bg-primary hover:text-white transition-colors"
              >
                Thêm vào giỏ
              </button>
              <button
                onClick={() => handleAddToCart(true)}
                className="flex-1 bg-primary text-white py-3 rounded-lg font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30"
              >
                Mua Ngay
              </button>
            </div>
          )}

          {/* Highlights */}
          {product.highlights && (
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
              <p className="font-bold mb-2">Đặc điểm nổi bật:</p>
              <ul className="list-disc pl-5 text-sm text-gray-600 dark:text-gray-400 space-y-1">
                {product.highlights.map((hl, i) => (
                  <li key={i}>{hl}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16 bg-white dark:bg-[#182234] rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
        <div className="border-b border-gray-200 dark:border-gray-700 flex gap-8 mb-6">
          <button
            onClick={() => setActiveTab("desc")}
            className={`pb-4 border-b-2 font-bold ${
              activeTab === "desc"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500"
            }`}
          >
            Mô tả
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-4 border-b-2 font-bold ${
              activeTab === "reviews"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500"
            }`}
          >
            Đánh giá ({reviews.length})
          </button>
        </div>

        <div>
          {activeTab === "desc" && (
            <p className="leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line">
              {product.description}
            </p>
          )}

          {activeTab === "reviews" && (
            <div className="flex flex-col md:flex-row gap-10">
              <div className="w-full md:w-1/3">
                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl text-center mb-6">
                  <p className="text-5xl font-black text-primary">
                    {averageRating}
                    <span className="text-xl text-gray-400">/5</span>
                  </p>
                  <div className="flex justify-center my-2 text-yellow-400">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <span
                        key={i}
                        className={`material-symbols-outlined ${
                          i <= Math.round(averageRating) ? "fill-current" : ""
                        }`}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">
                    {reviews.length} lượt đánh giá
                  </p>
                </div>

                {user?.role !== "admin" && (
                  <div className="border-t pt-6 border-gray-100 dark:border-gray-700">
                    <h4 className="font-bold mb-4">Viết đánh giá của bạn</h4>
                    {user ? (
                      <form
                        onSubmit={handleSubmitReview}
                        className="flex flex-col gap-4"
                      >
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              type="button"
                              key={star}
                              onClick={() => setUserRating(star)}
                              className={`material-symbols-outlined text-2xl ${
                                star <= userRating
                                  ? "text-yellow-400 fill-current"
                                  : "text-gray-300"
                              }`}
                            >
                              star
                            </button>
                          ))}
                        </div>
                        <textarea
                          value={userComment}
                          onChange={(e) => setUserComment(e.target.value)}
                          className="w-full p-3 border rounded-lg h-24 dark:bg-gray-900 dark:border-gray-700 focus:ring-2 focus:ring-primary/50 outline-none"
                          placeholder="Chia sẻ cảm nhận..."
                          required
                        ></textarea>
                        <button
                          type="submit"
                          className="bg-primary text-white py-2 rounded-lg font-bold hover:bg-blue-600 transition-colors"
                        >
                          Gửi đánh giá
                        </button>
                      </form>
                    ) : (
                      <div className="text-center p-4 border border-dashed border-gray-300 rounded-lg">
                        <Link
                          to="/login"
                          className="text-primary font-bold hover:underline"
                        >
                          Đăng nhập ngay
                        </Link>{" "}
                        để đánh giá.
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="w-full md:w-2/3 space-y-6">
                {reviews.length > 0 ? (
                  reviews.map((review) => (
                    <div
                      key={review._id || review.id}
                      className="border-b pb-6 last:border-0 border-gray-100 dark:border-gray-700"
                    >
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600 uppercase flex-shrink-0">
                          {review.user?.hoTen
                            ? review.user.hoTen.charAt(0)
                            : "U"}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <p className="font-bold text-[#111318] dark:text-white">
                              {review.user?.hoTen || "Người dùng"}
                            </p>
                            <p className="text-xs text-gray-400">
                              {review.createdAt
                                ? formatDate(review.createdAt)
                                : review.date}
                            </p>
                          </div>
                          <div className="flex text-yellow-400 mb-2 text-xs">
                            {renderStars(review.rating)}
                          </div>
                          <p className="text-gray-600 dark:text-gray-300 text-sm">
                            {review.comment}
                          </p>

                          {/* --- KHU VỰC TRẢ LỜI CỦA ADMIN --- */}

                          {/* 1. Hiển thị câu trả lời đã có */}
                          {review.adminResponse && (
                            <div className="mt-3 ml-2 pl-3 border-l-4 border-primary bg-gray-50 dark:bg-gray-800 p-3 rounded-r-lg">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="material-symbols-outlined text-primary text-sm">
                                  support_agent
                                </span>
                                <span className="text-xs font-bold text-primary">
                                  Phản hồi từ Cửa hàng
                                </span>
                              </div>
                              <p className="text-sm text-gray-700 dark:text-gray-300">
                                {review.adminResponse}
                              </p>
                            </div>
                          )}

                          {/* 2. Form trả lời (Chỉ hiện cho Admin nếu chưa trả lời) */}
                          {user?.role === "admin" && !review.adminResponse && (
                            <div className="mt-3">
                              {replyingTo === review._id ? (
                                <div className="flex gap-2 items-start animate-fade-in-down">
                                  <input
                                    type="text"
                                    autoFocus
                                    value={replyText}
                                    onChange={(e) =>
                                      setReplyText(e.target.value)
                                    }
                                    className="flex-1 border rounded px-3 py-2 text-sm focus:ring-1 focus:ring-primary outline-none dark:bg-gray-900 dark:border-gray-700"
                                    placeholder="Nhập câu trả lời..."
                                  />
                                  <button
                                    onClick={() => handleAdminReply(review._id)}
                                    className="bg-primary text-white px-3 py-2 rounded text-xs font-bold hover:bg-blue-600"
                                  >
                                    Gửi
                                  </button>
                                  <button
                                    onClick={() => setReplyingTo(null)}
                                    className="text-gray-500 px-2 py-2 text-xs hover:text-red-500"
                                  >
                                    <span className="material-symbols-outlined text-lg">
                                      close
                                    </span>
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => {
                                    setReplyingTo(review._id);
                                    setReplyText("");
                                  }}
                                  className="text-xs font-bold text-blue-500 hover:underline flex items-center gap-1"
                                >
                                  <span className="material-symbols-outlined text-sm">
                                    reply
                                  </span>{" "}
                                  Trả lời
                                </button>
                              )}
                            </div>
                          )}
                          {/* ---------------------------------- */}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg">
                    Chưa có đánh giá nào cho sản phẩm này.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default ProductDetailPage;
