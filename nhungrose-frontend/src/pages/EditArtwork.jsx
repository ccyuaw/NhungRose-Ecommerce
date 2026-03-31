import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EditArtwork() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Khác'); // THÊM STATE DANH MỤC
  const [image, setImage] = useState(null);
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Lấy dữ liệu cũ của bức tranh để điền vào form
  useEffect(() => {
    axios.get(`http://localhost:5000/api/artworks/${id}`)
      .then(res => {
        const art = res.data;
        setTitle(art.title);
        setDescription(art.description);
        setPrice(art.price);
        setCategory(art.category || 'Khác'); // NẠP DANH MỤC CŨ VÀO FORM
        setCurrentImageUrl(art.image_url);
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi tải tranh:", err);
        alert('Không tìm thấy tác phẩm!');
        navigate('/admin/artworks');
      });
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const token = localStorage.getItem('token');
    
    // Gói ghém dữ liệu lên "xe tải" FormData
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category', category); // CHỞ THÊM DANH MỤC ĐI CẬP NHẬT
    
    // Chỉ gửi file ảnh nếu Admin có chọn ảnh mới
    if (image) {
      formData.append('image', image);
    }

    try {
      await axios.put(`http://localhost:5000/api/artworks/${id}`, formData, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}` 
        }
      });
      alert('✅ Cập nhật tác phẩm thành công!');
      navigate('/admin/artworks');
    } catch (error) {
      alert('❌ Lỗi khi cập nhật tác phẩm!');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="min-h-screen flex justify-center pt-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-rose-500"></div></div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-gray-900">Sửa Tác Phẩm</h1>
        <p className="text-sm text-gray-500 mt-1">Cập nhật thông tin chi tiết cho tác phẩm #{id}</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Cột 1: Nhập liệu cơ bản */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Tên tác phẩm *</label>
                <input 
                  type="text" required value={title} onChange={(e) => setTitle(e.target.value)} 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none transition" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Mô tả</label>
                <textarea 
                  rows="4" value={description} onChange={(e) => setDescription(e.target.value)} 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none transition resize-none" 
                ></textarea>
              </div>

              {/* Ô CHỌN DANH MỤC MỚI ĐƯỢC THÊM VÀO ĐÂY */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Danh mục *</label>
                <select 
                  value={category} onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none transition cursor-pointer font-medium text-gray-700"
                >
                  <option value="Phong cảnh">🌄 Phong cảnh</option>
                  <option value="Trừu tượng">🌀 Trừu tượng</option>
                  <option value="Nhân vật">👤 Nhân vật & Sinh vật</option>
                  <option value="Kiến trúc">🏛️ Kiến trúc & Đô thị</option>
                  <option value="Khác">📦 Khác</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Giá bán (VNĐ/m2) *</label>
                <input 
                  type="number" required value={price} onChange={(e) => setPrice(e.target.value)} 
                  className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none transition" 
                />
              </div>
            </div>

            {/* Cột 2: Hình ảnh */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Hình ảnh tác phẩm</label>
              
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Ảnh hiện tại:</p>
                <img src={currentImageUrl} alt="Current Artwork" className="w-full h-48 object-contain bg-gray-50 rounded-lg border border-gray-200" />
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition cursor-pointer relative">
                <input 
                  type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                />
                <div className="text-gray-500">
                  <span className="text-3xl block mb-2">🖼️</span>
                  <span className="font-medium text-gray-900 block mb-1">
                    {image ? image.name : 'Tải lên ảnh mới để thay thế'}
                  </span>
                  <span className="text-xs">PNG, JPG, WEBP (Tối đa 5MB)</span>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end gap-4">
            <button type="button" onClick={() => navigate('/admin/artworks')} className="px-6 py-2.5 rounded-xl font-medium text-gray-600 hover:bg-gray-100 transition">
              Hủy bỏ
            </button>
            <button type="submit" disabled={saving} className="bg-gray-900 hover:bg-rose-600 text-white font-bold py-2.5 px-8 rounded-xl transition shadow-md disabled:opacity-70">
              {saving ? 'Đang lưu...' : 'Lưu Thay Đổi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditArtwork;