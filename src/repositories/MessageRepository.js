import Message from '../models/Message.js';
import Teacher from '../models/Teacher.js';
import Subject from '../models/Subject.js';

function referenceError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

async function ensureReferencesExist({ teacherId, subjectId }) {
  if (teacherId) {
    const teacherExists = await Teacher.exists({ _id: teacherId });

    if (!teacherExists) {
      throw referenceError("L'enseignant (teacherId) spécifié n'existe pas.");
    }
  }

  if (subjectId) {
    const subjectExists = await Subject.exists({ _id: subjectId });

    if (!subjectExists) {
      throw referenceError("La matière (subjectId) spécifiée n'existe pas.");
    }
  }
}

export class MessageRepository {
  async findAll() {
    return Message.find()
      .populate('teacherId', 'nom prenom email')
      .populate('subjectId', 'code title hours')
      .sort({ createdAt: -1 })
      .exec();
  }

  async findById(id) {
    return Message.findById(id)
      .populate('teacherId', 'nom prenom email')
      .populate('subjectId', 'code title hours')
      .exec();
  }

  async create(data) {
    const teacherId = data.teacherId || null;
    const subjectId = data.subjectId || null;

    await ensureReferencesExist({ teacherId, subjectId });

    return Message.create({
      title: data.title,
      content: data.content,
      teacherId,
      subjectId
    });
  }

  async update(id, data) {
    const updates = {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.content !== undefined && { content: data.content })
    };

    if (data.teacherId !== undefined) {
      updates.teacherId = data.teacherId || null;
    }

    if (data.subjectId !== undefined) {
      updates.subjectId = data.subjectId || null;
    }

    await ensureReferencesExist({
      teacherId: updates.teacherId,
      subjectId: updates.subjectId
    });

    return Message.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    })
      .populate('teacherId', 'nom prenom email')
      .populate('subjectId', 'code title hours')
      .exec();
  }

  async delete(id) {
    return Message.findByIdAndDelete(id).exec();
  }
}
/*import { prisma } from '../utils/prisma.js';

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
}*/