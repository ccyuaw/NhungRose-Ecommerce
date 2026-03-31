import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function AdminArtworks() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/artworks')
      .then(res => { setArtworks(res.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  const handleDeleteClick = async (id, title) => {
    if (!window.confirm(`⚠️ Xóa tác phẩm "${title}"?`)) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/artworks/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setArtworks(artworks.filter(art => art.id !== id));
    } catch (error) {
      alert('Có lỗi xảy ra khi xóa!');
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-rose-500"></div></div>;

  return (
    <div>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Quản Lý Tranh 3D</h1>
          <p className="text-sm text-gray-500 mt-1">Thêm, sửa, xóa các tác phẩm trong kho nghệ thuật.</p>
        </div>
        <Link to="/admin/add-artwork" className="bg-gray-900 hover:bg-gray-800 text-white font-medium py-2.5 px-6 rounded-xl transition shadow-lg shadow-gray-900/20">
          + Thêm Tranh Mới
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Tác Phẩm</th>
                <th className="px-6 py-4">Danh Mục</th>
                <th className="px-6 py-4">Giá Bán</th>
                <th className="px-6 py-4 text-right">Hành Động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {artworks.map((art) => (
                <tr key={art.id} className="hover:bg-gray-50/50 transition">
                  <td className="px-6 py-4 flex items-center gap-4">
                    <img src={art.image_url} alt="Tranh" className="w-12 h-12 rounded-lg object-cover border border-gray-100" />
                    <p className="font-bold text-gray-900">{art.title}</p>
                  </td>
                  <td className="px-6 py-4"><span className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-md font-medium border border-gray-200">{art.category || 'Khác'}</span></td>
                  <td className="px-6 py-4 font-semibold text-rose-600">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(art.price)}</td>
                  <td className="px-6 py-4 text-right text-sm font-medium">
                    <Link to={`/admin/edit-artwork/${art.id}`} className="text-indigo-600 hover:underline mr-4">Sửa</Link>
                    <button onClick={() => handleDeleteClick(art.id, art.title)} className="text-red-500 hover:underline">Xóa</button>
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

export default AdminArtworks;