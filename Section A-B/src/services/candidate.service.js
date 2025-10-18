import { candidates, interviews } from '../data/memoryStore.js';
import { v4 as uuidv4 } from 'uuid';

export const createCandidate = async (payload) => {
  if (candidates.find(c => c.email === payload.email)) throw new Error('Email already registered');
  const candidate = { id: uuidv4(), ...payload, createdAt: new Date().toISOString(), interviews: [] };
  candidates.push(candidate);
  return candidate;
};

export const getCandidates = async () => candidates;

export const getCandidateById = async (id) => {
  const candidate = candidates.find(c => c.id === id);
  if (!candidate) throw new Error('Candidate not found');
  return candidate;
};

export const updateCandidate = async (id, payload) => {
  const candidate = await getCandidateById(id);
  Object.assign(candidate, payload);
  return candidate;
};

export const deleteCandidate = async (id) => {
  const index = candidates.findIndex(c => c.id === id);
  if (index === -1) throw new Error('Candidate not found');
  candidates.splice(index, 1);
  return { message: 'Candidate deleted' };
};

export const deleteAllCandidates = async () => {
  candidates.length = 0;
  interviews.length = 0;
  return { message: 'All candidates and interviews deleted' };
};

export const createMultipleCandidates = async (list) => {
  const created = [];
  for (const payload of list) {
    created.push(await createCandidate(payload));
  }
  return created;
};
