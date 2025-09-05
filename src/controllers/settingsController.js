// api/src/controllers/settingsController.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getPublicSettings = async (req, res) => {
  try {
    const allowJobPostingSetting = await prisma.systemSetting.findUnique({
      where: { key: 'allowJobPosting' },
    });

    // ถ้าหา key ไม่เจอใน DB ให้ default เป็น false เพื่อความปลอดภัย
    const allowJobPosting = allowJobPostingSetting ? allowJobPostingSetting.value === 'true' : false;

    res.status(200).json({
      allowJobPosting: allowJobPosting,
    });
  } catch (error) {
    console.error('Error fetching public settings:', error);
    res.status(500).json({ message: 'Error fetching public settings.' });
  }
};