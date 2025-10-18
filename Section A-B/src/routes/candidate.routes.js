import express from 'express';
import {
  registerCandidate,
  getAllCandidates,
  getCandidate,
  updateCandidate,
  deleteCandidate,
  deleteAllCandidates,
  registerMultipleCandidates
} from '../controllers/candidate.controller.js';

const router = express.Router();

router.post('/', registerCandidate);
router.post('/bulk', registerMultipleCandidates);
router.get('/', getAllCandidates);
router.get('/:id', getCandidate);
router.put('/:id', updateCandidate);
router.delete('/:id', deleteCandidate);
router.delete('/', deleteAllCandidates);

export default router;
