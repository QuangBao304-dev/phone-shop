import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Import useAuth để kiểm tra quyền

// 1. Import Swiper và các modules cần thiết
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import iphoneBannerImg from "../img/1fix-170923-193758.jpg";
import samsungBannerImg from "../img/samsung-galaxy-s24-ultra-5g-thumb-youtube-1020x570.jpg";
import xiaomiBannerImg from "../img/GHN3m9ZXIAAWwBX-1280x720.jpg";
// 2. Import CSS của Swiper
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade"; // Nếu muốn hiệu ứng mờ dần (Optional)

const HomePage = () => {
  const { user } = useAuth(); // Lấy thông tin user

  // Dữ liệu cho Slider (Banner)
  const banners = [
    {
      id: 1,
      title: "iPhone 15 Pro Max",
      subTitle: "Thiết kế Titan bền bỉ. Chip A17 Pro mạnh mẽ nhất.",
      img: iphoneBannerImg,
      link: "/product/1",
      buttonText: "Mua Ngay",
    },
    {
      id: 2,
      title: "Samsung Galaxy S24 Ultra",
      subTitle: "Quyền năng Galaxy AI. Mở ra kỷ nguyên điện thoại mới.",
      img: samsungBannerImg, // Ảnh minh họa S24
      link: "/product/2",
      buttonText: "Khám Phá AI",
    },
    {
      id: 3,
      title: "Xiaomi 14 Series",
      subTitle: "Thấu kính huyền thoại Leica. Bắt trọn khoảnh khắc.",
      img: xiaomiBannerImg, // Ảnh minh họa Xiaomi
      link: "/product/3",
      buttonText: "Đặt Trước",
    },
  ];

  // Dữ liệu sản phẩm (Giữ nguyên)
  const products = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      price: "32.990.000₫",
      oldPrice: "34.990.000₫",
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_3.png",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      price: "28.490.000₫",
      tag: "Trả góp 0%",
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/s/ss-s24-ultra-xam-222.png",
    },
    {
      id: 3,
      name: "Xiaomi 14",
      price: "20.990.000₫",
      tag: "Mới",
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-14_2_.png",
    },
    {
      id: 4,
      name: "OPPO Find N3",
      price: "40.990.000₫",
      tag: "Bán chạy",
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-find-n3-flip-2.png",
    },
  ];

  return (
    <main className="flex-1 bg-[#f5f6f8] dark:bg-[#101622]">
      {/* --- HERO SLIDER SECTION --- */}
      <section className="container mx-auto px-4 py-6 md:py-8">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          loop={true}
          autoplay={{
            delay: 2000, // Tự động trượt sau 2 giây
            disableOnInteraction: false,
          }}
          className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl group"
        >
          {banners.map((banner) => (
            <SwiperSlide key={banner.id} className="relative w-full h-full">
              {/* Ảnh nền */}
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{ backgroundImage: `url('${banner.img}')` }}
              >
                {/* Lớp phủ Gradient (Giữ nguyên yêu cầu của bạn) */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent"></div>

                {/* Nội dung chữ */}
                <div className="absolute inset-0 flex items-center">
                  <div className="p-8 md:p-16 max-w-2xl text-white">
                    <h2 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg leading-tight animate-fade-in-up">
                      {banner.title}
                    </h2>
                    <p className="text-lg md:text-xl mb-8 drop-shadow-md text-gray-200 animate-fade-in-up delay-100">
                      {banner.subTitle}
                    </p>

                    <Link
                      to={banner.link}
                      className="inline-flex items-center justify-center h-14 px-8 bg-[#256af4] text-white text-lg font-bold rounded-xl hover:bg-blue-600 transition-all hover:scale-105 shadow-lg shadow-blue-500/30 animate-fade-in-up delay-200"
                    >
                      {banner.buttonText}
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Custom Navigation Styles (Optional: Làm đẹp nút mũi tên) */}
          {/* Đã xóa thẻ style jsx global gây lỗi, CSS đã chuyển vào index.css */}
        </Swiper>
      </section>

      {/* Best Sellers Grid (Phần dưới giữ nguyên) */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-[#111318] dark:text-white text-3xl font-bold tracking-tight">
            Sản phẩm bán chạy nhất
          </h2>
          <Link
            to="/products"
            className="text-[#256af4] font-semibold hover:underline flex items-center gap-1"
          >
            Xem tất cả{" "}
            <span className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {products.map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              className="flex flex-col gap-3 group cursor-pointer bg-white dark:bg-[#182234] rounded-2xl p-4 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-full aspect-square overflow-hidden rounded-xl bg-gray-50 dark:bg-gray-800 p-4 relative">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal transition-transform duration-500 group-hover:scale-110"
                />
                {product.tag && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {product.tag}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="text-[#111318] dark:text-white text-base font-bold truncate group-hover:text-[#256af4] transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-baseline gap-2">
                  <p className="text-[#256af4] text-lg font-black">
                    {product.price}
                  </p>
                  {product.oldPrice && (
                    <p className="text-gray-400 text-xs font-medium line-through">
                      {product.oldPrice}
                    </p>
                  )}
                </div>
              </div>

              {/* --- ĐOẠN NÀY LÀ MỚI: NÚT MUA HÀNG --- */}
              {/* Chỉ hiển thị nút "Thêm vào giỏ" nếu KHÔNG phải là Admin */}
              {user?.role !== "admin" && (
                <div className="mt-2">
                  <button className="w-full flex items-center justify-center gap-2 bg-primary/10 text-primary h-10 rounded-lg text-sm font-bold transition-colors hover:bg-primary hover:text-white">
                    <span className="material-symbols-outlined text-[18px]">
                      add_shopping_cart
                    </span>
                    Thêm vào giỏ
                  </button>
                </div>
              )}
              {/* ------------------------------------ */}
            </Link>
          ))}
        </div>
      </section>

      {/* Brands Section */}
      <section className="container mx-auto px-4 py-12 border-t border-gray-200 dark:border-gray-800 mt-8">
        <h2 className="text-[#111318] dark:text-white text-2xl font-bold mb-8 text-center">
          Thương hiệu nổi bật
        </h2>
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {["Apple", "Samsung", "Xiaomi", "OPPO", "Vivo", "Realme"].map(
            (brand) => (
              <div
                key={brand}
                className="bg-white dark:bg-[#182234] px-8 py-4 rounded-xl shadow-sm font-black text-xl text-gray-400 border border-gray-100 dark:border-gray-800 flex items-center justify-center min-w-[120px]"
              >
                {brand}
              </div>
            )
          )}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
