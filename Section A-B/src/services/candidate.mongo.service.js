import Candidate from '../models/candidate.model.js';
import Interview from '../models/interview.model.js';

export const createCandidate = async (payload) => {
  if (await Candidate.findOne({ email: payload.email })) throw new Error('Email already registered');
  return await Candidate.create(payload);
};

export const getCandidates = async () => await Candidate.find().populate('interviews');

export const getCandidateById = async (id) => {
  const candidate = await Candidate.findById(id).populate('interviews');
  if (!candidate) throw new Error('Candidate not found');
  return candidate;
};

export const updateCandidate = async (id, payload) => {
  const candidate = await Candidate.findByIdAndUpdate(id, payload, { new: true });
  if (!candidate) throw new Error('Candidate not found');
  return candidate;
};

export const deleteCandidate = async (id) => {
  const candidate = await Candidate.findByIdAndDelete(id);
  if (!candidate) throw new Error('Candidate not found');
  await Interview.deleteMany({ candidate: id });
  return { message: 'Candidate and their interviews deleted' };
};

export const deleteAllCandidates = async () => {
  await Candidate.deleteMany({});
  await Interview.deleteMany({});
  return { message: 'All candidates and interviews deleted' };
};

export const createMultipleCandidates = async (list) => {
  return await Candidate.insertMany(list);
};
