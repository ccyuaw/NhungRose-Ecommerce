import { useState, useEffect } from 'react';
import axios from 'axios';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

function AdminOverview() {
  const [stats, setStats] = useState({ artworks: 0, orders: 0, revenue: 0 });
  const [chartData, setChartData] = useState([]); // State chứa dữ liệu biểu đồ
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const [artRes, ordRes] = await Promise.all([
          axios.get('http://localhost:5000/api/artworks'),
          axios.get('http://localhost:5000/api/orders', { headers: { Authorization: `Bearer ${token}` } })
        ]);
        
        // 1. Lọc ra các đơn đã hoàn thành
        const completedOrders = ordRes.data.filter(o => o.status === 'Hoàn thành');
        
        // 2. Tính tổng doanh thu
        const revenue = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);
        
        setStats({ artworks: artRes.data.length, orders: ordRes.data.length, revenue });

        // === 3. XỬ LÝ DỮ LIỆU CHO BIỂU ĐỒ ===
        // Gom nhóm doanh thu theo ngày (Ví dụ: "24/03": 5000000)
        const revenueByDate = {};
        
        // Sắp xếp đơn hàng từ cũ đến mới để biểu đồ đi từ trái sang phải
        const sortedOrders = [...completedOrders].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

        sortedOrders.forEach(order => {
          // Lấy ra ngày/tháng (VD: 24/03)
          const date = new Date(order.createdAt).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
          if (!revenueByDate[date]) {
            revenueByDate[date] = 0;
          }
          revenueByDate[date] += order.totalAmount;
        });

        // Chuyển đổi Object thành Mảng để nạp vào Recharts
        const processedChartData = Object.keys(revenueByDate).map(date => ({
          date: date,
          revenue: revenueByDate[date]
        }));

        setChartData(processedChartData);

      } catch (error) {
        console.error("Lỗi tải dữ liệu Tổng quan:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Format tiền tệ cho Tooltip biểu đồ
  const formatCurrency = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  // Format Y-Axis (Trục dọc) cho gọn: Ví dụ 5,000,000đ -> 5M
  const formatYAxis = (value) => `${value / 1000000}M`;

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-rose-500"></div></div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-gray-900">Tổng Quan Hệ Thống</h1>
        <p className="text-sm text-gray-500 mt-1">Báo cáo doanh thu và hoạt động kinh doanh theo thời gian thực.</p>
      </div>

      {/* 3 THẺ THỐNG KÊ (WIDGET CARDS) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center text-2xl">💰</div>
          <div>
            <p className="text-sm text-gray-500 font-medium mb-1">Doanh Thu (Hoàn thành)</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.revenue)}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">📦</div>
          <div>
            <p className="text-sm text-gray-500 font-medium mb-1">Tổng Đơn Hàng</p>
            <p className="text-2xl font-bold text-gray-900">{stats.orders} <span className="text-sm font-normal text-gray-400">đơn</span></p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center text-2xl">🎨</div>
          <div>
            <p className="text-sm text-gray-500 font-medium mb-1">Tác Phẩm Trên Kệ</p>
            <p className="text-2xl font-bold text-gray-900">{stats.artworks} <span className="text-sm font-normal text-gray-400">bức</span></p>
          </div>
        </div>
      </div>

      {/* BIỂU ĐỒ DOANH THU (CHART) */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900">Biểu Đồ Doanh Thu</h2>
          <span className="text-xs font-medium bg-rose-50 text-rose-600 px-3 py-1 rounded-full border border-rose-100">Cập nhật lúc: {new Date().toLocaleTimeString('vi-VN')}</span>
        </div>
        
        {chartData.length === 0 ? (
          <div className="h-80 flex flex-col items-center justify-center text-gray-400 bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
            <span className="text-4xl mb-3">📉</span>
            <p>Chưa có dữ liệu doanh thu (Chưa có đơn hàng nào hoàn thành).</p>
          </div>
        ) : (
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  {/* Hiệu ứng màu gradient cho biểu đồ */}
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e11d48" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#e11d48" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} tickLine={false} 
                  tick={{ fontSize: 12, fill: '#6b7280', fontWeight: 500 }} dy={10} 
                />
                <YAxis 
                  axisLine={false} tickLine={false} 
                  tick={{ fontSize: 12, fill: '#6b7280', fontWeight: 500 }} 
                  tickFormatter={formatYAxis} dx={-10} 
                />
                <Tooltip 
                  formatter={(value) => [formatCurrency(value), 'Doanh thu']}
                  labelStyle={{ fontWeight: 'bold', color: '#111827', marginBottom: '4px' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)', padding: '12px 16px' }}
                />
                <Area 
                  type="monotone" dataKey="revenue" 
                  stroke="#e11d48" strokeWidth={3} 
                  fillOpacity={1} fill="url(#colorRevenue)" 
                  activeDot={{ r: 6, strokeWidth: 0, fill: '#e11d48' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

    </div>
  );
}

export default AdminOverview;