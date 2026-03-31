import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      // Nếu là admin thì đẩy vào Dashboard, nếu là khách thì đẩy ra Trang chủ
      if (response.data.user.role === 'admin') {
          window.location.href = '/admin'; // Dùng window.location để force reload lại layout
      } else {
          window.location.href = '/';
      }
      
    } catch (err) {
      setError(err.response?.data?.message || 'Có lỗi xảy ra khi đăng nhập');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#f1f5f9] px-4">
      <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-heading font-bold text-gray-900 mb-2">Đăng Nhập</h2>
          <p className="text-gray-500 text-sm">Chào mừng bạn quay lại với NhungRose</p>
        </div>
        
        {error && <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-6 text-sm border border-red-100 text-center">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1.5">Email</label>
            <input 
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-200 outline-none transition text-gray-900"
              placeholder="admin@nhungrose.com"
            />
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-1.5">
                <label className="block text-gray-700 text-sm font-medium">Mật khẩu</label>
                <a href="#" className="text-xs text-rose-500 hover:underline">Quên mật khẩu?</a>
            </div>
            <input 
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-200 outline-none transition text-gray-900"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3.5 rounded-lg transition duration-300 shadow-sm disabled:opacity-70 mt-4"
          >
            {loading ? 'Đang xác thực...' : 'Đăng Nhập'}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-8">
          Chưa có tài khoản? <Link to="/register" className="text-rose-600 font-medium hover:underline">Tạo tài khoản mới</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;