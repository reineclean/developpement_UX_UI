import { prisma } from '../utils/prisma.js';

export class SubjectRepository {
  async findAll() {
    return await prisma.subject.findMany({
      include: { teacher: true }
    });
  }

  async findById(id) {
    return await prisma.subject.findUnique({
      where: { id: Number(id) },
      include: { teacher: true }
    });
  }

  async create(data) {
    return await prisma.subject.create({
      data: {
        code: data.code,
        title: data.title,
        description: data.description ?? null,
        hours: Number(data.hours),
        teacherId: Number(data.teacherId)
      }
    });
  }

  async update(id, data) {
    return await prisma.subject.update({
      where: { id: Number(id) },
      data: {
        ...(data.code && { code: data.code }),
        ...(data.title && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.hours !== undefined && { hours: Number(data.hours) }),
        ...(data.teacherId !== undefined && { teacherId: Number(data.teacherId) })
      }
    });
  }

  async delete(id) {
    return await prisma.subject.delete({
      where: { id: Number(id) }
    });
  }
}