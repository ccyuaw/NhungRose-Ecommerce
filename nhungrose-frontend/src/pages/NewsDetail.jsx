import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function NewsDetail() {
    const { slug } = useParams();
    const [article, setArticle] = useState(null);
    const [recentArticles, setRecentArticles] = useState([]); // Chứa bài viết ở Sidebar
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNewsData = async () => {
            try {
                // 1. Lấy bài viết hiện tại
                const detailRes = await axios.get(`http://localhost:5000/api/articles/${slug}`);
                setArticle(detailRes.data);

                // 2. Lấy danh sách bài viết mới nhất cho Sidebar (giả sử lấy tất cả rồi cắt 5 bài đầu)
                const listRes = await axios.get('http://localhost:5000/api/articles');
                // Lọc bỏ bài hiện tại đang đọc ra khỏi danh sách gợi ý
                const filtered = listRes.data.filter(item => item.slug !== slug).slice(0, 5);
                setRecentArticles(filtered);
                
                setLoading(false);
            } catch (err) {
                console.error("Lỗi lấy dữ liệu:", err);
                setLoading(false);
            }
        };

        fetchNewsData();
        // Cuộn lên đầu trang khi chuyển bài
        window.scrollTo(0, 0); 
    }, [slug]);

    if (loading) return <div className="min-h-screen flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-rose-500"></div></div>;

    if (!article) return <div className="min-h-screen flex flex-col items-center justify-center"><h1 className="text-3xl font-bold mb-4">Bài viết không tồn tại</h1><Link to="/news" className="text-rose-600 hover:underline">← Quay lại danh sách</Link></div>;

    return (
        <div className="bg-white min-h-screen pt-8 pb-24">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                
                {/* BREADCRUMB (Thanh điều hướng) */}
                <div className="text-sm text-gray-500 mb-8 flex items-center gap-2">
                    <Link to="/" className="hover:text-rose-600 transition">Trang chủ</Link>
                    <span>»</span>
                    <Link to="/news" className="hover:text-rose-600 transition">Tin tức</Link>
                    <span>»</span>
                    <span className="text-gray-900 font-medium truncate max-w-xs md:max-w-md">{article.title}</span>
                </div>

                {/* LAYOUT 2 CỘT */}
                <div className="flex flex-col lg:flex-row gap-10">
                    
                    {/* CỘT TRÁI: NỘI DUNG CHÍNH (Chiếm 70%) */}
                    <div className="lg:w-2/3">
                        <header className="mb-8">
                            <h1 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 leading-tight mb-4">
                                {article.title}
                            </h1>
                            <div className="flex items-center gap-4 text-sm text-gray-500 pb-6 border-b border-gray-100">
                                <span className="flex items-center gap-1">
                                    📅 {new Date(article.createdAt).toLocaleDateString('vi-VN')}
                                </span>
                                <span className="flex items-center gap-1">
                                    ✍️ Đăng bởi: <strong className="text-gray-700">{article.author || 'Admin'}</strong>
                                </span>
                            </div>
                        </header>

                        {/* MÔ TẢ NGẮN KHUNG XÁM (Giống Tường Xinh hay làm) */}
                        {article.summary && (
                            <div className="bg-gray-50 p-5 rounded-xl border-l-4 border-rose-500 text-gray-700 font-medium italic mb-8">
                                {article.summary}
                            </div>
                        )}

                        {/* NỘI DUNG TỪ JODIT EDITOR */}
                        {/* Lưu ý: Thêm class CSS tự custom để format hình ảnh, H2, H3 trong bài */}
                        <div 
                            className="article-content text-gray-800 leading-relaxed space-y-4"
                            dangerouslySetInnerHTML={{ __html: article.content }} 
                        />

                        {/* TAGS & CHIA SẺ */}
                        <div className="mt-12 pt-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                            <div className="flex gap-2">
                                <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-md">Tranh 3D</span>
                                <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-md">Phong thủy</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-sm font-bold text-gray-900">Chia sẻ:</span>
                                <button className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs hover:bg-blue-700">FB</button>
                                <button className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center text-xs hover:bg-rose-700">PT</button>
                            </div>
                        </div>
                    </div>

                    {/* CỘT PHẢI: SIDEBAR (Chiếm 30%) */}
                    <aside className="lg:w-1/3 space-y-8">
                        
                        {/* Khối Tìm kiếm */}
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-4 border-l-4 border-rose-500 pl-3">TÌM KIẾM TIN TỨC</h3>
                            <div className="relative">
                                <input type="text" placeholder="Nhập từ khóa..." className="w-full p-3 pr-10 rounded-xl border border-gray-200 outline-none focus:border-rose-500 text-sm" />
                                <button className="absolute right-3 top-3 text-gray-400 hover:text-rose-500">🔍</button>
                            </div>
                        </div>

                        {/* Khối Bài viết mới nhất */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-gray-900 mb-5 border-l-4 border-rose-500 pl-3">BÀI VIẾT MỚI NHẤT</h3>
                            <div className="space-y-4">
                                {recentArticles.length === 0 ? (
                                    <p className="text-sm text-gray-500">Chưa có bài viết nào khác.</p>
                                ) : (
                                    recentArticles.map(recent => (
                                        <Link to={`/news/${recent.slug}`} key={recent.id} className="flex gap-3 group">
                                            {recent.thumbnail ? (
                                                <img src={recent.thumbnail} className="w-20 h-20 object-cover rounded-lg flex-shrink-0 border border-gray-100 group-hover:opacity-80 transition" alt="" />
                                            ) : (
                                                <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center text-xl">📰</div>
                                            )}
                                            <div>
                                                <h4 className="text-sm font-bold text-gray-800 group-hover:text-rose-600 transition line-clamp-2 leading-tight">
                                                    {recent.title}
                                                </h4>
                                                <p className="text-[11px] text-gray-500 mt-1">
                                                    {new Date(recent.createdAt).toLocaleDateString('vi-VN')}
                                                </p>
                                            </div>
                                        </Link>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Khối Danh mục nổi bật */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-gray-900 mb-4 border-l-4 border-rose-500 pl-3">DANH MỤC TRANH</h3>
                            <ul className="space-y-2 text-sm text-gray-700">
                                <li><Link to="/?category=Phong cảnh" className="block py-2 border-b border-gray-50 hover:text-rose-600 transition">▸ Tranh Phong Cảnh</Link></li>
                                <li><Link to="/?category=Trừu tượng" className="block py-2 border-b border-gray-50 hover:text-rose-600 transition">▸ Tranh Trừu Tượng</Link></li>
                                <li><Link to="/?category=Nhân vật" className="block py-2 border-b border-gray-50 hover:text-rose-600 transition">▸ Tranh Nhân Vật</Link></li>
                                <li><Link to="/?category=Kiến trúc" className="block py-2 hover:text-rose-600 transition">▸ Tranh Kiến Trúc</Link></li>
                            </ul>
                        </div>

                    </aside>
                </div>
            </div>
        </div>
    );
}

export default NewsDetail;