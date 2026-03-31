import { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';

function Home() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // 1. ĐỌC URL ĐỂ LẤY TỪ KHÓA TÌM KIẾM VÀ DANH MỤC
  const [searchParams] = useSearchParams();
  const searchKeyword = searchParams.get('search') || ''; 
  const categoryFilter = searchParams.get('category') || ''; // Lấy danh mục từ URL

  // 2. CÁC STATE LỌC CỤC BỘ (GIÁ & SẮP XẾP)
  const [sortBy, setSortBy] = useState('newest'); 
  const [activePriceFilter, setActivePriceFilter] = useState('all'); 
  const [minPrice, setMinPrice] = useState(''); 
  const [maxPrice, setMaxPrice] = useState(''); 

  // 3. GỌI API LẤY TOÀN BỘ TRANH
  useEffect(() => {
    axios.get('http://localhost:5000/api/artworks')
      .then((response) => {
        setArtworks(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Lỗi tải tranh:", error);
        setLoading(false);
      });
  }, []);

  // 4. HÀM LỌC "CHỐNG ĐẠN" (Xử lý mọi điều kiện)
  const getProcessedArtworks = () => {
    let result = [...artworks]; 

    // Lọc theo từ khóa tìm kiếm trên Navbar
    if (searchKeyword.trim()) {
      const keyword = searchKeyword.toLowerCase();
      result = result.filter(art => {
        const titleMatch = art.title && art.title.toLowerCase().includes(keyword);
        const descMatch = art.description && art.description.toLowerCase().includes(keyword);
        return titleMatch || descMatch; // Chống lỗi nếu title/desc bị null
      });
    }

    // Lọc theo DANH MỤC CỨNG (Từ Menu Sidebar hoặc Menu Navbar)
    if (categoryFilter.trim()) {
      // Ép kiểu về 'Khác' nếu tranh cũ trong DB chưa có category
      result = result.filter(art => (art.category || 'Khác') === categoryFilter);
    }

    // Lọc theo Giá (Nút bấm nhanh)
    if (activePriceFilter === 'under1m') {
      result = result.filter(art => art.price < 1000000);
    } else if (activePriceFilter === '1m-3m') {
      result = result.filter(art => art.price >= 1000000 && art.price <= 3000000);
    } else if (activePriceFilter === 'over3m') {
      result = result.filter(art => art.price > 3000000);
    }

    // Lọc theo Giá (Tự nhập)
    if (minPrice) result = result.filter(art => art.price >= Number(minPrice));
    if (maxPrice) result = result.filter(art => art.price <= Number(maxPrice));

    // Sắp xếp
    if (sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price); 
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price); 
    } else {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); 
    }

    return result;
  };

  const displayedArtworks = getProcessedArtworks();

  const handleQuickPriceFilter = (range) => {
    setActivePriceFilter(range);
    setMinPrice('');
    setMaxPrice('');
  };

  // Nút Xóa bộ lọc: Chuyển thẳng về trang chủ sạch sẽ
  const clearAllFilters = () => {
    setActivePriceFilter('all'); 
    setMinPrice(''); 
    setMaxPrice(''); 
    navigate('/'); 
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen text-gray-900 pb-20">
      <div className="max-w-7xl mx-auto px-6 pt-10 flex flex-col lg:flex-row gap-10">
        
        {/* === SIDEBAR (CỘT TRÁI) === */}
        <aside className="w-full lg:w-1/4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-28 space-y-8">
            
            {/* DANH MỤC */}
            <div>
              <h2 className="font-heading font-bold text-lg text-gray-950 mb-4 border-b border-gray-100 pb-3 uppercase tracking-wider">Danh Mục 3D</h2>
              <ul className="space-y-3 text-sm font-medium text-gray-600">
                <li>
                  <button onClick={() => navigate('/?category=Phong cảnh')} className={`flex items-center justify-between w-full transition group ${categoryFilter === 'Phong cảnh' ? 'text-rose-600 font-bold' : 'hover:text-rose-600'}`}>
                    <span className="flex items-center gap-2"><span className="text-lg">🌄</span> Phong cảnh</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('/?category=Trừu tượng')} className={`flex items-center justify-between w-full transition group ${categoryFilter === 'Trừu tượng' ? 'text-rose-600 font-bold' : 'hover:text-rose-600'}`}>
                    <span className="flex items-center gap-2"><span className="text-lg">🌀</span> Trừu tượng</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('/?category=Nhân vật')} className={`flex items-center justify-between w-full transition group ${categoryFilter === 'Nhân vật' ? 'text-rose-600 font-bold' : 'hover:text-rose-600'}`}>
                    <span className="flex items-center gap-2"><span className="text-lg">👤</span> Nhân vật & Sinh vật</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('/?category=Kiến trúc')} className={`flex items-center justify-between w-full transition group ${categoryFilter === 'Kiến trúc' ? 'text-rose-600 font-bold' : 'hover:text-rose-600'}`}>
                    <span className="flex items-center gap-2"><span className="text-lg">🏛️</span> Kiến trúc & Đô thị</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('/')} className="flex items-center justify-between w-full text-gray-900 font-bold mt-2 pt-2 border-t border-gray-50 hover:text-rose-600">
                    <span>🔄 Xem tất cả</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* BỘ LỌC GIÁ */}
            <div>
              <h3 className="font-bold text-gray-950 mb-4 text-sm uppercase tracking-wider border-b border-gray-100 pb-3">Khoảng Giá</h3>
              <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                <button onClick={() => handleQuickPriceFilter('all')} className={`py-2 rounded font-medium transition ${activePriceFilter === 'all' && !minPrice && !maxPrice ? 'bg-rose-600 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>Tất cả</button>
                <button onClick={() => handleQuickPriceFilter('under1m')} className={`py-2 rounded font-medium transition ${activePriceFilter === 'under1m' ? 'bg-rose-600 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>Dưới 1Tr</button>
                <button onClick={() => handleQuickPriceFilter('1m-3m')} className={`py-2 rounded font-medium transition ${activePriceFilter === '1m-3m' ? 'bg-rose-600 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>1Tr - 3Tr</button>
                <button onClick={() => handleQuickPriceFilter('over3m')} className={`py-2 rounded font-medium transition ${activePriceFilter === 'over3m' ? 'bg-rose-600 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>Trên 3Tr</button>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <input type="number" placeholder="Từ" value={minPrice} onChange={(e) => { setMinPrice(e.target.value); setActivePriceFilter(''); }} className="w-full p-2 rounded bg-gray-50 border border-gray-200 focus:border-rose-300 outline-none" />
                <span>-</span>
                <input type="number" placeholder="Đến" value={maxPrice} onChange={(e) => { setMaxPrice(e.target.value); setActivePriceFilter(''); }} className="w-full p-2 rounded bg-gray-50 border border-gray-200 focus:border-rose-300 outline-none" />
              </div>
            </div>

            {/* BANNER SALE */}
            <div onClick={() => navigate('/?category=Kiến trúc')} className="relative rounded-xl overflow-hidden shadow-md group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent z-10"></div>
              <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" alt="Banner Sale" className="w-full h-48 object-cover transform group-hover:scale-110 transition duration-700" />
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-5">
                <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-1 rounded w-max mb-2 uppercase tracking-widest animate-pulse">Hot Deal</span>
                <h3 className="text-white font-heading font-bold text-lg leading-tight mb-1">BST Kiến Trúc</h3>
                <p className="text-gray-300 text-xs mb-3">Giảm đến 30% cho thành viên mới</p>
                <span className="text-white text-xs font-bold uppercase tracking-wider border-b border-rose-500 w-max pb-0.5 hover:text-rose-400 transition">Khám phá ngay ›</span>
              </div>
            </div>

          </div>
        </aside>

        {/* === MAIN CONTENT (CỘT PHẢI) === */}
        <main className="w-full lg:w-3/4">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 bg-white p-5 rounded-xl border border-gray-100 shadow-sm gap-4">
            <div>
              {searchKeyword ? (
                <h1 className="text-xl font-heading font-bold text-gray-950">
                  Kết quả cho từ khóa: <span className="text-rose-500">"{searchKeyword}"</span>
                </h1>
              ) : categoryFilter ? (
                <h1 className="text-xl font-heading font-bold text-gray-950">
                  Danh mục: <span className="text-rose-500">{categoryFilter}</span>
                </h1>
              ) : (
                <h1 className="text-2xl font-heading font-bold text-gray-950">
                  Tuyển Tập <span className="text-rose-500 italic">3D Art</span>
                </h1>
              )}
              <p className="text-sm text-gray-500 mt-1">Tìm thấy {displayedArtworks.length} tác phẩm</p>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <label className="text-sm text-gray-500 whitespace-nowrap">Sắp xếp:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full sm:w-auto bg-gray-50 border border-gray-200 text-sm text-gray-700 rounded-lg px-4 py-2.5 outline-none focus:border-rose-400 cursor-pointer font-medium transition">
                <option value="newest">Mới nhất</option>
                <option value="price_asc">Giá: Thấp đến Cao</option>
                <option value="price_desc">Giá: Cao đến Thấp</option>
              </select>
            </div>
          </div>

          {loading ? (
             <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-rose-500"></div>
             </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedArtworks.map((art) => (
                <div key={art.id} className="group relative bg-white p-4 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 flex flex-col">
                  
                  <Link to={`/product/${art.id}`} className="block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 rounded-xl mb-4">
                      <img 
                        src={art.image_url} alt={art.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                        onError={(e) => e.target.src = "https://via.placeholder.com/400x300?text=Lỗi+Ảnh"} 
                      />
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-rose-600 transition line-clamp-1">
                      {art.title}
                    </h3>
                  </Link>
                  
                  <div className="flex flex-col flex-grow justify-end mt-2">
  <div className="flex justify-between items-center pt-3 border-t border-gray-50 mt-auto">
    
    {/* ĐÃ ĐỒNG NHẤT BIẾN: Ở đây tôi giả sử vòng lặp của bạn đang dùng biến là 'art' */}
    <p className="text-rose-600 font-bold text-lg flex items-baseline gap-1">
      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(art.price)} 
      <span className="text-sm font-normal text-gray-500">/ m²</span>
    </p>

    {/* NÚT CHUYỂN HƯỚNG VÀO TRANG CHI TIẾT */}
    <Link 
      to={`/product/${art.id}`} 
      className="bg-gray-900 hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg font-medium text-xs transition duration-300 shadow-sm"
    >
      Chọn size
    </Link>
    
  </div>
</div>

                </div>
              ))}
            </div>
          )}

          {!loading && displayedArtworks.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <span className="text-4xl block mb-3">🔍</span>
              <p className="text-gray-900 font-medium text-lg">Không tìm thấy tác phẩm nào phù hợp.</p>
              <button onClick={clearAllFilters} className="mt-5 text-rose-600 hover:underline text-sm font-medium">
                Xóa bộ lọc và xem tất cả
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Home;