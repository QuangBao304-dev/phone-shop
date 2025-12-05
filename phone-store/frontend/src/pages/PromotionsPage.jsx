import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const PromotionsPage = () => {
  // 1. LOGIC ĐẾM NGƯỢC (COUNTDOWN)
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer); // Hết giờ
          return prev;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 2. MOCK DATA: Danh sách sản phẩm khuyến mãi
  const flashSaleItems = [
    {
      id: 1,
      name: "iPhone 14 Pro Max 128GB",
      price: "25.990.000₫",
      oldPrice: "29.990.000₫",
      discount: "-13%",
      sold: 85, // % đã bán (để làm thanh progress bar)
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-14-pro-max-purple-1.jpg",
    },
    {
      id: 2,
      name: "Samsung Galaxy S23 Ultra",
      price: "21.490.000₫",
      oldPrice: "31.990.000₫",
      discount: "-33%",
      sold: 60,
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/a/samsung-galaxy-s23-ultra-green-600x600.jpg",
    },
    {
      id: 3,
      name: "iPad Air 5 M1 WiFi 64GB",
      price: "13.490.000₫",
      oldPrice: "16.990.000₫",
      discount: "-20%",
      sold: 40,
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/ipad-air-5-blue-1.jpg",
    },
    {
      id: 4,
      name: "Tai nghe Sony WH-1000XM5",
      price: "6.490.000₫",
      oldPrice: "7.990.000₫",
      discount: "-19%",
      sold: 90,
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/a/tai-nghe-chup-tai-sony-wh-1000xm5_3_.png",
    },
  ];

  const hotDeals = [
    {
      id: 5,
      name: "MacBook Air M2 13 inch",
      price: "24.990.000₫",
      oldPrice: "28.990.000₫",
      discount: "-14%",
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/macbook-air-m2-midnight-1.jpg",
    },
    {
      id: 6,
      name: "Apple Watch Series 9",
      price: "9.490.000₫",
      oldPrice: "10.990.000₫",
      discount: "-13%",
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/a/p/apple-watch-s9-41mm-gps-midnight-1.jpg",
    },
    {
      id: 7,
      name: "Xiaomi Redmi Note 13",
      price: "4.490.000₫",
      oldPrice: "4.990.000₫",
      discount: "-10%",
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-redmi-note-13-black-thumb.jpg",
    },
    {
      id: 8,
      name: "Loa JBL Charge 5",
      price: "3.490.000₫",
      oldPrice: "3.990.000₫",
      discount: "-12%",
      img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/l/o/loa-bluetooth-jbl-charge-5_1_.png",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f5f6f8] dark:bg-[#101622] pb-12">
      {/* Banner Khuyến Mãi Chính */}
      <section className="relative w-full h-[300px] md:h-[450px] bg-gradient-to-r from-red-600 to-orange-500 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Hiệu ứng vòng tròn trang trí */}
          <div className="absolute w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -top-20 -left-20 animate-pulse"></div>
          <div className="absolute w-[400px] h-[400px] bg-yellow-400/20 rounded-full blur-3xl bottom-0 right-0 animate-pulse"></div>
        </div>

        <div className="container mx-auto px-4 h-full relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="text-white text-center md:text-left pt-8 md:pt-0">
            <h2 className="text-2xl md:text-3xl font-bold text-yellow-300 uppercase tracking-widest mb-2">
              Siêu Sale Tháng 11
            </h2>
            <h1 className="text-5xl md:text-7xl font-black mb-4 drop-shadow-lg">
              GIẢM TỚI 50%
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Săn ngay deal hời - Số lượng có hạn
            </p>
            <button className="px-8 py-3 bg-white text-red-600 font-bold rounded-full shadow-lg hover:scale-105 transition-transform">
              Xem Ngay
            </button>
          </div>
          <div className="hidden md:block">
            {/* Ảnh minh họa banner */}
            <img
              src="https://cdn2.cellphones.com.vn/insecure/rs:fill:500:0/q:90/plain/https://cellphones.com.vn/media/wysiwyg/banner/banner-home-top-right-3.png"
              alt="Sale Banner"
              className="w-[400px] object-contain drop-shadow-2xl animate-bounce-slow"
            />
          </div>
        </div>
      </section>

      {/* --- FLASH SALE SECTION --- */}
      <section className="container mx-auto px-4 -mt-10 relative z-20">
        <div className="bg-white dark:bg-[#182234] rounded-2xl shadow-xl border-t-4 border-red-500 p-6">
          {/* Header Flash Sale */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-black text-red-600 italic uppercase">
                ⚡ Flash Sale
              </h2>
              <div className="flex items-center gap-2 text-white font-bold text-lg">
                <span className="bg-black px-2 py-1 rounded">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
                <span className="text-black dark:text-white">:</span>
                <span className="bg-black px-2 py-1 rounded">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
                <span className="text-black dark:text-white">:</span>
                <span className="bg-black px-2 py-1 rounded">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
              </div>
            </div>
            <Link
              to="#"
              className="text-gray-500 hover:text-red-500 text-sm font-medium flex items-center gap-1"
            >
              Xem tất cả{" "}
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          {/* List Flash Sale */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {flashSaleItems.map((item) => (
              <div
                key={item.id}
                className="group border border-gray-100 dark:border-gray-700 rounded-xl p-4 hover:shadow-lg transition-all bg-white dark:bg-[#182234]"
              >
                <div className="relative aspect-square mb-4">
                  <span className="absolute top-0 left-0 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-tl-lg rounded-br-lg z-10">
                    {item.discount}
                  </span>
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-2 h-10 mb-2">
                  {item.name}
                </h3>
                <div className="flex items-end gap-2 mb-3">
                  <span className="text-red-600 font-bold text-lg">
                    {item.price}
                  </span>
                  <span className="text-gray-400 text-xs line-through mb-1">
                    {item.oldPrice}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="relative w-full h-4 bg-red-100 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-red-500"
                    style={{ width: `${item.sold}%` }}
                  ></div>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-red-600 uppercase">
                    Đã bán {item.sold}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- HOT DEALS --- */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-[#111318] dark:text-white mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-orange-500">
            local_fire_department
          </span>
          Deal Hot Hôm Nay
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {hotDeals.map((item) => (
            <Link
              to={`/product/${item.id}`}
              key={item.id}
              className="block bg-white dark:bg-[#182234] rounded-xl border border-gray-200 dark:border-gray-800 p-4 hover:border-orange-500 transition-colors group"
            >
              <div className="relative aspect-square mb-4 p-2">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-2 mb-2 group-hover:text-orange-500">
                {item.name}
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-orange-500 font-bold text-lg">
                  {item.price}
                </span>
                <span className="bg-orange-100 text-orange-600 text-xs font-bold px-1 rounded">
                  {item.discount}
                </span>
              </div>
              <p className="text-gray-400 text-xs line-through mt-1">
                {item.oldPrice}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Banner phụ */}
      <section className="container mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-48 rounded-xl bg-blue-600 overflow-hidden relative flex items-center p-8 text-white cursor-pointer hover:opacity-95">
            <div className="relative z-10 w-2/3">
              <h3 className="text-2xl font-bold mb-2">Phụ kiện Apple</h3>
              <p className="mb-4 opacity-90">
                Giảm thêm 5% cho thành viên Smember
              </p>
              <span className="text-sm font-bold underline">Mua ngay</span>
            </div>
            <img
              src="https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/a/p/apple-airpods-pro-2-2023-usb-c_1_.png"
              className="absolute right-4 top-4 h-40 object-contain"
            />
          </div>
          <div className="h-48 rounded-xl bg-purple-600 overflow-hidden relative flex items-center p-8 text-white cursor-pointer hover:opacity-95">
            <div className="relative z-10 w-2/3">
              <h3 className="text-2xl font-bold mb-2">Laptop Gaming</h3>
              <p className="mb-4 opacity-90">
                Tặng chuột, balo trị giá 1 triệu
              </p>
              <span className="text-sm font-bold underline">Xem chi tiết</span>
            </div>
            <img
              src="https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/macbook-air-m2-midnight-1.jpg"
              className="absolute right-[-20px] bottom-[-20px] h-48 object-contain rotate-12"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default PromotionsPage;
