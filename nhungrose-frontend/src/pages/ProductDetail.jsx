import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import ReviewSection from '../components/ReviewSection';

function ProductDetail() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [artwork, setArtwork] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // STATE MỚI: Quản lý kích thước bức tường của khách
  const [quantity, setQuantity] = useState(1); // Số lượng (VD: 2 bức tường giống nhau)
  const [width, setWidth] = useState(3.0);  // Chiều ngang mặc định 3 mét
  const [height, setHeight] = useState(2.0); // Chiều cao mặc định 2 mét

  useEffect(() => {
    axios.get(`http://localhost:5000/api/artworks/${id}`)
      .then(res => {
        setArtwork(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi:", err);
        setLoading(false);
      });
  }, [id]);

  // TÍNH TOÁN KÍCH THƯỚC VÀ GIÁ TIỀN
  const area = (width * height).toFixed(2); // Tổng m2 (làm tròn 2 chữ số thập phân)
  const totalItemPrice = artwork ? artwork.price * area : 0; // Giá tiền 1 bức theo m2
  const finalPrice = totalItemPrice * quantity; // Tổng tiền = Giá 1 bức * Số lượng

  const handleAddToCart = () => {
    // Đóng gói sản phẩm với kích thước riêng của khách
    const customItem = {
      ...artwork,
      cartItemId: Date.now(), // ID duy nhất trong giỏ vì cùng 1 tranh có thể khách đặt 2 size khác nhau
      customWidth: width,
      customHeight: height,
      customArea: area,
      priceCalc: totalItemPrice // Truyền giá đã nhân m2 vào giỏ
    };

    for(let i = 0; i < quantity; i++) {
      addToCart(customItem);
    }
    alert(`Đã thêm ${quantity} tranh (Kích thước: ${width}m x ${height}m) vào giỏ hàng!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart'); 
  };

  if (loading) return <div className="min-h-screen flex justify-center items-center"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-rose-500"></div></div>;
  if (!artwork) return <div className="min-h-screen flex justify-center items-center text-xl text-gray-500">Không tìm thấy tác phẩm này!</div>;

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-rose-500 transition">Trang chủ</Link> <span className="mx-2">/</span> 
          <span className="text-gray-900 font-medium">Chi tiết tác phẩm</span>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col lg:flex-row mb-10">
          
          {/* CỘT TRÁI: HÌNH ẢNH */}
          <div className="w-full lg:w-1/2 bg-gray-50 p-8 flex items-center justify-center border-r border-gray-100">
            <img 
              src={artwork.image_url} 
              alt={artwork.title} 
              className="w-full max-h-[600px] object-contain rounded-xl shadow-lg hover:scale-105 transition duration-700"
              onError={(e) => e.target.src = "https://via.placeholder.com/600x600?text=Lỗi+Ảnh"}
            />
          </div>

          {/* CỘT PHẢI: CHI TIẾT & NHẬP KÍCH THƯỚC */}
          <div className="w-full lg:w-1/2 p-10 lg:p-14 flex flex-col justify-center">
            <div className="inline-block bg-rose-50 text-rose-600 text-xs font-bold px-3 py-1 rounded-full w-max mb-4 border border-rose-100 uppercase tracking-wider">
              {artwork.category}
            </div>
            
            <h1 className="text-4xl font-heading font-bold text-gray-950 mb-4 leading-tight">{artwork.title}</h1>
            
            {/* HIỂN THỊ ĐƠN GIÁ THEO M2 */}
            <p className="text-2xl font-bold text-rose-600 mb-6 flex items-baseline gap-2">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(artwork.price)} 
              <span className="text-sm text-gray-500 font-medium">/ m²</span>
            </p>

            <p className="text-gray-600 mb-8 leading-relaxed text-sm">
              {artwork.description || "Tác phẩm 3D độc bản mang đậm phong cách nghệ thuật kỹ thuật số hiện đại..."}
            </p>

            {/* BỘ CÔNG CỤ TÍNH DIỆN TÍCH */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-8">
              <h3 className="font-bold text-gray-900 mb-4">Nhập kích thước bức tường của bạn:</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Chiều ngang (mét)</label>
                  <input 
                    type="number" step="0.1" min="0.5" value={width} onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Chiều cao (mét)</label>
                  <input 
                    type="number" step="0.1" min="0.5" value={height} onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition font-medium"
                  />
                </div>
              </div>
              
              <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100">
                <span className="text-sm font-medium text-gray-600">Tổng diện tích:</span>
                <span className="text-lg font-bold text-gray-900">{area} m²</span>
              </div>
            </div>

            <div className="flex items-center gap-6 mb-8">
              <span className="font-medium text-gray-900">Số lượng bức:</span>
              <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-2 text-gray-600 hover:text-rose-600 transition">-</button>
                <span className="px-4 font-semibold text-gray-900 w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="px-4 py-2 text-gray-600 hover:text-rose-600 transition">+</button>
              </div>
            </div>

            {/* TỔNG TIỀN THANH TOÁN */}
            <div className="mb-8">
              <span className="text-sm text-gray-500 font-medium block mb-1">Tạm tính:</span>
              <span className="text-3xl font-extrabold text-gray-900">
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(finalPrice)}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={handleAddToCart} className="flex-1 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-bold py-4 rounded-xl transition">
                Thêm Vào Giỏ
              </button>
              <button onClick={handleBuyNow} className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-rose-600/30">
                Mua Ngay
              </button>
            </div>
            
          </div>
        </div>

        <ReviewSection artworkId={artwork.id} />

      </div>
    </div>
  );
}

export default ProductDetail;