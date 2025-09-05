const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log(`Start seeding ...`);

  // --- Seed Job Categories (ถ้ายังไม่มีโค้ดส่วนนี้ ให้เพิ่มเข้าไป) ---
  const jobCategories = [
    { name: 'หาเพื่อนไปเที่ยว/เล่นกีฬา' },
    { name: 'หาเพื่อนดูแลเด็ก/ผู้สูงอายุ/ไปหาหมอ' },
    { name: 'หาเพื่อนไปทานข้าว/ฟังเพลง' },
    { name: 'หาเพื่อนไปทำธุระ/งานเอกสาร' },
    { name: 'หาเพื่อนไปซื้อของ/มือถือ/คอมพิวเตอร์/แท็บเล็ต/สินค้าอื่นๆ' },
    { name: 'อื่นๆ' },
  ];

  for (const category of jobCategories) {
    await prisma.jobCategory.upsert({
      where: { name: category.name },
      update: {},
      create: category,
    });
  }
  console.log('Job categories seeded.');

  // --- Seed System Settings ---
  // (ย้ายโค้ดส่วนนี้เข้ามาไว้ใน main function)
  await prisma.systemSetting.upsert({
    where: { key: 'allowJobPosting' },
    update: {},
    create: {
      key: 'allowJobPosting',
      value: 'true', // ค่าเริ่มต้นคืออนุญาตให้โพสต์ได้
      description: 'Controls whether users can post new jobs. (true/false)',
    },
  });
  console.log('System settings seeded.');

  console.log(`Seeding finished.`);
}

// ส่วนที่เรียกใช้ main function (ไม่ต้องแก้ไข)
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });