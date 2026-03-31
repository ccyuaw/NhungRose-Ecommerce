import { useState, useEffect } from 'react';
import axios from 'axios';

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await axios.get('http://localhost:5000/api/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data);
      } catch (error) {
        console.error("Lỗi khi tải danh sách đơn:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setOrders(orders.map(order => order.id === orderId ? { ...order, status: newStatus } : order));
      alert(`Đã cập nhật đơn #${orderId} thành "${newStatus}"!`);
    } catch (error) {
      alert('Có lỗi xảy ra khi cập nhật trạng thái!');
    }
  };

  const parseItems = (items) => {
    let parsed = items;
    if (typeof items === 'string') {
      try { parsed = JSON.parse(items); } catch (e) { parsed = []; }
    }
    return Array.isArray(parsed) ? parsed : [];
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-rose-500"></div></div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-gray-900">Quản Lý Đơn Hàng</h1>
        <p className="text-sm text-gray-500 mt-1">Hệ thống đang có {orders.length} đơn hàng cần xử lý.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="font-bold text-gray-900">Danh Sách Đơn Hàng</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-white text-gray-500 text-xs uppercase tracking-wider font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Mã Đơn / Ngày</th>
                <th className="px-6 py-4">Khách Hàng</th>
                <th className="px-6 py-4">Chi Tiết Sản Phẩm</th>
                <th className="px-6 py-4">Tổng Tiền</th>
                <th className="px-6 py-4 text-center">Trạng Thái</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-gray-50">
              {orders.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-10 text-gray-500">Chưa có đơn hàng nào.</td></tr>
              ) : (
                orders.map((order) => {
                  const items = parseItems(order.items);
                  return (
                    <tr key={order.id} className="hover:bg-gray-50/50 transition">
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">#NR-{order.id.toString().padStart(4, '0')}</p>
                        <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</p>
                      </td>
                      
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">{order.fullName}</p>
                        <p className="text-xs text-gray-500">{order.phone}</p>
                        <p className="text-xs text-gray-400 w-40 truncate" title={order.address}>{order.address}</p>
                      </td>
                      
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-700">
                          {items.map((item, idx) => (
                            <p key={idx} className="w-48 truncate" title={item.title}>• {item.title} (x{item.quantity})</p>
                          ))}
                        </div>
                      </td>
                      
                      <td className="px-6 py-4 font-semibold text-rose-600">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}
                        <p className="text-xs font-normal text-gray-400 uppercase">{order.paymentMethod}</p>
                      </td>
                      
                      <td className="px-6 py-4 text-center">
                        <select 
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className={`text-sm font-semibold rounded-lg px-3 py-2 outline-none border cursor-pointer transition
                            ${order.status === 'Chờ xử lý' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : ''}
                            ${order.status === 'Đang giao' ? 'bg-blue-50 text-blue-700 border-blue-200' : ''}
                            ${order.status === 'Hoàn thành' ? 'bg-green-50 text-green-700 border-green-200' : ''}
                            ${order.status === 'Đã hủy' ? 'bg-red-50 text-red-700 border-red-200' : ''}
                          `}
                        >
                          <option value="Chờ xử lý">Chờ xử lý</option>
                          <option value="Đang giao">Đang giao</option>
                          <option value="Hoàn thành">Hoàn thành</option>
                          <option value="Đã hủy">Đã hủy</option>
                        </select>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminOrders;