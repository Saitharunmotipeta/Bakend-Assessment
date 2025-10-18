import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema({
  candidate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Candidate',
    required: [true, 'Candidate reference is required']
  },
  interviewer: {
    type: String,
    required: [true, 'Interviewer name is required'],
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'Interview date is required'],
    validate: {
      validator: function(value) {
        return value > new Date(); 
      },
      message: 'Interview date must be in the future'
    }
  },
  status: {
    type: String,
    enum: ['scheduled', 'completed', 'canceled'],
    default: 'scheduled'
  },
  feedback: {
    type: String,
    trim: true,
    maxlength: [1000, 'Feedback cannot exceed 1000 characters'],
    default: ''
  }
}, { timestamps: true });

interviewSchema.index({ candidate: 1, date: 1 }, { unique: true });

export default mongoose.model('Interview', interviewSchema);
