import Joi from 'joi';

const candidateSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
});

const interviewSchema = Joi.object({
  candidateId: Joi.string().required(),
  interviewer: Joi.string().min(2).max(100).required(),
  date: Joi.date().iso().required(),
});

export const validateCandidate = (data) => candidateSchema.validate(data);
export const validateInterview = (data) => interviewSchema.validate(data);
