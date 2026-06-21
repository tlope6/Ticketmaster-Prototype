import { PrismaClient } from '@prisma/client';

// Reused across hot reloads in dev so we don't open a new connection on every file save
export const prisma = new PrismaClient();
