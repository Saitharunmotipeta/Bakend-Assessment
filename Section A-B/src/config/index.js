export const config = {
  jwtSecret: process.env.JWT_SECRET || 'supersecretkey',
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/interviewDB',
};