import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import axios from 'axios';

function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  // 1. STATE THÔNG TIN CƠ BẢN
  const [formData, setFormData] = useState({ fullName: '', phone: '', note: '' });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  
  // 2. STATE ĐỊA CHỈ (3 Cấp độ + Số nhà)
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);

  const [selectedProvince, setSelectedProvince] = useState({ code: '', name: '' });
  const [selectedDistrict, setSelectedDistrict] = useState({ code: '', name: '' });
  const [selectedWard, setSelectedWard] = useState({ code: '', name: '' });
  const [streetAddress, setStreetAddress] = useState('');

  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  // --- GỌI API ĐỊA GIỚI HÀNH CHÍNH VN ---
  // Tải danh sách Tỉnh/Thành ngay khi vào trang
  useEffect(() => {
    axios.get('https://provinces.open-api.vn/api/p/')
      .then(res => setProvinces(res.data))
      .catch(err => console.error("Lỗi tải Tỉnh/Thành:", err));
  }, []);

  // Khi chọn Tỉnh -> Gọi API lấy Quận/Huyện
  const handleProvinceChange = (e) => {
    const code = e.target.value;
    const name = e.target.options[e.target.selectedIndex].text;
    setSelectedProvince({ code, name });
    
    // Reset lại cấp dưới
    setSelectedDistrict({ code: '', name: '' });
    setSelectedWard({ code: '', name: '' });
    setWards([]); 

    if (code) {
      axios.get(`https://provinces.open-api.vn/api/p/${code}?depth=2`)
        .then(res => setDistricts(res.data.districts))
        .catch(err => console.error(err));
    } else {
      setDistricts([]);
    }
  };

  // Khi chọn Quận -> Gọi API lấy Phường/Xã
  const handleDistrictChange = (e) => {
    const code = e.target.value;
    const name = e.target.options[e.target.selectedIndex].text;
    setSelectedDistrict({ code, name });
    
    // Reset cấp dưới
    setSelectedWard({ code: '', name: '' });

    if (code) {
      axios.get(`https://provinces.open-api.vn/api/d/${code}?depth=2`)
        .then(res => setWards(res.data.wards))
        .catch(err => console.error(err));
    } else {
      setWards([]);
    }
  };

  const handleWardChange = (e) => {
    const code = e.target.value;
    const name = e.target.options[e.target.selectedIndex].text;
    setSelectedWard({ code, name });
  };
  // ----------------------------------------

  const calculateTotal = () => cart.reduce((total, item) => total + (Number(item.price) * item.quantity), 0);

  // XỬ LÝ ĐẶT HÀNG
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setFormError(''); 
    
    if (cart.length === 0) return navigate('/cart');

    // Bắt lỗi Tên
    if (formData.fullName.trim().length < 2) {
      setFormError('Vui lòng nhập họ và tên thật!');
      return window.scrollTo(0, 0);
    }

    // Bắt lỗi Số điện thoại chuẩn VN
    const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/g;
    if (!phoneRegex.test(formData.phone)) {
      setFormError('Số điện thoại không hợp lệ!');
      return window.scrollTo(0, 0);
    }

    // Bắt lỗi Địa chỉ (Bắt buộc chọn đủ 3 cấp và nhập số nhà)
    if (!selectedProvince.code || !selectedDistrict.code || !selectedWard.code || !streetAddress.trim()) {
      setFormError('Vui lòng chọn đầy đủ Tỉnh/Thành, Quận/Huyện, Phường/Xã và nhập số nhà cụ thể!');
      return window.scrollTo(0, 0);
    }

    // Ghép nối địa chỉ hoàn chỉnh
    const fullAddress = `${streetAddress.trim()}, ${selectedWard.name}, ${selectedDistrict.name}, ${selectedProvince.name}`;

    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');

    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/orders', {
        fullName: formData.fullName,
        phone: formData.phone,
        address: fullAddress, // Gửi chuỗi địa chỉ cực chuẩn này xuống DB
        note: formData.note,
        items: cart, 
        totalAmount: calculateTotal(),
        paymentMethod: paymentMethod
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert(`🎉 Đặt hàng thành công! Đơn hàng sẽ được giao đến:\n${fullAddress}`);
      clearCart(); 
      navigate('/my-orders'); 
      
    } catch (error) {
      setFormError(error.response?.data?.message || 'Có lỗi khi đặt hàng!');
      window.scrollTo(0, 0);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-8">
          <div className="text-sm text-gray-500 mb-2">
            <Link to="/cart" className="hover:text-rose-500 transition">Giỏ hàng</Link> <span className="mx-2">/</span> <span className="text-gray-900 font-medium">Thanh toán</span>
          </div>
          <h1 className="text-3xl font-heading font-bold text-gray-950">Hoàn Tất Đơn Hàng</h1>
        </div>

        {formError && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-xl font-medium shadow-sm">
            ⚠️ {formError}
          </div>
        )}

        <form onSubmit={handlePlaceOrder} className="flex flex-col lg:flex-row gap-10">
          <div className="w-full lg:w-2/3 space-y-8">
            
            {/* BOX 1: THÔNG TIN GIAO HÀNG (CẬP NHẬT 3 DROPDOWN) */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">1. Thông Tin Giao Hàng</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Họ và tên người nhận *</label>
                  <input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none" placeholder="Nhập họ và tên" />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Số điện thoại *</label>
                  <input type="text" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none" placeholder="09xx xxx xxx" />
                </div>
              </div>

              {/* 3 CỘT DROPDOWN ĐỊA CHỈ */}
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Địa chỉ nhận hàng *</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                {/* Chọn Tỉnh */}
                <select value={selectedProvince.code} onChange={handleProvinceChange} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none cursor-pointer">
                  <option value="">-- Chọn Tỉnh/Thành --</option>
                  {provinces.map(p => <option key={p.code} value={p.code}>{p.name}</option>)}
                </select>

                {/* Chọn Quận */}
                <select value={selectedDistrict.code} onChange={handleDistrictChange} disabled={!selectedProvince.code} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                  <option value="">-- Chọn Quận/Huyện --</option>
                  {districts.map(d => <option key={d.code} value={d.code}>{d.name}</option>)}
                </select>

                {/* Chọn Phường */}
                <select value={selectedWard.code} onChange={handleWardChange} disabled={!selectedDistrict.code} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                  <option value="">-- Chọn Phường/Xã --</option>
                  {wards.map(w => <option key={w.code} value={w.code}>{w.name}</option>)}
                </select>
              </div>

              <div className="mb-5">
                <input type="text" value={streetAddress} onChange={(e) => setStreetAddress(e.target.value)} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none" placeholder="Số nhà, ngõ, tên đường, tòa nhà..." />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Ghi chú (Tùy chọn)</label>
                <textarea rows="2" value={formData.note} onChange={(e) => setFormData({...formData, note: e.target.value})} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none"></textarea>
              </div>
            </div>

            {/* BOX 2: PHƯƠNG THỨC THANH TOÁN */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">2. Phương Thức Thanh Toán</h2>
              <div className="space-y-4">
                <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-rose-500 bg-rose-50/50' : 'border-gray-200 hover:border-rose-300'}`}>
                  <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-5 h-5 accent-rose-600 mr-4" />
                  <div className="flex-1">
                    <span className="block font-semibold text-gray-900">Thanh toán khi nhận hàng (COD)</span>
                    <span className="text-sm text-gray-500">Kiểm tra tranh trước khi thanh toán.</span>
                  </div>
                  <span className="text-3xl">💵</span>
                </label>
                <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'vnpay' ? 'border-rose-500 bg-rose-50/50' : 'border-gray-200 hover:border-rose-300'}`}>
                  <input type="radio" name="payment" value="vnpay" checked={paymentMethod === 'vnpay'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-5 h-5 accent-rose-600 mr-4" />
                  <div className="flex-1">
                    <span className="block font-semibold text-gray-900">Thẻ ATM / VNPay</span>
                    <span className="text-sm text-gray-500">Thanh toán bảo mật qua VNPay.</span>
                  </div>
                  <span className="text-3xl">💳</span>
                </label>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/3">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-28">
              <h2 className="text-lg font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Đơn Hàng Của Bạn</h2>
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm line-clamp-1">{item.title}</p>
                      <p className="text-xs text-gray-500">SL: {item.quantity}</p>
                    </div>
                    <span className="font-medium text-gray-700 text-sm">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-gray-100 pt-5 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-gray-900 font-bold">Tổng Thanh Toán</span>
                  <span className="text-2xl font-bold text-rose-600">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(calculateTotal())}
                  </span>
                </div>
              </div>

              <button type="submit" disabled={loading} className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition shadow-lg disabled:opacity-70 text-lg">
                {loading ? 'Đang xử lý...' : 'ĐẶT HÀNG NGAY'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;