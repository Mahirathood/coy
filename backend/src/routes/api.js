import { Router } from 'express';
import { getFeedHandler } from '../controllers/feedController.js';
import { swipeHandler } from '../controllers/swipeController.js';
import { getMatchesHandler } from '../controllers/matchesController.js';

const router = Router();

router.get('/feed', getFeedHandler);
router.post('/swipe', swipeHandler);
router.get('/matches', getMatchesHandler);

export default router;