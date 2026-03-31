import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password
      });

      alert('Đăng ký thành công! Hãy đăng nhập để tiếp tục.');
      navigate('/login'); // Chuyển hướng sang trang đăng nhập
      
    } catch (err) {
      setError(err.response?.data?.message || 'Có lỗi xảy ra khi đăng ký');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#f1f5f9] px-4">
      <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-heading font-bold text-gray-900 mb-2">Tạo Tài Khoản</h2>
          <p className="text-gray-500 text-sm">Gia nhập không gian nghệ thuật NhungRose</p>
        </div>
        
        {error && <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-6 text-sm border border-red-100 text-center">{error}</div>}

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1.5">Họ và tên</label>
            <input 
              type="text" required value={name} onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-200 outline-none transition text-gray-900"
              placeholder="Nhập tên của bạn"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1.5">Email</label>
            <input 
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-200 outline-none transition text-gray-900"
              placeholder="email@example.com"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1.5">Mật khẩu</label>
            <input 
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-200 outline-none transition text-gray-900"
              placeholder="Tạo mật khẩu (ít nhất 6 ký tự)"
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full bg-rose-600 hover:bg-rose-700 text-white font-medium py-3.5 rounded-lg transition duration-300 shadow-sm disabled:opacity-70 mt-4"
          >
            {loading ? 'Đang xử lý...' : 'Đăng Ký'}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-8">
          Đã có tài khoản? <Link to="/login" className="text-rose-600 font-medium hover:underline">Đăng nhập tại đây</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;