import { BrowserRouter, Routes, Route, Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import About from './pages/About';
import AdminUsers from './pages/AdminUsers';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import News from './pages/News';
import AddArtwork from './pages/AddArtwork';
import { useCart } from './context/CartContext';
import Checkout from './pages/Checkout';
import EditArtwork from './pages/EditArtwork';
import MyOrders from './pages/MyOrders';
import AdminOrders from './pages/AdminOrders';
import Store from './pages/Store';

import Sale from './pages/Sale';
import NewsDetail from './pages/NewsDetail';
import AdminOverview from './pages/AdminOverview'; 
import AdminArtworks from './pages/AdminArtworks';
import Profile from './pages/Profile';
import ProductDetail from './pages/ProductDetail';
import AdminVouchers from './pages/AdminVouchers';
import AdminNews from './pages/AdminNews';


// ==========================================
// 1. LAYOUT DÀNH CHO KHÁCH HÀNG 
// ==========================================
const ClientLayout = ({ user, handleLogout }) => {
  const isLogged = !!user;
  const isAdmin = user?.role === 'admin';
  const { totalItems } = useCart();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState('');

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (searchInput.trim()) {
        navigate(`/?search=${encodeURIComponent(searchInput.trim())}`);
      } else {
        navigate('/');
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 flex items-center justify-between px-4 md:px-8 py-3 shadow-sm">
        
        <Link to="/" className="flex items-center gap-2.5 group w-[15%]">
  {/* === BIỂU TƯỢNG HOA HỒNG CAO CẤP (Thay cho chữ R cũ) === */}
  <div className="w-9 h-9 bg-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-rose-600/20 group-hover:bg-gray-950 transition-all duration-300">
    {/* Mã SVG vẽ hoa hồng cách điệu - Màu trắng */}
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="white" 
      className="w-5 h-5 group-hover:scale-110 transition-transform" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M12 22C12 22 16 18 16 14C16 10 12 9 12 9C12 9 8 10 8 14C8 18 12 22 12 22Z"/>
      <path d="M12 9C12 9 15 7 15 4C15 1 12 1 12 1C12 1 9 1 9 4C9 7 12 9 12 9Z"/>
      <path d="M12 9C14 9 17 11 17 14C17 17 14 19 12 19M12 9C10 9 7 11 7 14C7 17 10 19 12 19"/>
    </svg>
  </div>
  
  {/* === TÊN THƯƠNG HIỆU === */}
  <span className="text-xl font-heading font-extrabold text-gray-950 group-hover:text-rose-600 transition tracking-tight">
    Nhung<span className="text-rose-600 group-hover:text-gray-950">Rose</span>
  </span>
</Link>
        
        <div className="hidden lg:flex items-center justify-center gap-6 text-[13px] font-bold text-gray-800 uppercase tracking-wide flex-1">
  
  <Link to="/about" className="hover:text-rose-600 transition">Giới thiệu</Link>
  
  {/* Thanh chắn dọc */}
  <div className="h-3.5 w-[1px] bg-gray-300 rounded-full opacity-70"></div>
  
  <div className="relative group">
    <Link to="/" className="hover:text-rose-600 transition flex items-center gap-1">
      Danh mục <span className="text-[10px]">▼</span>
    </Link>
    <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl border border-gray-100 rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col overflow-hidden z-50">
      <Link to="/?category=Phong cảnh" className="px-4 py-3 text-sm hover:bg-rose-50 hover:text-rose-600 transition">Phong cảnh</Link>
      <Link to="/?category=Trừu tượng" className="px-4 py-3 text-sm hover:bg-rose-50 hover:text-rose-600 transition">Trừu tượng</Link>
      <Link to="/?category=Nhân vật" className="px-4 py-3 text-sm hover:bg-rose-50 hover:text-rose-600 transition">Nhân vật</Link>
      <Link to="/?category=Kiến trúc" className="px-4 py-3 text-sm hover:bg-rose-50 hover:text-rose-600 transition">Kiến trúc</Link>
    </div>
  </div>

  {/* Thanh chắn dọc */}
  <div className="h-3.5 w-[1px] bg-gray-300 rounded-full opacity-70"></div>

  <Link to="/sale" className="text-rose-600 font-bold hover:text-rose-700 transition">Sale</Link>

  {/* Thanh chắn dọc */}
  <div className="h-3.5 w-[1px] bg-gray-300 rounded-full opacity-70"></div>

  {/* Nút Tin tức mới chuẩn bị xây dựng */}
  <Link to="/news" className="hover:text-rose-600 transition">Tin tức</Link>

</div>

        <div className="flex items-center justify-end gap-6 w-[35%]">
          
          <div className="hidden xl:flex relative w-64">
            <input 
              type="text" 
              placeholder="Tìm kiếm tác phẩm..." 
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={handleSearch} 
              className="w-full border border-gray-300 rounded-full pl-10 pr-4 py-2 text-sm focus:border-rose-500 focus:outline-none transition"
            />
            <svg className="w-4 h-4 absolute left-4 top-2.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>

          <div className="flex items-center gap-5">
            
            <Link to="/store" className="flex flex-col items-center text-gray-600 hover:text-rose-600 transition group">
              <svg className="w-6 h-6 mb-1 text-gray-700 group-hover:text-rose-600 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              <span className="text-[11px] font-medium">Cửa hàng</span>
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex flex-col items-center text-gray-600 hover:text-rose-600 transition group focus:outline-none">
                <svg className="w-6 h-6 mb-1 text-gray-700 group-hover:text-rose-600 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                <span className="text-[11px] font-medium">{isLogged ? user.name.split(' ')[0] : 'Đăng nhập'}</span>
              </button>

              {dropdownOpen && isLogged && (
                <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 py-3 z-50">
                  <div className="px-4 py-2 border-b border-gray-100 mb-2">
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{isAdmin ? 'Quản trị viên' : 'Khách hàng'}</p>
                  </div>
                  {isAdmin && (
                    <Link to="/admin" onClick={() => setDropdownOpen(false)} className="block px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 font-medium">
                      📊 Quản trị Admin
                    </Link>
                  )}
                  <Link to="/profile" onClick={() => setDropdownOpen(false)} className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">👤 Thông tin cá nhân</Link>
                  <Link to="/my-orders" onClick={() => setDropdownOpen(false)} className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">📜 Đơn hàng của tôi</Link>
                  <button onClick={() => { handleLogout(); setDropdownOpen(false); }} className="block w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 border-t border-gray-100 mt-2">
                    🚪 Đăng xuất
                  </button>
                </div>
              )}
              {dropdownOpen && !isLogged && (
                <div className="absolute right-0 mt-3 w-40 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                   <Link to="/login" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Đăng nhập</Link>
                   <Link to="/register" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Đăng ký</Link>
                </div>
              )}
            </div>

            <Link to="/cart" className="flex flex-col items-center text-gray-600 hover:text-rose-600 transition relative group">
              <div className="relative">
                <svg className="w-6 h-6 mb-1 text-gray-700 group-hover:text-rose-600 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-2 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-medium">Giỏ hàng</span>
            </Link>

          </div>
        </div>
      </nav>

      <div className="pt-[74px] min-h-screen">
        <Outlet /> 
      </div>
    </>
  );
};

// ==========================================
// 2. KẾT CẤU DÀNH CHO ADMIN
// ==========================================
const AdminLayout = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-gray-900 text-white flex flex-col fixed h-full shadow-2xl z-10">
        <div className="p-6 border-b border-gray-800">
          <Link to="/" className="text-2xl font-heading font-bold text-rose-500 hover:text-rose-400 transition">NhungRose</Link>
          <p className="text-gray-400 text-xs mt-1 uppercase tracking-widest">Admin Workspace</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 mt-2">
          <Link to="/admin" className={`block px-4 py-3 rounded-xl transition ${path === '/admin' ? 'bg-rose-600 text-white shadow-md' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            📊 Tổng quan
          </Link>
          <Link to="/admin/artworks" className={`block px-4 py-3 rounded-xl transition ${path.includes('/admin/artwork') ? 'bg-rose-600 text-white shadow-md' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            🎨 Quản lý Tranh
          </Link>
          <Link to="/admin/orders" className={`block px-4 py-3 rounded-xl transition ${path.includes('/admin/orders') ? 'bg-rose-600 text-white shadow-md' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            📦 Quản lý Đơn hàng
          </Link>
          <Link to="/admin/users" className={`block px-4 py-3 rounded-xl transition ${path.includes('/admin/users') ? 'bg-rose-600 text-white shadow-md' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            👥 Quản lý Người dùng
          </Link>
          <Link to="/admin/vouchers" className={`block px-4 py-3 rounded-xl transition ${path.includes('/admin/vouchers') ? 'bg-rose-600 text-white shadow-md' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            🎟️ Quản lý Voucher
          </Link>
          <Link to="/admin/news" className={`block px-4 py-3 rounded-xl transition ${path.includes('/admin/news') ? 'bg-rose-600 text-white shadow-md' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
            📰 Quản lý Tin tức
          </Link>
          <Link to="/" className="block px-4 py-3 text-gray-400 hover:text-rose-500 transition mt-10 border-t border-gray-800">
            ← Trở về Trang Khách
          </Link>
        </nav>
      </aside>

      <main className="ml-64 flex-1 p-8 lg:p-10">
        <Outlet />
      </main>
    </div>
  );
};

// ==========================================
// 3. COMPONENT GỐC ĐIỀU PHỐI (APP)
// ==========================================
function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      setUser(JSON.parse(userData)); 
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.reload();
  };
  
  return (
    <BrowserRouter>
      <Routes>
        {/* NHÓM 1: CÁC TRANG CỦA KHÁCH HÀNG */}
        <Route element={<ClientLayout user={user} handleLogout={handleLogout} />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/store" element={<Store />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/sale" element={<Sale />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:slug" element={<NewsDetail />} />
        </Route>

        {/* NHÓM 2: CÁC TRANG CỦA ADMIN  */}
        <Route element={<AdminLayout />}>
          
          <Route path="/admin" element={<AdminOverview />} />
          <Route path="/admin/artworks" element={<AdminArtworks />} />
          <Route path="/admin/add-artwork" element={<AddArtwork />} />
          <Route path="/admin/edit-artwork/:id" element={<EditArtwork />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/vouchers" element={<AdminVouchers />} />
          <Route path="/admin/news" element={<AdminNews />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;