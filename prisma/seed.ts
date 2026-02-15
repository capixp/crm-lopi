import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString =
  process.env.DATABASE_URL_DIRECT || process.env.DATABASE_URL;
if (!connectionString)
  throw new Error("Missing DATABASE_URL_DIRECT or DATABASE_URL");

const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding MOCK inbox...");

  // clean (orden importa por FK)
  await prisma.message.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.channelMember.deleteMany();
  await prisma.integrationChannel.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.user.deleteMany();

  // users
  const admin = await prisma.user.create({
    data: {
      name: "Admin",
      email: "admin@test.com",
      password: "admin123", // luego bcrypt
      role: "ADMIN",
    },
  });

  const agent = await prisma.user.create({
    data: {
      name: "Agent",
      email: "agent@test.com",
      password: "agent123",
      role: "AGENT",
    },
  });

  // channel
  const channel = await prisma.integrationChannel.create({
    data: {
      name: "Mock Inbox",
      provider: "MOCK",
      status: "CONNECTED",
      metadata: { source: "seed" },
      members: {
        create: [
          { userId: admin.id, canRead: true, canWrite: true, isAdmin: true },
          { userId: agent.id, canRead: true, canWrite: true, isAdmin: false },
        ],
      },
    },
  });

  // contacts + conversations
  const contacts = await prisma.contact.createMany({
    data: [
      { name: "Omar Griffith", email: "omar@test.com", phone: "+50680000001" },
      {
        name: "Seamus Whitney",
        email: "seamus@test.com",
        phone: "+50680000002",
      },
      { name: "Huda Mccall", email: "huda@test.com", phone: "+50680000003" },
    ],
  });

  const allContacts = await prisma.contact.findMany({
    orderBy: { createdAt: "asc" },
  });

  for (const c of allContacts) {
    const conv = await prisma.conversation.create({
      data: {
        channelId: channel.id,
        contactId: c.id,
        lastMessageAt: new Date(),
      },
    });

    await prisma.message.createMany({
      data: [
        {
          conversationId: conv.id,
          direction: "INBOUND",
          status: "DELIVERED",
          text: `Hola, soy ${c.name ?? "cliente"} 👋`,
          createdAt: new Date(Date.now() - 1000 * 60 * 60),
        },
        {
          conversationId: conv.id,
          direction: "OUTBOUND",
          status: "SENT",
          text: "¡Hola! ¿En qué te puedo ayudar?",
          createdById: admin.id,
          createdAt: new Date(Date.now() - 1000 * 60 * 55),
        },
      ],
    });

    await prisma.conversation.update({
      where: { id: conv.id },
      data: { lastMessageAt: new Date() },
    });
  }

  console.log("✅ Seed listo:");
  console.log("   Admin: admin@test.com / admin123");
  console.log("   Agent: agent@test.com / agent123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
