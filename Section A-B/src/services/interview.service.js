import { interviews, candidates } from '../data/memoryStore.js';
import { v4 as uuidv4 } from 'uuid';

export const addInterview = async (payload) => {
  const candidate = candidates.find(c => c.id === payload.candidateId);
  if (!candidate) throw new Error('Candidate not found');

  const interview = { id: uuidv4(), candidateId: candidate.id, interviewer: payload.interviewer, date: payload.date, status: 'scheduled', feedback: '' };
  interviews.push(interview);
  candidate.interviews.push(interview.id);
  return interview;
};

export const getInterviews = async () => interviews;

export const getInterviewById = async (id) => {
  const interview = interviews.find(i => i.id === id);
  if (!interview) throw new Error('Interview not found');
  return interview;
};

export const updateInterview = async (id, payload) => {
  const interview = await getInterviewById(id);
  Object.assign(interview, payload);
  return interview;
};

export const deleteInterview = async (id) => {
  const index = interviews.findIndex(i => i.id === id);
  if (index === -1) throw new Error('Interview not found');
  interviews.splice(index, 1);
  return { message: 'Interview deleted' };
};

export const deleteAllInterviews = async () => {
  interviews.length = 0;
  return { message: 'All interviews deleted' };
};

export const addMultipleInterviews = async (list) => {
  const created = [];
  for (const payload of list) created.push(await addInterview(payload));
  return created;
};
