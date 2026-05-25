import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@myshop.com" },
    update: {},
    create: {
      email: "admin@myshop.com",
      password: hashedPassword,
      role: "admin",
    },
  });

  console.log("✅ Admin user created: admin@myshop.com / admin123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());