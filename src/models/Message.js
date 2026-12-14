import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    content: {
      type: String,
      required: true,
      trim: true
    },
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Teacher',
      default: null
    },
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      default: null
    }
  },
  {
    timestamps: true,
    collection: 'messages'
  }
);

const Message = mongoose.model('Message', messageSchema);

export default Message;