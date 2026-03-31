import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function News() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://localhost:5000/api/articles')
             .then(res => { setArticles(res.data); setLoading(false); })
             .catch(err => console.log(err));
    }, []);

    if (loading) return <div className="min-h-screen flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-rose-500"></div></div>;

    return (
        <div className="bg-[#f8fafc] min-h-screen pt-16 pb-24">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Tin Tức & Nghệ Thuật</h1>
                    <p className="text-gray-500 text-lg">Cập nhật những xu hướng tranh 3D và không gian sống mới nhất.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articles.map(art => (
                        <div key={art.id} className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition duration-300">
                            {art.thumbnail ? (
                                <img src={art.thumbnail} className="w-full h-56 object-cover" alt={art.title} />
                            ) : (
                                <div className="w-full h-56 bg-gray-100 flex items-center justify-center text-4xl">📰</div>
                            )}
                            <div className="p-6">
                                <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest mb-2">
                                    {new Date(art.createdAt).toLocaleDateString('vi-VN')}
                                </p>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{art.title}</h3>
                                <p className="text-sm text-gray-500 mb-6 line-clamp-3">{art.summary}</p>
                                <Link to={`/news/${art.slug}`} className="inline-block mt-4 text-sm font-bold text-gray-900 hover:text-rose-600 transition">
    Đọc tiếp →
</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default News;