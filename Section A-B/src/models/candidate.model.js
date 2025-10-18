import mongoose from 'mongoose';

const candidateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Candidate name is required'],
    trim: true,
    minlength: [2, 'Name must have at least 2 characters'],
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/\S+@\S+\.\S+/, 'Email format is invalid']
  },
  phone: {
    type: String,
    match: [/^\d{10}$/, 'Phone must be 10 digits'],
    default: ''
  },
  appliedPosition: {
    type: String,
    required: [true, 'Applied position is required'],
    enum: ['Frontend Developer', 'Backend Developer', 'Fullstack Developer', 'Data Scientist', 'DevOps Engineer']
  },
  interviews: [
    { type: mongoose.Schema.Types.ObjectId, ref: 'Interview' }
  ]
}, { timestamps: true });

candidateSchema.index({ email: 1 });

export default mongoose.model('Candidate', candidateSchema);
