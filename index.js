// api/index.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// --- Import Routes ---
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const jobRoutes = require('./src/routes/jobRoutes');
// เพิ่ม 2 บรรทัดนี้เพื่อ import Routes ใหม่
const adminRoutes = require('./src/routes/adminRoutes');
const settingsRoutes = require('./src/routes/settingsRoutes');


const app = express();
const PORT = process.env.PORT || 5000;

const announcementRoutes = require('./src/routes/announcementRoutes');

const corsOptions = {
  // อนุญาตให้เฉพาะ Frontend ของเรา (ที่รันบน port 3000) เท่านั้นที่สามารถเรียก API ได้
  origin: 'http://localhost:3000', 
  optionsSuccessStatus: 200 // สำหรับเบราว์เซอร์รุ่นเก่า
};


app.use(cors(corsOptions));
// --- Middlewares ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Middleware สำหรับดีบัก Request ทั้งหมด ---
// app.use((req, res, next) => {
//   console.log('--- New Request ---');
//   console.log(`Time: ${new Date().toISOString()}`);
//   console.log(`Method: ${req.method}`);
//   console.log(`URL: ${req.originalUrl}`);
  // console.log('Headers:', req.headers); // เปิด comment ถ้าต้องการดู header
//   console.log('--- End Request ---');
//   next(); // ส่งต่อไปยัง middleware/route ถัดไป
// });


// Middleware สำหรับให้บริการไฟล์ static (เช่น รูปภาพที่อัปโหลด)
// ทำให้ URL เช่น http://localhost:5000/uploads/filename.jpg สามารถเข้าถึงได้
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- API Routes ---
// จัดกลุ่มเพื่อให้อ่านง่าย
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/jobs', jobRoutes);

// เพิ่ม 2 บรรทัดนี้เพื่อเปิดใช้งาน Routes ใหม่
app.use('/api/admin', adminRoutes); // สำหรับ Admin Dashboard
app.use('/api/public-settings', settingsRoutes); // สำหรับให้ User ทั่วไปเช็คค่า Settings

app.use('/api/announcements', announcementRoutes); // สำหรับการแสดงผลข่าวสาร

// --- Server Listener ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  // เพิ่ม Log เพื่อให้แน่ใจว่า Path ถูกต้อง
  console.log('CORS-enabled for http://localhost:3000'); // เพิ่ม Log เพื่อยืนยัน
  console.log(`Serving static files from: ${path.join(__dirname, 'uploads')}`);
});