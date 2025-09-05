// api/src/routes/userRoutes.js

const express = require('express');
const verifyToken = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');
const router = express.Router();

// 1. เพิ่ม getMyApplications เข้าไปใน list ของฟังก์ชันที่ import
const { 
  getProfile, 
  updateProfile, 
  uploadProfilePicture,
  getMyApplications // <-- เพิ่มฟังก์ชันนี้เข้ามา
} = require('../controllers/userController');


// --- Routes ที่ต้องมีการยืนยันตัวตน ---

// Profile routes
router.get('/profile', verifyToken, getProfile);
router.put('/profile', verifyToken, updateProfile);
router.post('/profile/upload', verifyToken, upload.single('profileImage'), uploadProfilePicture);

// Application routes
// 2. แก้ไขการเรียกใช้ให้ถูกต้อง โดยไม่ต้องมี userController. นำหน้า
router.get('/my-applications', verifyToken, getMyApplications);


module.exports = router;