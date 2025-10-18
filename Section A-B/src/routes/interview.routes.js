import express from 'express';
import {
  addInterview,
  addMultipleInterviews,
  getAllInterviews,
  getInterview,
  updateInterview,
  deleteInterview,
  deleteAllInterviews
} from '../controllers/interview.controller.js';

const router = express.Router();

router.post('/', addInterview);
router.post('/bulk', addMultipleInterviews);
router.get('/', getAllInterviews);
router.get('/:id', getInterview);
router.put('/:id', updateInterview);
router.delete('/:id', deleteInterview);
router.delete('/', deleteAllInterviews);

export default router;
