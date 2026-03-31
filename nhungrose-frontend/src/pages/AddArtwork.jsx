import { useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function AddArtwork() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Phong cảnh');
  
  // State mới để chứa File thật và Link xem trước ảnh
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  // Xử lý khi người dùng chọn ảnh bằng nút bấm
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file)); // Tạo link ảo để xem trước ảnh
    }
  };

  // Xử lý khi Kéo (Drag) ảnh vào vùng
  const handleDragOver = (e) => {
    e.preventDefault(); 
  };

  // Xử lý khi Thả (Drop) ảnh vào vùng
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    } else {
      alert('Vui lòng chỉ thả file hình ảnh!');
    }
  };

  // Hàm Gửi dữ liệu lên Backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    const token = localStorage.getItem('token');
    if (!token) {
      setMessage('Lỗi: Phiên đăng nhập đã hết hạn!');
      setLoading(false);
      return;
    }

    // TẠO "XE TẢI" FORMDATA ĐỂ CHỞ FILE & TEXT
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category', category);
    
    // Nếu có ảnh, phải đính kèm với tên 'image' (Khớp với upload.single('image') bên Node.js)
    if (imageFile) {
      formData.append('image', imageFile); 
    } else {
      setMessage('Vui lòng tải lên một bức ảnh tác phẩm!');
      setLoading(false);
      return;
    }

    try {
      await axios.post(
        'http://localhost:5000/api/artworks',
        formData, // Gửi FormData thay vì JSON
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data' // Khai báo định dạng chở file
          }
        }
      );

      alert('🎉 Đã thêm tác phẩm lên kệ thành công!');
      navigate('/admin'); // Thêm xong quay về trang quản lý
      
    } catch (error) {
      setMessage(error.response?.data?.message || 'Có lỗi xảy ra khi lưu tranh!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-6">
          <div>
            <h2 className="text-2xl font-heading font-bold text-gray-900">Thêm Tác Phẩm Mới</h2>
            <p className="text-sm text-gray-500 mt-1">Đưa tác phẩm nghệ thuật 3D của bạn lên không gian số.</p>
          </div>
          <Link to="/admin" className="text-gray-500 hover:text-rose-600 transition text-sm font-medium">
            ← Quay lại Admin
          </Link>
        </div>

        {message && <div className="mb-6 text-center text-red-500 bg-red-50 py-3 rounded-lg border border-red-100 text-sm font-medium">{message}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Cột 1: Kéo thả Ảnh */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Hình ảnh Tác phẩm *</label>
              
              <div 
                className={`relative border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center h-64 transition-all ${imagePreview ? 'border-rose-300 bg-rose-50/30' : 'border-gray-300 hover:border-rose-400 hover:bg-gray-50 cursor-pointer'}`}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => !imagePreview && fileInputRef.current.click()} // Click vào vùng trống để mở hộp thoại
              >
                {/* Input file bị ẩn đi */}
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleImageChange} 
                />

                {imagePreview ? (
                  /* Hiển thị ảnh nếu đã có */
                  <div className="relative w-full h-full group">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-contain rounded-lg shadow-sm" />
                    {/* Nút xóa ảnh */}
                    <button 
                      type="button" 
                      onClick={(e) => { e.stopPropagation(); setImageFile(null); setImagePreview(''); }}
                      className="absolute -top-3 -right-3 bg-white text-red-500 border border-gray-200 rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:bg-red-50 transition opacity-0 group-hover:opacity-100"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  /* Giao diện mời Kéo Thả */
                  <div className="text-center">
                    <div className="mx-auto h-12 w-12 text-gray-400 mb-3 flex items-center justify-center bg-gray-100 rounded-full">
                      <span className="text-2xl">📸</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1"><span className="text-rose-600 font-semibold">Tải lên</span> hoặc kéo thả ảnh vào đây</p>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF (Tối đa 5MB)</p>
                  </div>
                )}
              </div>
            </div>

            {/* Cột 2: Thông tin text */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Tên tác phẩm *</label>
                <input 
                  type="text" required value={title} onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-200 outline-none transition"
                  placeholder="Ví dụ: Bình Minh Trên Sao Hỏa"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Giá bán (VNĐ/m2) *</label>
                <input 
                  type="number" required min="0" value={price} onChange={(e) => setPrice(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-200 outline-none transition"
                  placeholder="Ví dụ: 3500000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Danh mục *</label>
                <select 
                  value={category} onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none transition cursor-pointer"
                >
                  <option value="Phong cảnh">🌄 Phong cảnh</option>
                  <option value="Trừu tượng">🌀 Trừu tượng</option>
                  <option value="Nhân vật">👤 Nhân vật & Sinh vật</option>
                  <option value="Kiến trúc">🏛️ Kiến trúc & Đô thị</option>
                  <option value="Khác">📦 Khác</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Mô tả nghệ thuật</label>
                <textarea 
                  rows="3" value={description} onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-200 outline-none transition resize-none"
                  placeholder="Kể câu chuyện về không gian 3D của bạn..."
                ></textarea>
              </div>
            </div>

          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end">
            <button 
              type="submit" disabled={loading}
              className="bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-8 rounded-xl transition shadow-lg shadow-gray-900/20 disabled:opacity-70"
            >
              {loading ? 'Đang tải lên...' : 'Xuất Bản Tác Phẩm'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

export default AddArtwork;