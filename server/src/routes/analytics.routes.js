import express from 'express';
import AnalyticsController from '../controllers/analytics.controller.js';
import { verifyAuth} from '../middlewares/auth.middleware.js';

const router = express.Router();

// 📊 Obtener analíticas completas de una rutina
router.get('/:routineId', verifyAuth , AnalyticsController.getRoutineFullAnalytics);

export default router;
