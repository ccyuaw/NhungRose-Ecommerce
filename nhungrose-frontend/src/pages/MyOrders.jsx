import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyOrders = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await axios.get('http://localhost:5000/api/orders/my-orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data);
      } catch (error) {
        console.error("Lỗi tải đơn hàng:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Chờ xử lý': return <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full border border-yellow-200">⏳ Chờ xử lý</span>;
      case 'Đang giao': return <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full border border-blue-200">🚚 Đang giao</span>;
      case 'Hoàn thành': return <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full border border-green-200">✅ Hoàn thành</span>;
      default: return <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full border border-gray-200">{status}</span>;
    }
  };

  // Hàm "Chống đạn": Đảm bảo items luôn là mảng
  const parseItems = (items) => {
    if (typeof items === 'string') {
      try { return JSON.parse(items); } catch (e) { return []; }
    }
    return items || [];
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen pt-10 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-3xl font-heading font-bold text-gray-900 mb-8">Lịch Sử Đơn Hàng</h1>
        
        {loading ? (
          <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-rose-500"></div></div>
        ) : orders.length === 0 ? (
          <div className="bg-white p-12 rounded-[24px] text-center shadow-sm border border-gray-100">
            <span className="text-5xl block mb-4 opacity-50">🛒</span>
            <p className="text-gray-500 mb-4 text-lg">Bạn chưa có đơn hàng nào.</p>
            <Link to="/" className="inline-block px-6 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-rose-600 transition shadow-lg">Bắt đầu mua sắm</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const orderItems = parseItems(order.items); // Mảng sản phẩm an toàn
              
              return (
                <div key={order.id} className="bg-white p-6 md:p-8 rounded-[24px] shadow-sm border border-gray-100 hover:shadow-md transition">
                  {/* HEADER ĐƠN HÀNG */}
                  <div className="flex justify-between items-center border-b border-gray-100 pb-5 mb-5">
                    <div>
                      <span className="text-sm text-gray-500 mr-2">Mã đơn:</span>
                      <span className="font-bold text-gray-900 text-lg">#NR-{order.id.toString().padStart(4, '0')}</span>
                    </div>
                    <div>{getStatusBadge(order.status)}</div>
                  </div>

                  {/* DANH SÁCH SẢN PHẨM TRONG ĐƠN */}
                  <div className="space-y-5 mb-6">
                    {orderItems.map((item, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-4 border-b border-gray-50 pb-5 last:border-0 last:pb-0">
                        
                        <div className="flex items-center gap-4 flex-1">
                          <img src={item.image_url} alt={item.title} className="w-20 h-20 rounded-xl object-cover border border-gray-100 shadow-sm" />
                          <div>
                            <h3 className="font-bold text-gray-900">{item.title}</h3>
                            <p className="text-sm text-gray-500">{item.size || 'Kích thước tiêu chuẩn'}</p>
                            <p className="text-rose-600 font-bold mt-1">
                              {new Intl.NumberFormat('vi-VN').format(item.price)}đ <span className="text-gray-400 font-medium text-xs ml-1">x {item.quantity}</span>
                            </p>
                          </div>
                        </div>

                        {/* HIỂN THỊ NÚT KHI ĐƠN ĐÃ HOÀN THÀNH */}
                        {order.status === 'Hoàn thành' && (
                          <div className="flex sm:flex-col gap-2 w-full sm:w-auto mt-3 sm:mt-0">
                            <Link 
                              to={`/product/${item.id}`}
                              className="flex-1 sm:flex-none px-4 py-2 bg-rose-50 text-rose-600 font-bold text-xs rounded-lg hover:bg-rose-600 hover:text-white transition text-center border border-rose-100"
                            >
                              ⭐ Đánh giá
                            </Link>
                            
                            <button 
                              onClick={() => alert('Vui lòng liên hệ Hotline: 0987.925.674 để khiếu nại về sản phẩm này.')}
                              className="flex-1 sm:flex-none px-4 py-2 bg-gray-50 text-gray-600 font-bold text-xs rounded-lg hover:bg-gray-200 transition text-center border border-gray-200"
                            >
                              🎧 Phản hồi
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* FOOTER ĐƠN HÀNG */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-5 border-t border-gray-100 gap-4 sm:gap-0">
                    <span className="text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                      Thanh toán: <strong className="uppercase text-gray-700">{order.paymentMethod}</strong>
                    </span>
                    <div className="text-right w-full sm:w-auto">
                      <span className="text-sm text-gray-500 mr-3">Tổng tiền:</span>
                      <span className="text-2xl font-black text-rose-600">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;