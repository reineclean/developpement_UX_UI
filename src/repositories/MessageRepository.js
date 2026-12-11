import { prisma } from '../utils/prisma.js';

export class MessageRepository {
  async findAll() {
    return await prisma.message.findMany({
      orderBy: { createdAt: 'desc' },
      include: { teacher: true, subject: true }
    });
  }

  async findById(id) {
    return await prisma.message.findUnique({
      where: { id: Number(id) },
      include: { teacher: true, subject: true }
    });
  }

  async create(data) {
    return await prisma.message.create({
      data: {
        title: data.title,
        content: data.content,
        teacherId: data.teacherId ? Number(data.teacherId) : null,
        subjectId: data.subjectId ? Number(data.subjectId) : null
      }
    });
  }

  async update(id, data) {
    return await prisma.message.update({
      where: { id: Number(id) },
      data
    });
  }

  async delete(id) {
    return await prisma.message.delete({
      where: { id: Number(id) }
    });
  }
}