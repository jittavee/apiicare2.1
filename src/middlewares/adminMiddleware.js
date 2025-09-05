// api/src/middlewares/adminMiddleware.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const isAdmin = async (req, res, next) => {

  // console.log('--- Running isAdmin Middleware ---'); // <-- Log 5
  try {
    // req.userId มาจาก Middleware `verifyToken` ที่ทำงานก่อนหน้า
    if (!req.userId) {
      return res.status(401).json({ message: 'Authentication required.' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { role: true }, // ดึงมาแค่ role เพื่อประสิทธิภาพ
    });

    if (!user || user.role !== 'ADMIN') {

      // console.log(`isAdmin: Access denied for user ID ${req.userId} with role ${user?.role}`); // <-- Log 6
      // 403 Forbidden: รู้ว่าคุณเป็นใคร แต่ไม่มีสิทธิ์เข้า
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }

    // console.log(`isAdmin: Success! User ${req.userId} is an ADMIN.`); // <-- Log 7

    // ถ้าเป็น Admin ให้ไปต่อ
    next();
  } catch (error) {
    // console.error('isAdmin Middleware Error:', error); // <-- Log 8
    console.error('Admin check middleware error:', error);
    res.status(500).json({ message: 'Server error during admin check.' });
  }
};

module.exports = isAdmin;