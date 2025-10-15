import { Router } from 'express';
import AnalyticsController from '../controllers/analytics.controller.js';
import { verifyAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/:routineId/full', verifyAuth, AnalyticsController.getRoutineFullAnalytics);

export default router;
