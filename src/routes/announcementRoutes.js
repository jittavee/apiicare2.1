// const express = require('express');
// const router = express.Router();
// const announcementController = require('../controllers/announcementController');
// const verifyToken = require('../middlewares/authMiddleware');
// const isAdmin = require('../middlewares/adminMiddleware');
// const upload = require('../middlewares/uploadMiddleware');

// // --- Public Route ---

// // ดึงประกาศที่ Active ทั้งหมดไปแสดงหน้าบ้าน

// router.get('/public', announcementController.getActiveAnnouncements);


// // --- Admin Routes ---
// router.use(verifyToken, isAdmin);

// router.get('/', announcementController.getAllAnnouncements);
// router.post('/', upload.single('announcementImage'), announcementController.createAnnouncement);
// router.get('/:id', announcementController.getAnnouncementById);
// router.put('/:id', upload.single('announcementImage'), announcementController.updateAnnouncement);
// router.delete('/:id', announcementController.deleteAnnouncement);


// module.exports = router;

// api/src/routes/announcementRoutes.js
const express = require('express');
const router = express.Router();
const announcementController = require('../controllers/announcementController');

// ไฟล์นี้จะจัดการเฉพาะ Route ที่เป็น Public เท่านั้น
router.get('/public', announcementController.getActiveAnnouncements);

// อาจจะเพิ่ม get one public announcement ในอนาคต
// router.get('/:id', announcementController.getPublicAnnouncementById);

module.exports = router;