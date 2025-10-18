import { USE_MONGO } from '../utils/config.js';
import * as inMemory from '../services/candidate.service.js';
import * as mongo from '../services/candidate.mongo.service.js';
const service = USE_MONGO ? mongo : inMemory;

export const registerCandidate = (req, res, next) => service.createCandidate(req.body).then(data => res.status(201).json({ success: true, data })).catch(next);
export const registerMultipleCandidates = (req, res, next) => service.createMultipleCandidates(req.body).then(data => res.status(201).json({ success: true, data })).catch(next);
export const getAllCandidates = (req, res, next) => service.getCandidates().then(data => res.json({ success: true, data })).catch(next);
export const getCandidate = (req, res, next) => service.getCandidateById(req.params.id).then(data => res.json({ success: true, data })).catch(next);
export const updateCandidate = (req, res, next) => service.updateCandidate(req.params.id, req.body).then(data => res.json({ success: true, data })).catch(next);
export const deleteCandidate = (req, res, next) => service.deleteCandidate(req.params.id).then(data => res.json({ success: true, data })).catch(next);
export const deleteAllCandidates = (req, res, next) => service.deleteAllCandidates().then(data => res.json({ success: true, data })).catch(next);
