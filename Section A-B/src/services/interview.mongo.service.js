import Interview from '../models/interview.model.js';
import Candidate from '../models/candidate.model.js';

export const addInterview = async (payload) => {
  const candidate = await Candidate.findById(payload.candidateId);
  if (!candidate) throw new Error('Candidate not found');

  const interview = await Interview.create({ candidate: candidate._id, interviewer: payload.interviewer, date: payload.date });
  candidate.interviews.push(interview._id);
  await candidate.save();
  return interview;
};

export const getInterviews = async () => await Interview.find().populate('candidate');

export const getInterviewById = async (id) => {
  const interview = await Interview.findById(id).populate('candidate');
  if (!interview) throw new Error('Interview not found');
  return interview;
};

export const updateInterview = async (id, payload) => {
  const interview = await Interview.findByIdAndUpdate(id, payload, { new: true });
  if (!interview) throw new Error('Interview not found');
  return interview;
};

export const deleteInterview = async (id) => {
  const interview = await Interview.findByIdAndDelete(id);
  if (!interview) throw new Error('Interview not found');
  return { message: 'Interview deleted' };
};

export const deleteAllInterviews = async () => {
  await Interview.deleteMany({});
  return { message: 'All interviews deleted' };
};

export const addMultipleInterviews = async (list) => {
  const created = [];
  for (const payload of list) created.push(await addInterview(payload));
  return created;
};
