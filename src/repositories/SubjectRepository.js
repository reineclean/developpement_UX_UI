import Subject from '../models/Subject.js';
import Teacher from '../models/Teacher.js';

function referenceError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

export class SubjectRepository {
  async findAll() {
    return Subject.find()
      .populate('teacherId', 'nom prenom email bureau')
      .sort({ createdAt: -1 })
      .exec();
  }

  async findById(id) {
    return Subject.findById(id)
      .populate('teacherId', 'nom prenom email bureau')
      .exec();
  }

  async create(data) {
    const teacherExists = await Teacher.exists({ _id: data.teacherId });

    if (!teacherExists) {
      throw referenceError("L'enseignant (teacherId) spécifié n'existe pas.");
    }

    return Subject.create({
      code: data.code,
      title: data.title,
      description: data.description ?? null,
      hours: Number(data.hours),
      teacherId: data.teacherId
    });
  }

  async update(id, data) {
    const updates = {
      ...(data.code !== undefined && { code: data.code }),
      ...(data.title !== undefined && { title: data.title }),
      ...(data.description !== undefined && {
        description: data.description
      }),
      ...(data.hours !== undefined && { hours: Number(data.hours) }),
      ...(data.teacherId !== undefined && { teacherId: data.teacherId })
    };

    if (data.teacherId !== undefined) {
      const teacherExists = await Teacher.exists({ _id: data.teacherId });

      if (!teacherExists) {
        throw referenceError("L'enseignant (teacherId) spécifié n'existe pas.");
      }
    }

    return Subject.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    })
      .populate('teacherId', 'nom prenom email bureau')
      .exec();
  }

  async delete(id) {
    return Subject.findByIdAndDelete(id).exec();
  }
}
/*import { prisma } from '../utils/prisma.js';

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
}*/