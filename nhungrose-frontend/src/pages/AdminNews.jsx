import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import JoditEditor from 'jodit-react';

function AdminNews() {
    const [articles, setArticles] = useState([]);
    const [showForm, setShowForm] = useState(false);
    
    // STATE ĐỂ NHẬN BIẾT ĐANG SỬA HAY TẠO MỚI
    const [editingId, setEditingId] = useState(null); 
    
    const [newArticle, setNewArticle] = useState({ title: '', summary: '', content: '', thumbnail: '', slug: '' });
    
    const editor = useRef(null);

    const editorConfig = {
        readonly: false,
        placeholder: 'Bắt đầu viết nội dung tuyệt vời của bạn...',
        height: 400,
        enableDragAndDropFileToEditor: true,
        uploader: { insertImageAsBase64URI: true }
    };

    useEffect(() => {
        fetchArticles();
    }, []);

    const fetchArticles = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/articles');
            setArticles(res.data);
        } catch (error) {
            console.error("Lỗi lấy danh sách bài viết", error);
        }
    };

    // Hàm Reset Form cho sạch sẽ
    const resetForm = () => {
        setShowForm(false);
        setEditingId(null);
        setNewArticle({ title: '', summary: '', content: '', thumbnail: '', slug: '' });
    };

    // HÀM XỬ LÝ KHI BẤM NÚT "LƯU" (Gộp cả Thêm mới và Cập nhật)
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newArticle.content) {
            alert("Vui lòng nhập nội dung bài viết!");
            return;
        }

        try {
            if (editingId) {
                // Nếu đang có editingId -> Gọi API Cập nhật (PUT)
                await axios.put(`http://localhost:5000/api/articles/${editingId}`, newArticle);
                alert("✅ Cập nhật bài viết thành công!");
            } else {
                // Nếu không có editingId -> Gọi API Tạo mới (POST)
                await axios.post('http://localhost:5000/api/articles', newArticle);
                alert("✅ Đăng bài mới thành công!");
            }
            
            resetForm();
            fetchArticles();
        } catch (error) {
            alert(editingId ? "Lỗi khi cập nhật bài viết" : "Lỗi khi đăng bài");
        }
    };

    // HÀM KHI BẤM NÚT "SỬA" Ở BẢNG
    const handleEditClick = (article) => {
        // Đổ dữ liệu của bài viết vào Form
        setNewArticle({
            title: article.title,
            summary: article.summary,
            content: article.content,
            thumbnail: article.thumbnail,
            slug: article.slug
        });
        setEditingId(article.id); // Đánh dấu là đang sửa
        setShowForm(true); // Mở form lên
        window.scrollTo(0, 0); // Cuộn màn hình lên trên cùng chỗ cái Form
    };

    const deleteArticle = async (id) => {
        if(window.confirm("⚠️ Bạn có chắc muốn xóa bài này?")) {
            try {
                await axios.delete(`http://localhost:5000/api/articles/${id}`);
                fetchArticles();
            } catch (error) {
                alert("Lỗi xóa bài viết");
            }
        }
    };

    return (
        <div className="p-8 lg:p-10">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-gray-900">Quản Lý Tin Tức</h1>
                    <p className="text-sm text-gray-500 mt-1">Xuất bản và chỉnh sửa bài viết để tối ưu SEO.</p>
                </div>
                <button 
                    onClick={() => showForm ? resetForm() : setShowForm(true)}
                    className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-rose-600 transition shadow-lg"
                >
                    {showForm ? 'Đóng lại' : '+ Viết bài mới'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-10 space-y-5">
                    <h2 className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-4 mb-6">
                        {editingId ? '✏️ Chỉnh Sửa Bài Viết' : '✨ Tạo Bài Viết Mới'}
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tiêu đề bài viết</label>
                            <input 
                                type="text" placeholder="VD: Bí quyết chọn tranh 3D..." 
                                className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-rose-500 transition"
                                value={newArticle.title} onChange={e => setNewArticle({...newArticle, title: e.target.value})} required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Đường dẫn (Slug)</label>
                            <input 
                                type="text" placeholder="VD: bi-quyet-chon-tranh" 
                                className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-rose-500 transition text-sm"
                                value={newArticle.slug} onChange={e => setNewArticle({...newArticle, slug: e.target.value})} required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Link Ảnh Bìa (Thumbnail)</label>
                        <input 
                            type="text" placeholder="Nhập đường dẫn ảnh bìa..." 
                            className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-rose-500 transition"
                            value={newArticle.thumbnail} onChange={e => setNewArticle({...newArticle, thumbnail: e.target.value})}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Mô tả ngắn (Summary)</label>
                        <textarea 
                            placeholder="Đoạn văn tóm tắt hiển thị ngoài danh sách..." 
                            className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-rose-500 transition h-24 resize-none"
                            value={newArticle.summary} onChange={e => setNewArticle({...newArticle, summary: e.target.value})}
                        />
                    </div>
                    
                    <div className="pt-2">
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Nội dung chi tiết</label>
                        <div className="rounded-xl overflow-hidden border border-gray-200">
                            <JoditEditor
                                ref={editor}
                                value={newArticle.content}
                                config={editorConfig}
                                onBlur={newContent => setNewArticle({...newArticle, content: newContent})}
                            />
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                        {editingId && (
                            <button type="button" onClick={resetForm} className="w-1/3 bg-gray-100 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-200 transition">
                                HỦY BỎ
                            </button>
                        )}
                        <button type="submit" className={`flex-1 text-white py-4 rounded-xl font-bold text-lg transition shadow-lg ${editingId ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/30' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/30'}`}>
                            {editingId ? 'CẬP NHẬT BÀI VIẾT' : 'XUẤT BẢN BÀI VIẾT'}
                        </button>
                    </div>
                </form>
            )}

            {/* BẢNG DANH SÁCH BÀI VIẾT */}
            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50 text-gray-400 text-[11px] uppercase tracking-widest font-bold">
                        <tr>
                            <th className="px-6 py-5">Bài viết</th>
                            <th className="px-6 py-5">Đường dẫn</th>
                            <th className="px-6 py-5">Ngày đăng</th>
                            <th className="px-6 py-5 text-right">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {articles.length === 0 ? (
                            <tr><td colSpan="4" className="text-center py-10 text-gray-500">Chưa có bài viết nào.</td></tr>
                        ) : (
                            articles.map(art => (
                                <tr key={art.id} className="hover:bg-gray-50/50 transition">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            {art.thumbnail ? (
                                                <img src={art.thumbnail} className="w-14 h-14 rounded-xl object-cover shadow-sm" alt="" />
                                            ) : (
                                                <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center text-xl">📝</div>
                                            )}
                                            <div>
                                                <p className="font-bold text-gray-900">{art.title}</p>
                                                <p className="text-[11px] text-gray-500 mt-0.5 truncate max-w-[250px]">{art.summary}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-md">/{art.slug}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-600">
                                        {new Date(art.createdAt).toLocaleDateString('vi-VN')}
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-3">
                                        {/* NÚT SỬA MỚI THÊM VÀO ĐÂY */}
                                        <button 
                                            onClick={() => handleEditClick(art)} 
                                            className="text-sm font-bold text-indigo-500 hover:text-indigo-700 transition"
                                        >
                                            Sửa
                                        </button>
                                        <button 
                                            onClick={() => deleteArticle(art.id)} 
                                            className="text-sm font-bold text-red-400 hover:text-red-600 transition"
                                        >
                                            Xóa
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AdminNews;