import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  // === CÁC STATE QUẢN LÝ VOUCHER ===
  const [voucherCode, setVoucherCode] = useState('');
  const [discountData, setDiscountData] = useState({ amount: 0, code: '', desc: '' });
  const [voucherStatus, setVoucherStatus] = useState({ type: '', text: '' });
  const [loadingVoucher, setLoadingVoucher] = useState(false);

  // === TÍNH TOÁN TIỀN NONG ===
  const cartTotal = cart.reduce((sum, item) => {
    const itemPrice = item.priceCalc || item.price; 
    return sum + (itemPrice * item.quantity);
  }, 0);

  const finalTotal = cartTotal - discountData.amount; // Tiền khách thực trả

  const formatCurrency = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  // === HÀM XỬ LÝ ÁP DỤNG MÃ ===
  const handleApplyVoucher = async () => {
    if (!voucherCode.trim()) {
      return setVoucherStatus({ type: 'error', text: 'Vui lòng nhập mã giảm giá!' });
    }

    setLoadingVoucher(true);
    setVoucherStatus({ type: '', text: '' });

    try {
      const response = await axios.post('http://localhost:5000/api/vouchers/apply', {
        code: voucherCode,
        cartTotal: cartTotal
      });

      setDiscountData({ 
        amount: response.data.discountAmount, 
        code: response.data.code,
        desc: response.data.description
      });
      setVoucherStatus({ type: 'success', text: response.data.message });
      setVoucherCode(''); // Reset ô nhập
    } catch (error) {
      setDiscountData({ amount: 0, code: '', desc: '' }); // Xóa giảm giá nếu mã sai
      setVoucherStatus({ type: 'error', text: error.response?.data?.message || 'Lỗi áp dụng mã!' });
    } finally {
      setLoadingVoucher(false);
    }
  };

  const removeVoucher = () => {
    setDiscountData({ amount: 0, code: '', desc: '' });
    setVoucherStatus({ type: '', text: '' });
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#f8fafc]">
        <div className="text-6xl mb-6">🛒</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Giỏ hàng của bạn đang trống</h2>
        <Link to="/" className="mt-6 bg-rose-600 hover:bg-rose-700 text-white px-8 py-3 rounded-xl font-bold transition shadow-lg shadow-rose-600/30">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-12 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-heading font-bold text-gray-900 mb-8">Giỏ Hàng Của Bạn</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* CỘT TRÁI: DANH SÁCH SẢN PHẨM (Giữ nguyên như cũ) */}
          <div className="w-full lg:w-2/3 space-y-4">
            {cart.map((item, index) => {
              const currentPrice = item.priceCalc || item.price; 
              return (
                <div key={index} className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6 relative">
                  <button onClick={() => removeFromCart(index)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition">✕</button>
                  <img src={item.image_url} alt={item.title} className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-xl border border-gray-100" />
                  
                  <div className="flex-1 w-full">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 pr-6">{item.title}</h3>
                    <p className="text-xs text-rose-600 font-bold bg-rose-50 px-2 py-1 rounded inline-block mb-3 uppercase border border-rose-100">
                      {item.category || 'Khác'}
                    </p>
                    {item.customWidth && (
                      <div className="text-sm text-gray-600 mb-3 bg-gray-50 p-2.5 rounded-lg inline-block border border-gray-100">
                        Kích thước: <span className="font-bold text-gray-900">{item.customWidth}m x {item.customHeight}m</span> 
                        <span className="text-gray-300 mx-2">|</span> 
                        Diện tích: <span className="font-bold text-rose-600">{item.customArea} m²</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-4 mt-1">
                      <p className="font-bold text-gray-900 text-lg">{formatCurrency(currentPrice)}</p>
                      <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                        <button onClick={() => updateQuantity(index, item.quantity - 1)} className="px-3 py-1 text-gray-600 hover:bg-gray-200">-</button>
                        <span className="px-4 font-semibold text-gray-900 text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(index, item.quantity + 1)} className="px-3 py-1 text-gray-600 hover:bg-gray-200">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CỘT PHẢI: TỔNG ĐƠN HÀNG VÀ VOUCHER */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Tổng Đơn Hàng</h2>
              
              {/* KHU VỰC NHẬP MÃ GIẢM GIÁ */}
              <div className="mb-6 pb-6 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-700 mb-2">Mã giảm giá / Voucher</p>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Nhập mã ở đây..." 
                    value={voucherCode} 
                    onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
                    disabled={discountData.amount > 0} // Vô hiệu hóa nếu đã áp dụng
                    className="flex-1 p-3 rounded-xl border border-gray-200 focus:border-rose-500 outline-none transition text-sm font-bold tracking-wider disabled:bg-gray-100 disabled:text-gray-400"
                  />
                  {!discountData.amount ? (
                    <button 
                      onClick={handleApplyVoucher} disabled={loadingVoucher}
                      className="bg-gray-900 hover:bg-gray-800 text-white px-5 rounded-xl font-bold text-sm transition disabled:opacity-70"
                    >
                      {loadingVoucher ? '...' : 'Áp Dụng'}
                    </button>
                  ) : (
                    <button 
                      onClick={removeVoucher}
                      className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-5 rounded-xl font-bold text-sm transition"
                    >
                      Hủy
                    </button>
                  )}
                </div>
                
                {/* HIỂN THỊ THÔNG BÁO VOUCHER */}
                {voucherStatus.text && (
                  <p className={`text-xs font-medium mt-2 flex items-center gap-1 ${voucherStatus.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>
                    {voucherStatus.type === 'success' ? '✅' : '⚠️'} {voucherStatus.text}
                  </p>
                )}
              </div>

              {/* TỔNG TIỀN */}
              <div className="space-y-3 mb-6 text-sm text-gray-600">
                <div className="flex justify-between items-center">
                  <span>Tạm tính ({cart.length} sản phẩm):</span>
                  <span className="font-medium text-gray-900">{formatCurrency(cartTotal)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span>Phí thiết kế/cắt ghép:</span>
                  <span className="font-medium text-green-600">Miễn phí</span>
                </div>

                {/* NẾU CÓ VOUCHER THÌ HIỆN DÒNG TRỪ TIỀN NÀY LÊN */}
                {discountData.amount > 0 && (
                  <div className="flex justify-between items-center text-rose-600 font-medium bg-rose-50 p-2.5 rounded-lg border border-rose-100">
                    <div>
                      <span>Giảm giá Voucher:</span>
                      <p className="text-xs text-rose-500 opacity-80 mt-0.5">{discountData.desc}</p>
                    </div>
                    <span>- {formatCurrency(discountData.amount)}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-100 pt-6 mb-8 flex justify-between items-end">
                <span className="font-bold text-gray-900">Tổng cộng:</span>
                <span className="text-3xl font-extrabold text-rose-600">{formatCurrency(finalTotal)}</span>
              </div>

              {/* Lưu ý: Chỗ này bạn có thể truyền số tiền finalTotal sang trang Checkout bằng State của React Router */}
              <button 
                onClick={() => navigate('/checkout', { state: { discountData, finalTotal } })}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-rose-600/30"
              >
                Tiến Hành Thanh Toán
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;