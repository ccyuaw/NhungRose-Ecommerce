import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="bg-white min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* 1. HERO SECTION (BANNER GIỚI THIỆU) */}
        <div className="bg-[#111827] rounded-[32px] p-12 md:p-20 text-center text-white mb-20 shadow-xl relative overflow-hidden">
          {/* Hiệu ứng mờ nền nhẹ */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-900/40 rounded-full -z-10 blur-3xl"></div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-black mb-6 tracking-tight leading-tight">
            Nâng Tầm Không Gian Sống Bằng Nghệ Thuật Tranh 3D <span className="text-rose-500">NhungRose</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Không chỉ là những bức tranh treo tường, chúng tôi mang đến những kiệt tác 3D chân thực, biến mỗi bức tường thành một câu chuyện nghệ thuật đầy cảm hứng.
          </p>
          <Link to="/store" className="inline-block bg-rose-600 text-white font-bold px-10 py-4 rounded-xl hover:bg-rose-700 transition shadow-lg shadow-rose-600/30">
            Khám Phá Cửa Hàng
          </Link>
        </div>

        {/* 2. CÂU CHUYỆN THƯƠNG HIỆU */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="md:w-1/2 rounded-[32px] overflow-hidden shadow-lg aspect-square border-4 border-white">
            <img src="https://bizweb.dktcdn.net/100/516/168/files/y-nghia-canh-son-thuy-huu-tinh-tren-gom-su-bat-trang-phuc-loc-vien-minh-jpeg.jpg" alt="Tranh 3D NhungRose" className="w-full h-full object-cover" />
          </div>
          <div className="md:w-1/2 space-y-5 text-gray-800">
            <p className="text-xs font-bold text-rose-500 uppercase tracking-widest">Khởi Nguồn Đam Mê</p>
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">Nghệ Thuật Cảm Xúc & Chất Lượng</h2>
            <p className="text-lg leading-relaxed">
              Khởi nguồn từ niềm đam mê sâu sắc với vẻ đẹp không gian sống và sự chân thực của công nghệ 3D, <strong className="text-gray-950">NhungRose</strong> được thành lập với sứ mệnh mang cái đẹp nghệ thuật đẳng cấp đến gần hơn với mọi ngôi nhà.
            </p>
            <p className="text-lg leading-relaxed">
              Chúng tôi tin rằng, một bức tranh treo tường không chỉ là vật trang trí đơn thuần, mà là linh hồn của căn phòng, phản ánh gu thẩm mỹ và cá tính của gia chủ. Vì vậy, mỗi tác phẩm tại NhungRose đều được chúng tôi chăm chút tỉ mỉ từ khâu lên ý tưởng đến khâu sản xuất, đảm bảo mang lại trải nghiệm cảm xúc chân thực nhất.
            </p>
          </div>
        </div>

        {/* 3. SỨ MỆNH & TẦM NHÌN */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
          <div className="bg-[#f8fafc] p-10 rounded-[28px] border border-gray-100 space-y-4 shadow-sm group">
            <div className="w-14 h-14 rounded-2xl bg-white text-rose-600 flex items-center justify-center text-2xl shadow-inner border border-gray-100 group-hover:bg-rose-50 transition">🌟</div>
            <h3 className="text-xl font-bold text-gray-900 pt-3">Sứ Mệnh Của Chúng Tôi</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Mang đến những giải pháp trang trí không gian sống thông minh, sang trọng và đầy cảm hứng thông qua các tác phẩm tranh 3D chân thực, đạt chuẩn chất lượng quốc tế.
            </p>
          </div>
          <div className="bg-[#f8fafc] p-10 rounded-[28px] border border-gray-100 space-y-4 shadow-sm group">
            <div className="w-14 h-14 rounded-2xl bg-white text-rose-600 flex items-center justify-center text-2xl shadow-inner border border-gray-100 group-hover:bg-rose-50 transition">💎</div>
            <h3 className="text-xl font-bold text-gray-900 pt-3">Tầm Nhìn 2030</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Trở thành thương hiệu hàng đầu Việt Nam và vươn tầm khu vực trong lĩnh vực sản xuất và cung cấp tranh 3D treo tường nghệ thuật cao cấp cho các công trình nhà ở, văn phòng và khách sạn.
            </p>
          </div>
        </div>

        {/* 4. TẠI SAO CHỌN NHUNGROSE? (4 Core Values) */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-2">Giá Trị Cốt Lõi</p>
            <h2 className="text-3xl font-heading font-bold text-gray-900">Điều Gì Tạo Nên Sự Khác Biệt?</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🎨', title: 'Thiết Kế Độc Quyền', desc: 'Sở hữu hàng trăm mẫu tranh 3D duy nhất, đa dạng phong cách từ Cổ điển đến Hiện đại.' },
              { icon: '✅', title: 'Chất Lượng Đỉnh Cao', desc: 'Công nghệ in UV cao cấp trên vải Canvas/Mực in quốc tế, đảm bảo độ chân thực và bền màu 100%.' },
              { icon: '⭐', title: 'Dịch Vụ Chuyên Nghiệp', desc: 'Tư vấn chuyên sâu, lắp đặt tận nơi, chính sách bảo hành rõ ràng và ưu việt.' },
              { icon: '🎁', title: 'Quà Tặng Ý Nghĩa', desc: 'Mỗi bức tranh là món quà tinh tế, mang lại tài lộc và an khang cho người nhận.' }
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-[24px] shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition group">
                <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center text-3xl mb-6 shadow-inner border-2 border-rose-100 group-hover:scale-110 transition">
                  {item.icon}
                </div>
                <h4 className="font-bold text-gray-900 mb-3">{item.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. LIÊN HỆ GỌI */}
        <div className="text-center bg-[#f8fafc] p-12 rounded-[32px] border border-gray-100 shadow-inner">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Sẵn Sàng Làm Mới Không Gian Của Bạn?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/store" className="bg-gray-900 text-white font-bold px-10 py-4 rounded-xl hover:bg-rose-600 transition shadow-lg">
              Đến Cửa Hàng Ngay
            </Link>
            <Link to="/news" className="bg-white text-gray-900 border border-gray-200 font-bold px-10 py-4 rounded-xl hover:border-gray-900 transition">
              Đọc Tin Tức Nghệ Thuật
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;