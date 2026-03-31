const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
require('dotenv').config();

const db = require('./config/database');
const User = require('./models/User'); 
const authRoutes = require('./routes/authRoutes');
const artworkRoutes = require('./routes/artworkRoutes');
const orderRoutes = require('./routes/orderRoutes');
const voucherRoutes = require('./routes/voucherRoutes');
const articleRoutes = require('./routes/articleRoutes');

const app = express();

// 1. KHU VỰC MIDDLEWARE 
app.use(cors());
app.use(express.json()); 

// 2. KHU VỰC DATABASE
sequelize.sync() 
  .then(() => console.log('✅ Đã đồng bộ Database an toàn!'))
  .catch(err => console.log('❌ Lỗi đồng bộ DB:', err));
// 3. KHU VỰC ROUTES 
app.use('/api/auth', authRoutes);
app.use('/api/artworks', artworkRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/vouchers', voucherRoutes);
app.use('/api/articles', articleRoutes);
app.get('/', (req, res) => {
    res.json({ message: "Xin chào! Server Node.js bán tranh 3D đã hoạt động!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});

app.use('/uploads', express.static('uploads'));