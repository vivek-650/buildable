import "dotenv/config";

import prisma from "../lib/prisma";

async function testDatabase() {
  try {
    console.log("Testing Prisma connection...");

    await prisma.$connect();

    const users = await prisma.user.findMany({
      take: 5,
      orderBy: {
        createdAt: "desc",
      },
    });

    console.log(`Connected successfully. Found ${users.length} user(s).`);
  } catch (error) {
    console.error("Database test failed:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

testDatabase();