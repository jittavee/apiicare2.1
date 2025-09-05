// // api/src/controllers/announcementController.js
// const { PrismaClient } = require('@prisma/client');
// const prisma = new PrismaClient();
// const fs = require('fs');
// const path = require('path');

// // --- Public Controller ---
// exports.getActiveAnnouncements = async (req, res) => {
//   try {
//     const announcements = await prisma.announcement.findMany({
//       where: { isActive: true },
//       orderBy: { createdAt: 'desc' },
//       take: 6, // ดึงแค่ 6 รายการล่าสุด
//     });
//     res.status(200).json(announcements);
//   } catch (error) {
//     console.error("Error fetching active announcements:", error);
//     res.status(500).json({ message: 'Error fetching announcements.' });
//   }
// };

// // --- Admin Controllers (CRUD) ---
// exports.getAllAnnouncements = async (req, res) => {
//   try {
//     const announcements = await prisma.announcement.findMany({
//       orderBy: { createdAt: 'desc' },
//       include: { author: { select: { username: true } } },
//     });
//     res.status(200).json(announcements);
//   } catch (error) {
//     console.error("Admin: Error fetching announcements:", error);
//     res.status(500).json({ message: 'Error fetching all announcements.' });
//   }
// };

// // 2. GET ONE BY ID
// // --- GET ONE BY ID (ฉบับแก้ไขที่สมบูรณ์) ---
// exports.getAnnouncementById = async (req, res) => {
//     const { id } = req.params;
//     console.log(`[Controller] Attempting to fetch announcement with ID: ${id}`); // <-- Log ดีบัก

//     try {
//         const announcement = await prisma.announcement.findUnique({ 
//             where: { id: id } // ระบุ field ให้ชัดเจน
//         });
        
//         if (!announcement) {
//             console.log(`[Controller] Announcement with ID: ${id} not found.`); // <-- Log ดีบัก
//             return res.status(404).json({ message: 'Announcement not found.' });
//         }
        
//         console.log(`[Controller] Found announcement:`, announcement); // <-- Log ดีบัก
//         return res.status(200).json(announcement);

//     } catch (error) {
//         console.error(`[Controller] Error fetching announcement with ID ${id}:`, error); // <-- Log ดีบัก
//         return res.status(500).json({ message: 'Error fetching announcement details.' });
//     }
// };

// // 3. CREATE
// exports.createAnnouncement = async (req, res) => {
//   const { title, content, linkUrl, type, isActive } = req.body;
//   const authorId = req.userId;
//   const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
  
//   try {
//     const newAnnouncement = await prisma.announcement.create({
//       data: {
//         title,
//         content: content || null,
//         linkUrl: linkUrl || null,
//         type,
//         isActive: isActive === 'true',
//         imageUrl,
//         authorId,
//       },
//     });
//     res.status(201).json(newAnnouncement);
//   } catch (error) {
//     console.error("Admin: Error creating announcement:", error);
//     res.status(500).json({ message: 'Error creating announcement.' });
//   }
// };

// // 4. UPDATE
// exports.updateAnnouncement = async (req, res) => {
//   const { id } = req.params;
//   const { title, content, linkUrl, type, isActive } = req.body;
  
//   let imageUrl;
//   if (req.file) {
//     imageUrl = `/uploads/${req.file.filename}`;
//     // Optional: ลบรูปเก่าทิ้งถ้ามีการอัปโหลดรูปใหม่
//     const oldAnnouncement = await prisma.announcement.findUnique({ where: { id }, select: { imageUrl: true }});
//     if (oldAnnouncement && oldAnnouncement.imageUrl) {
//         const oldImagePath = path.join(__dirname, '../..', oldAnnouncement.imageUrl);
//         if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
//     }
//   }

//   try {
//     const updatedAnnouncement = await prisma.announcement.update({
//       where: { id },
//       data: {
//         title,
//         content: content || null,
//         linkUrl: linkUrl || null,
//         type,
//         isActive: isActive === 'true',
//         // อัปเดตรูปก็ต่อเมื่อมีการอัปโหลดไฟล์ใหม่เท่านั้น
//         ...(imageUrl && { imageUrl }),
//       },
//     });
//     res.status(200).json(updatedAnnouncement);
//   } catch (error) {
//     console.error(`Admin: Error updating announcement ${id}:`, error);
//     res.status(500).json({ message: 'Error updating announcement.' });
//   }
// };

// // 5. DELETE
// exports.deleteAnnouncement = async (req, res) => {
//   const { id } = req.params;
//   try {
//     const announcementToDelete = await prisma.announcement.findUnique({ where: { id }, select: { imageUrl: true } });

//     if (announcementToDelete && announcementToDelete.imageUrl) {
//       const imagePath = path.join(__dirname, '../..', announcementToDelete.imageUrl);
//       if (fs.existsSync(imagePath)) {
//         fs.unlinkSync(imagePath);
//       }
//     }

