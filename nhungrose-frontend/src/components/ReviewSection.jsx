import { useState, useEffect } from 'react';
import axios from 'axios';

function ReviewSection({ artworkId }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5); // Mặc định 5 sao
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Kiểm tra xem khách đã đăng nhập chưa
  const user = JSON.parse(localStorage.getItem('user'));
  const isLogged = !!user;

  // Lấy danh sách bình luận khi mở trang
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/artworks/${artworkId}/reviews`);
        setReviews(response.data);
      } catch (error) {
        console.error('Lỗi khi tải bình luận:', error);
      } finally {
        setLoading(false);
      }
    };
    if (artworkId) fetchReviews();
  }, [artworkId]);

  // Hàm gửi bình luận
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      return setMessage({ type: 'error', text: 'Vui lòng nhập nội dung đánh giá!' });
    }

    setSubmitting(true);
    setMessage({ type: '', text: '' });

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`http://localhost:5000/api/artworks/${artworkId}/reviews`, 
        { rating, comment, userName: user.name },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage({ type: 'success', text: response.data.message });
      setComment('');
      setRating(5);
      
      // Chèn ngay bình luận mới vào đầu danh sách cho nóng
      setReviews([response.data.review, ...reviews]);
      
      // Xóa thông báo thành công sau 3 giây
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Có lỗi xảy ra khi gửi đánh giá!' });
    } finally {
      setSubmitting(false);
    }
  };

  // Tính trung bình sao
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, rev) => sum + rev.rating, 0) / reviews.length).toFixed(1)
    : 0;

  if (loading) return <div className="py-10 text-center text-gray-500">Đang tải đánh giá...</div>;

  return (
    <div className="mt-16 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
      <h2 className="text-2xl font-heading font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">
        Đánh Giá Tác Phẩm
      </h2>

      {/* TỔNG QUAN ĐÁNH GIÁ */}
      <div className="flex items-center gap-6 mb-8 bg-gray-50/50 p-6 rounded-xl border border-gray-100">
        <div className="text-center">
          <p className="text-4xl font-extrabold text-rose-600">{averageRating}</p>
          <div className="text-rose-500 text-lg my-1">
            {'★'.repeat(Math.round(averageRating))}{'☆'.repeat(5 - Math.round(averageRating))}
          </div>
          <p className="text-xs text-gray-500">{reviews.length} bài đánh giá</p>
        </div>
      </div>

      {/* KHU VỰC VIẾT ĐÁNH GIÁ */}
      {isLogged ? (
        <form onSubmit={handleSubmit} className="mb-10">
          <h3 className="font-bold text-gray-900 mb-3">Viết đánh giá của bạn</h3>
          
          {message.text && (
            <div className={`mb-4 px-4 py-3 rounded-lg text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              {message.text}
            </div>
          )}

          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Đánh giá sao:</p>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star} type="button"
                  onClick={() => setRating(star)}
                  className={`text-2xl transition ${rating >= star ? 'text-rose-500' : 'text-gray-300 hover:text-rose-300'}`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <textarea
            rows="3"
            placeholder="Chia sẻ cảm nhận của bạn về tác phẩm này..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-rose-500 outline-none transition mb-4 resize-none"
          ></textarea>

          <button type="submit" disabled={submitting} className="bg-gray-900 hover:bg-rose-600 text-white font-bold py-2.5 px-6 rounded-xl transition shadow-md disabled:opacity-70">
            {submitting ? 'Đang gửi...' : 'Gửi Đánh Giá'}
          </button>
        </form>
      ) : (
        <div className="mb-10 p-6 bg-rose-50 rounded-xl text-center border border-rose-100">
          <p className="text-rose-700 font-medium mb-2">Bạn cần đăng nhập để tham gia đánh giá tác phẩm.</p>
        </div>
      )}

      {/* DANH SÁCH BÌNH LUẬN */}
      <div className="space-y-6">
        {reviews.length === 0 ? (
          <p className="text-center text-gray-500 italic py-4">Chưa có đánh giá nào. Hãy là người đầu tiên!</p>
        ) : (
          reviews.map((rev) => (
            <div key={rev.id} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center font-bold text-sm">
                  {rev.userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{rev.userName}</p>
                  <p className="text-xs text-gray-400">{new Date(rev.createdAt).toLocaleDateString('vi-VN')}</p>
                </div>
              </div>
              <div className="text-rose-500 text-sm mb-2">
                {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{rev.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ReviewSection;