import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export class TranslationRepository {
  async create(translation) {
    return prisma.translation.create({ data: translation });
  }

  async findByUser(userId, limit = 20) {
    return prisma.translation.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: limit
    });
  }
}
