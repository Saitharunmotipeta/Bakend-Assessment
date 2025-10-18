import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Candidate from './src/models/candidate.model.js';
import Interview from './src/models/interview.model.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected ✅');

    await Candidate.deleteMany({});
    await Interview.deleteMany({});
    console.log('Existing data cleared 🧹');

    const candidates = await Candidate.insertMany([
      { name: 'John Doe', email: 'john@example.com', phone: '1234567890', appliedPosition: 'Backend Developer' },
      { name: 'Jane Smith', email: 'jane@example.com', phone: '9876543210', appliedPosition: 'Frontend Developer' },
      { name: 'Alice Johnson', email: 'alice@example.com', phone: '5551234567', appliedPosition: 'Fullstack Developer' }
    ]);
    console.log('Candidates seeded ✅');

    const interviews = await Interview.insertMany([
      { candidate: candidates[0]._id, date: new Date('2025-10-20T10:00:00Z'), status: 'scheduled', feedback: '' },
      { candidate: candidates[1]._id, date: new Date('2025-10-21T14:00:00Z'), status: 'scheduled', feedback: '' },
      { candidate: candidates[2]._id, date: new Date('2025-10-22T09:30:00Z'), status: 'scheduled', feedback: '' }
    ]);
    console.log('Interviews seeded ✅');

    process.exit(0);
  } catch (err) {
    console.error('Seeding error ❌', err);
    process.exit(1);
  }
};

seedData();
