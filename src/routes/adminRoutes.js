// // api/src/routes/adminRoutes.js

// const express = require('express');
// const router = express.Router();
// const verifyToken = require('../middlewares/authMiddleware');
// const isAdmin = require('../middlewares/adminMiddleware');
// const adminController = require('../controllers/adminController');

// // ใช้ Middleware `verifyToken` และ `isAdmin` กับทุก Route ในไฟล์นี้
// // ลำดับสำคัญมาก: ต้องเช็ค Token ก่อน แล้วค่อยเช็คว่าเป็น Admin หรือไม่
// router.use(verifyToken, isAdmin);

// // --- User Management Routes ---
// router.get('/users', adminController.getAllUsers);
// router.put('/users/:id', adminController.updateUser);
// router.post('/users/:id/reset-password', adminController.resetPassword);
// router.delete('/users/:id', adminController.deleteUser);

// // --- Job Post Management Routes ---
// router.get('/jobs', adminController.getAllJobPosts);
// // <-- เพิ่ม: ดึงข้อมูลงานเดียวพร้อมผู้สมัคร
// router.get('/jobs/:id', adminController.getJobPostByIdForAdmin); 

// router.delete('/jobs/:id', adminController.deleteJobPost);

// // --- System Settings Routes ---
// router.get('/settings', adminController.getSettings);
// router.put('/settings', adminController.updateSettings);
// // <-- เพิ่ม: อนุมัติใบสมัคร
// router.put('/applications/:applicationId/approve', adminController.approveApplication);
// router.put('/applications/:applicationId/reject', adminController.rejectApplication);
// module.exports = router;

// api/src/routes/adminRoutes.js

const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/authMiddleware');
const isAdmin = require('../middlewares/adminMiddleware');
const adminController = require('../controllers/adminController');

const announcementController = require('../controllers/announcementController'); // <-- Import เพิ่ม
const upload = require('../middlewares/uploadMiddleware'); // <-- Import เพิ่ม

// ใช้ Middleware `verifyToken` และ `isAdmin` กับทุก Route ในไฟล์นี้
router.use(verifyToken, isAdmin);

// --- User Management Routes ---
router.get('/users', adminController.getAllUsers);
router.put('/users/:id', adminController.updateUser);
router.post('/users/:id/reset-password', adminController.resetPassword);
router.delete('/users/:id', adminController.deleteUser);

// --- Job Post Management Routes ---
router.get('/jobs', adminController.getAllJobPosts);
router.get('/jobs/:id', adminController.getJobPostByIdForAdmin);
router.delete('/jobs/:id', adminController.deleteJobPost);

// --- Application Management Routes ---
router.put('/applications/:applicationId/approve', adminController.approveApplication);
// --- ตรวจสอบบรรทัดนี้ให้ดี ---
router.put('/applications/:applicationId/reject', adminController.rejectApplication); // <-- บรรทัดนี้คือบรรทัดที่ขาดหายไป!

// --- Announcement Management Routes ---
router.get('/announcements', announcementController.getAllAnnouncements);
router.post('/announcements', upload.single('announcementImage'), announcementController.createAnnouncement);
router.get('/announcements/:id', announcementController.getAnnouncementById);
router.put('/announcements/:id', upload.single('announcementImage'), announcementController.updateAnnouncement);
router.delete('/announcements/:id', announcementController.deleteAnnouncement);



// --- System Settings Routes ---
router.get('/settings', adminController.getSettings);
router.put('/settings', adminController.updateSettings);

module.exports = router;