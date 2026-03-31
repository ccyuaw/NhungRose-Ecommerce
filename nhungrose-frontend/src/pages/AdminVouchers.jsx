import { useState, useEffect } from 'react';
import axios from 'axios';

function AdminVouchers() {
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    code: '', type: 'percent', value: '', minOrder: '', description: ''
  });

  // Lấy token từ localStorage để chứng minh là Admin
  const token = localStorage.getItem('token');
  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchVouchers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/vouchers', config);
      setVouchers(res.data);
    } catch (err) {
      alert('Không thể lấy danh sách voucher');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchVouchers(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/vouchers', formData, config);
      alert('Tạo mã thành công!');
      setFormData({ code: '', type: 'percent', value: '', minOrder: '', description: '' });
      fetchVouchers(); // Load lại bảng
    } catch (err) {
      alert(err.response?.data?.message || 'Lỗi khi tạo mã');
    }
  };

  const handleToggle = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/vouchers/${id}/toggle`, {}, config);
      fetchVouchers();
    } catch (err) {
      alert('Lỗi cập nhật trạng thái');
    }
  };

  const formatCurrency = (val) => new Intl.NumberFormat('vi-VN').format(val);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-8 text-gray-800">Quản Lý Mã Giảm Giá (Voucher)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FORM TẠO MỚI */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
          <h2 className="text-lg font-bold mb-4">Tạo Mã Mới</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Mã Voucher (Viết liền)</label>
              <input 
                type="text" required placeholder="Ví dụ: KHAIXUAN2026"
                className="w-full p-2.5 border rounded-xl outline-none focus:border-rose-500 uppercase"
                value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Loại</label>
                <select 
                  className="w-full p-2.5 border rounded-xl outline-none"
                  value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}
                >
                  <option value="percent">Giảm theo %</option>
                  <option value="amount">Giảm tiền mặt</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Giá trị giảm</label>
                <input 
                  type="number" required placeholder={formData.type === 'percent' ? '10 (%)' : '50000 (đ)'}
                  className="w-full p-2.5 border rounded-xl outline-none"
                  value={formData.value} onChange={e => setFormData({...formData, value: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Đơn tối thiểu (VNĐ)</label>
              <input 
                type="number" required placeholder="Ví dụ: 500000"
                className="w-full p-2.5 border rounded-xl outline-none"
                value={formData.minOrder} onChange={e => setFormData({...formData, minOrder: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Mô tả ngắn</label>
              <textarea 
                rows="2" placeholder="Hiển thị cho khách thấy..."
                className="w-full p-2.5 border rounded-xl outline-none"
                value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <button className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-rose-600 transition shadow-lg shadow-gray-900/10">
              Phát Hành Voucher
            </button>
          </form>
        </div>

        {/* BẢNG DANH SÁCH */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
              <tr>
                <th className="p-4">Mã / Mô tả</th>
                <th className="p-4">Loại / Giá trị</th>
                <th className="p-4">Đơn tối thiểu</th>
                <th className="p-4">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan="4" className="p-8 text-center">Đang tải dữ liệu...</td></tr>
              ) : vouchers.map(v => (
                <tr key={v.id} className="hover:bg-gray-50 transition">
                  <td className="p-4">
                    <div className="font-bold text-gray-900">{v.code}</div>
                    <div className="text-xs text-gray-500">{v.description}</div>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-md font-bold ${v.type === 'percent' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                      {v.type === 'percent' ? `${v.value}%` : `-${formatCurrency(v.value)}đ`}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-medium">{formatCurrency(v.minOrder)}đ</td>
                  <td className="p-4">
                    <button 
                      onClick={() => handleToggle(v.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${v.isActive ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}
                    >
                      {v.isActive ? 'Đang Bật' : 'Đã Tắt'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminVouchers;