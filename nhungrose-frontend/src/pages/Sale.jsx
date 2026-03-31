import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Sale() {
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/vouchers/public')
      .then(res => {
        setVouchers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi lấy voucher:", err);
        setLoading(false);
      });
  }, []);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000); // Trở lại trạng thái Copy sau 2s
  };

  const formatCurrency = (val) => new Intl.NumberFormat('vi-VN').format(val);

  if (loading) return <div className="min-h-screen flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-rose-500"></div></div>;

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-16 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* HEADER - TỐI GIẢN & SANG TRỌNG */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Ưu Đãi Đặc Quyền</h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Mã quà tặng dành riêng cho bạn. Áp dụng ngay tại bước thanh toán để sở hữu những tác phẩm 3D tuyệt mỹ với mức giá tốt nhất.
          </p>
        </div>

        {/* DANH SÁCH VOUCHER */}
        {vouchers.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[32px] border border-gray-100 shadow-sm">
            <span className="text-5xl block mb-4 opacity-50">🎟️</span>
            <p className="text-xl font-bold text-gray-900 mb-2">Hiện tại chưa có ưu đãi nào</p>
            <p className="text-gray-500">Hãy theo dõi NhungRose để cập nhật sớm nhất nhé!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vouchers.map((v) => (
              <div key={v.id} className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-500 flex flex-col relative overflow-hidden group">
                
                {/* Góc trang trí mờ nhạt tạo điểm nhấn */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50/50 rounded-bl-full -z-10 group-hover:scale-110 group-hover:bg-rose-50 transition duration-700"></div>

                <div className="mb-8 z-10">
                  <span className="inline-block px-3 py-1 bg-rose-100 text-rose-600 text-[10px] font-bold uppercase tracking-widest rounded-full mb-5">
                    {v.type === 'percent' ? 'Giảm theo %' : 'Giảm trực tiếp'}
                  </span>
                  
                  {/* Hiển thị số tiền to, rõ ràng */}
                  <h3 className="text-4xl font-black text-gray-900 mb-2 font-heading">
                    {v.type === 'percent' ? `${v.value}%` : `-${v.value / 1000}K`}
                  </h3>
                  
                  <p className="text-gray-800 font-bold text-sm mb-1">{v.description || 'Ưu đãi đặc biệt'}</p>
                  <p className="text-gray-500 text-xs">Áp dụng cho đơn từ {formatCurrency(v.minOrder)}đ</p>
                </div>

                {/* Khu vực Copy Mã */}
                <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between gap-3 z-10">
                  <div className="bg-gray-50 px-4 py-3.5 rounded-2xl border border-gray-100 w-full text-center">
                    <span className="font-mono font-bold text-gray-900 tracking-wider text-base">{v.code}</span>
                  </div>
                  <button 
                    onClick={() => handleCopy(v.code)}
                    className={`flex-shrink-0 px-6 py-3.5 rounded-2xl font-bold transition text-sm ${
                      copiedCode === v.code 
                        ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' 
                        : 'bg-gray-900 text-white hover:bg-rose-600 shadow-lg shadow-gray-900/20'
                    }`}
                  >
                    {copiedCode === v.code ? 'ĐÃ LƯU' : 'COPY'}
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Nút điều hướng mềm mại */}
        <div className="mt-20 text-center">
          <Link to="/" className="inline-block bg-white text-gray-900 border border-gray-200 font-bold px-10 py-4 rounded-full hover:border-gray-900 transition duration-300">
            Khám Phá Cửa Hàng
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Sale;