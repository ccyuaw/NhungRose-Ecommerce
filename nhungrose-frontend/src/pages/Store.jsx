import { useState } from 'react';
import { Link } from 'react-router-dom';

function Store() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Tạm thời giả lập việc gửi form
    alert('Cảm ơn bạn đã liên hệ! NhungRose sẽ phản hồi bạn trong thời gian sớm nhất.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Breadcrumb & Tiêu đề */}
        <div className="text-center mb-12">
          <div className="text-sm text-gray-500 mb-2">
            <Link to="/" className="hover:text-rose-500 transition">Trang chủ</Link> <span className="mx-2">/</span> <span className="text-gray-900 font-medium">Cửa hàng</span>
          </div>
          <h1 className="text-3xl font-heading font-bold text-gray-950 mb-4 uppercase">Hệ Thống Cửa Hàng</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Ghé thăm không gian nghệ thuật 3D của NhungRose hoặc để lại lời nhắn cho chúng tôi.</p>
        </div>

        {/* Khu vực Bản đồ & Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col lg:flex-row">
          
          {/* CỘT TRÁI: BẢN ĐỒ GOOGLE MAPS */}
          <div className="w-full lg:w-1/2 h-[400px] lg:h-auto bg-gray-100 relative">
            <iframe 
              // Đã thay đổi đường dẫn src thành địa chỉ của bạn
              src="https://maps.google.com/maps?q=1395%20Giải%20Phóng,%20Hoàng%20Mai,%20Hà%20Nội,%20Việt%20Nam&t=&z=16&ie=UTF8&iwloc=&output=embed" 
              className="absolute inset-0 w-full h-full border-0" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Bản đồ Cửa hàng NhungRose"
            ></iframe>
          </div>

          {/* CỘT PHẢI: FORM LIÊN HỆ */}
          <div className="w-full lg:w-1/2 p-8 lg:p-12">
            <h2 className="text-lg font-bold text-gray-900 mb-6 uppercase tracking-wider border-b border-gray-100 pb-4">Liên Hệ Với Chúng Tôi</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Tên của bạn *</label>
                <input 
                  type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  className="w-full p-3 rounded-lg bg-white border border-gray-300 focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none transition" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Địa chỉ Email *</label>
                <input 
                  type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  className="w-full p-3 rounded-lg bg-white border border-gray-300 focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none transition" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Số điện thoại *</label>
                <input 
                  type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                  className="w-full p-3 rounded-lg bg-white border border-gray-300 focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none transition" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Thông điệp</label>
                <textarea 
                  rows="4" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} 
                  className="w-full p-3 rounded-lg bg-white border border-gray-300 focus:border-rose-500 focus:ring-1 focus:ring-rose-200 outline-none transition resize-none"
                ></textarea>
              </div>
              
              <div className="pt-2">
                <button type="submit" className="bg-[#cc0000] hover:bg-red-800 text-white font-bold py-3 px-8 rounded transition uppercase text-sm shadow-md">
                  Gửi Đi
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Store;