import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', currentPassword: '', newPassword: '', confirmPassword: '' });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Lấy thông tin user hiện tại từ két sắt LocalStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      setFormData(prev => ({ ...prev, name: parsedUser.name }));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    // Rào chắn bảo vệ: Kiểm tra mật khẩu xác nhận
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      return setMessage({ type: 'error', text: 'Mật khẩu xác nhận không khớp!' });
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put('http://localhost:5000/api/auth/profile', {
        name: formData.name,
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage({ type: 'success', text: response.data.message });
      
      // Cập nhật lại két sắt LocalStorage với tên mới
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      // Xóa trắng form mật khẩu
      setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
      
      // Bắt buộc trình duyệt f5 lại nhẹ để Navbar cập nhật tên mới
      setTimeout(() => window.location.reload(), 1500);

    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Có lỗi xảy ra!' });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-12 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-gray-950">Thông Tin Cá Nhân</h1>
          <p className="text-sm text-gray-500 mt-1">Quản lý thông tin hiển thị và bảo mật tài khoản của bạn.</p>
        </div>

        {message.text && (
          <div className={`mb-6 px-6 py-4 rounded-xl font-medium shadow-sm border ${message.type === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-600 border-red-200'}`}>
            {message.type === 'success' ? '✅ ' : '⚠️ '} {message.text}
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex items-center gap-5">
            <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center text-3xl font-bold border-4 border-white shadow-sm">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-gray-200 text-gray-700 text-xs font-semibold rounded-full uppercase tracking-wider">
                {user.role === 'admin' ? 'Quản trị viên' : 'Khách hàng'}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            {/* Đổi tên */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">1. Thông Tin Cơ Bản</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Họ và Tên</label>
                <input 
                  type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none transition" 
                />
              </div>
            </div>

            {/* Đổi mật khẩu */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">2. Đổi Mật Khẩu <span className="text-xs text-gray-400 font-normal">(Bỏ trống nếu không muốn đổi)</span></h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Mật khẩu hiện tại</label>
                  <input 
                    type="password" placeholder="••••••••" value={formData.currentPassword} onChange={(e) => setFormData({...formData, currentPassword: e.target.value})} 
                    className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none transition" 
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Mật khẩu mới</label>
                    <input 
                      type="password" placeholder="••••••••" value={formData.newPassword} onChange={(e) => setFormData({...formData, newPassword: e.target.value})} 
                      className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none transition" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Xác nhận mật khẩu mới</label>
                    <input 
                      type="password" placeholder="••••••••" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} 
                      className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none transition" 
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button type="submit" disabled={loading} className="bg-gray-900 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-xl transition shadow-md disabled:opacity-70">
                {loading ? 'Đang cập nhật...' : 'Lưu Thay Đổi'}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Profile;