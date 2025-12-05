import React from "react";
import { Link } from "react-router-dom";

const NewsPage = () => {
  // 1. MOCK DATA: Bài viết nổi bật
  const featuredPost = {
    id: 1,
    title:
      "Đánh giá chi tiết iPhone 15 Pro Max: Titan siêu nhẹ, Camera đỉnh cao",
    excerpt:
      "iPhone 15 Pro Max mang đến những thay đổi lớn nhất về thiết kế trong 3 năm qua với khung viền Titan, nút Action Button và cổng USB-C tốc độ cao.",
    category: "Đánh giá",
    author: "Minh Tuấn",
    date: "25/11/2024",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=2070&auto=format&fit=crop",
  };

  // 2. MOCK DATA: Danh sách tin tức
  const newsList = [
    {
      id: 2,
      title:
        "Samsung Galaxy S24 Ultra lộ diện với khung viền phẳng, chip Snapdragon 8 Gen 3 for Galaxy",
      excerpt:
        "Những hình ảnh render mới nhất cho thấy S24 Ultra sẽ từ bỏ màn hình cong, tập trung vào trải nghiệm bút S-Pen tốt hơn.",
      category: "Tin đồn",
      date: "24/11/2024",
      image:
        "https://images.unsplash.com/photo-1610945265078-3858a082863a?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: 3,
      title:
        "Xiaomi 14 Series ra mắt: Snapdragon 8 Gen 3 đầu tiên thế giới, HyperOS mượt mà",
      excerpt:
        "Xiaomi tiếp tục khẳng định vị thế dẫn đầu về hiệu năng với bộ đôi flagship mới nhất cùng hệ điều hành 'cây nhà lá vườn'.",
      category: "Ra mắt",
      date: "23/11/2024",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1780&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Top 5 phụ kiện không thể thiếu cho người dùng MacBook năm 2024",
      excerpt:
        "Từ hub chuyển đổi, chuột công thái học đến giá đỡ tản nhiệt, đây là những món đồ giúp bạn làm việc hiệu quả hơn.",
      category: "Thủ thuật",
      date: "22/11/2024",
      image:
        "https://images.unsplash.com/photo-1531297461136-82e96df5358e?q=80&w=1925&auto=format&fit=crop",
    },
    {
      id: 5,
      title:
        "iOS 18 có gì mới? Tổng hợp tính năng AI dự kiến sẽ xuất hiện trên iPhone",
      excerpt:
        "Apple đang rục rịch chuẩn bị cho cuộc đua AI với bản cập nhật iOS lớn nhất lịch sử. Siri sẽ thông minh hơn bao giờ hết.",
      category: "Phần mềm",
      date: "21/11/2024",
      image:
        "https://images.unsplash.com/photo-1621768216002-5ac171876625?q=80&w=2074&auto=format&fit=crop",
    },
    {
      id: 6,
      title:
        "So sánh chi tiết chip Apple A17 Pro và Snapdragon 8 Gen 3: Ai là vua hiệu năng?",
      excerpt:
        "Cuộc chiến không hồi kết giữa hai gã khổng lồ công nghệ. Liệu Qualcomm có lật đổ được sự thống trị của Apple?",
      category: "So sánh",
      date: "20/11/2024",
      image:
        "https://images.unsplash.com/photo-1550009158-9ebf6d5229ed?q=80&w=2071&auto=format&fit=crop",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f5f6f8] dark:bg-[#101622] font-display">
      {/* Header Banner */}
      <div className="bg-white dark:bg-[#182234] border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-12 text-center">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
            Blog Công Nghệ
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-[#111318] dark:text-white mb-4">
            Tin Tức Mới Nhất
          </h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Cập nhật xu hướng công nghệ, đánh giá sản phẩm và những thủ thuật
            hữu ích dành cho bạn.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* --- FEATURED POST --- */}
        <section className="mb-16">
          <Link
            to={`/news/${featuredPost.id}`}
            className="group grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
          >
            <div className="relative w-full aspect-video md:aspect-auto md:h-[400px] rounded-2xl overflow-hidden shadow-lg">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                {featuredPost.category}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <span>{featuredPost.date}</span>
                <span>•</span>
                <span>{featuredPost.author}</span>
              </div>
              <h2 className="text-3xl font-bold text-[#111318] dark:text-white group-hover:text-primary transition-colors leading-tight">
                {featuredPost.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg line-clamp-3">
                {featuredPost.excerpt}
              </p>
              <span className="inline-flex items-center gap-2 text-primary font-bold hover:underline mt-2">
                Đọc tiếp{" "}
                <span className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </span>
            </div>
          </Link>
        </section>

        {/* --- LATEST NEWS GRID --- */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-[#111318] dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                newspaper
              </span>
              Tin mới cập nhật
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsList.map((post) => (
              <Link
                to={`/news/${post.id}`}
                key={post.id}
                className="group flex flex-col bg-white dark:bg-[#182234] rounded-xl overflow-hidden shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-md transition-all hover:-translate-y-1"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
                    {post.category}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    {post.date}
                  </div>
                  <h3 className="text-lg font-bold text-[#111318] dark:text-white mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4 flex-1">
                    {post.excerpt}
                  </p>
                  <span className="text-sm font-semibold text-primary flex items-center gap-1">
                    Xem chi tiết{" "}
                    <span className="material-symbols-outlined text-base">
                      chevron_right
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* --- NEWSLETTER --- */}
        <section className="mt-20 bg-primary rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="material-symbols-outlined text-5xl text-white/80 mb-4">
              mail
            </span>
            <h2 className="text-3xl font-bold text-white mb-4">
              Đăng ký nhận tin
            </h2>
            <p className="text-white/90 mb-8 text-lg">
              Nhận thông tin về sản phẩm mới, khuyến mãi và tin tức công nghệ
              nóng hổi mỗi tuần.
            </p>

            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Nhập địa chỉ email của bạn"
                className="flex-1 h-12 px-4 rounded-lg border-none focus:ring-2 focus:ring-white/50 outline-none text-[#111318]"
              />
              <button className="h-12 px-8 bg-[#111318] text-white font-bold rounded-lg hover:bg-gray-900 transition-colors">
                Đăng ký
              </button>
            </form>
            <p className="text-white/60 text-xs mt-4">
              Chúng tôi cam kết không spam. Bạn có thể hủy đăng ký bất cứ lúc
              nào.
            </p>
          </div>

          {/* Background Decoration */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-black rounded-full blur-3xl"></div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default NewsPage;
