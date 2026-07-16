import { PrismaClient } from "@prisma/client";

// Evitam sa deschidem prea multe conexiuni la baza de date in modul de dezvoltare
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
