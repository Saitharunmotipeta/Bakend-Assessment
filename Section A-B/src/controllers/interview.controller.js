import { USE_MONGO } from '../utils/config.js';
import * as inMemory from '../services/interview.service.js';
import * as mongo from '../services/interview.mongo.service.js';
const service = USE_MONGO ? mongo : inMemory;

export const addInterview = (req, res, next) => service.addInterview(req.body).then(data => res.status(201).json({ success: true, data })).catch(next);
export const addMultipleInterviews = (req, res, next) => service.addMultipleInterviews(req.body).then(data => res.status(201).json({ success: true, data })).catch(next);
export const getAllInterviews = (req, res, next) => service.getInterviews().then(data => res.json({ success: true, data })).catch(next);
export const getInterview = (req, res, next) => service.getInterviewById(req.params.id).then(data => res.json({ success: true, data })).catch(next);
export const updateInterview = (req, res, next) => service.updateInterview(req.params.id, req.body).then(data => res.json({ success: true, data })).catch(next);
export const deleteInterview = (req, res, next) => service.deleteInterview(req.params.id).then(data => res.json({ success: true, data })).catch(next);
export const deleteAllInterviews = (req, res, next) => service.deleteAllInterviews().then(data => res.json({ success: true, data })).catch(next);