//     await prisma.announcement.delete({ where: { id } });
//     res.status(200).json({ message: 'Announcement deleted successfully.' });
//   } catch (error) {
//     console.error(`Admin: Error deleting announcement ${id}:`, error);
//     res.status(500).json({ message: 'Error deleting announcement.' });
//   }
// };

// exports.createAnnouncement = async (req, res) => {
//   const { title, content, linkUrl, type, isActive } = req.body;
//   const authorId = req.userId;
//   const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
//   try {
//     const newAnnouncement = await prisma.announcement.create({
//       data: {
//         title,
//         content,
//         linkUrl,
//         type, // NEWS or ADVERTISEMENT
//         isActive: isActive === 'true', // แปลง string เป็น boolean
//         imageUrl,
//         authorId,
//       },
//     });
//     res.status(201).json(newAnnouncement);
//   } catch (error) {
//     console.error("Create Announcement Error:", error);
//     res.status(500).json({ message: 'Error creating announcement.' });
//   }
// };

// api/src/controllers/announcementController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const fs = require('fs');
const path = require('path');

// --- Public Controller ---
exports.getActiveAnnouncements = async (req, res) => {
  try {
    const announcements = await prisma.announcement.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
      take: 6,
    });
    res.status(200).json(announcements);
  } catch (error) {
    console.error("Error fetching active announcements:", error);
    res.status(500).json({ message: 'Error fetching announcements.' });
  }
};

// --- Admin Controllers (CRUD) ---
exports.getAllAnnouncements = async (req, res) => {
  try {
    const announcements = await prisma.announcement.findMany({
      orderBy: { createdAt: 'desc' },
      include: { author: { select: { username: true } } },
    });
    res.status(200).json(announcements);
  } catch (error) {
    console.error("Admin: Error fetching announcements:", error);
    res.status(500).json({ message: 'Error fetching all announcements.' });
  }
};

exports.getAnnouncementById = async (req, res) => {
    const { id } = req.params;
    try {
        const announcement = await prisma.announcement.findUnique({ where: { id } });
        if (!announcement) {
            return res.status(404).json({ message: 'Announcement not found.' });
        }
        return res.status(200).json(announcement);
    } catch (error) {
        console.error(`Admin: Error fetching announcement with id ${id}:`, error);
        return res.status(500).json({ message: 'Error fetching announcement details.' });
    }
};

exports.createAnnouncement = async (req, res) => {
  const { title, content, linkUrl, type, isActive } = req.body;
  const authorId = req.userId;
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
  
  try {
    const newAnnouncement = await prisma.announcement.create({
      data: {
        title,
        content: content || null,
        linkUrl: linkUrl || null,
        type,
        isActive: isActive === 'true',
        imageUrl,
        authorId,
      },
    });
    res.status(201).json(newAnnouncement);
  } catch (error) {
    console.error("Admin: Error creating announcement:", error);
    res.status(500).json({ message: 'Error creating announcement.' });
  }
};

exports.updateAnnouncement = async (req, res) => {
  const { id } = req.params;
  const { title, content, linkUrl, type, isActive } = req.body;
  
  let imageUrl;
  if (req.file) {
    imageUrl = `/uploads/${req.file.filename}`;
    const oldAnnouncement = await prisma.announcement.findUnique({ where: { id }, select: { imageUrl: true }});
    if (oldAnnouncement && oldAnnouncement.imageUrl) {
        const oldImagePath = path.join(__dirname, '../..', oldAnnouncement.imageUrl);
        if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
    }
  }

  try {
    const updatedAnnouncement = await prisma.announcement.update({
      where: { id },
      data: {
        title,
        content: content || null,
        linkUrl: linkUrl || null,
        type,
        isActive: isActive === 'true',
        ...(imageUrl && { imageUrl }),
      },
    });
    res.status(200).json(updatedAnnouncement);
  } catch (error) {
    console.error(`Admin: Error updating announcement ${id}:`, error);
    res.status(500).json({ message: 'Error updating announcement.' });
  }
};

exports.deleteAnnouncement = async (req, res) => {
  const { id } = req.params;
  try {
    const announcementToDelete = await prisma.announcement.findUnique({ where: { id }, select: { imageUrl: true } });

    if (announcementToDelete && announcementToDelete.imageUrl) {
      const imagePath = path.join(__dirname, '../..', announcementToDelete.imageUrl);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await prisma.announcement.delete({ where: { id } });
    res.status(200).json({ message: 'Announcement deleted successfully.' });
  } catch (error) {
    console.error(`Admin: Error deleting announcement ${id}:`, error);
    res.status(500).json({ message: 'Error deleting announcement.' });
  }
};

// *** ลบฟังก์ชันที่ซ้ำซ้อนทั้งหมดจากท้ายไฟล์นี้ ***