import express from 'express';
import { verifyAuth } from '../middlewares/auth.middleware.js';
import AnalyticsController from '../controllers/analytics.controller.js';

const router = express.Router();

// ✅ Analítica general del usuario
router.get('/', verifyAuth, AnalyticsController.getUserFullAnalytics);

// ✅ Analítica de una rutina específica
router.get('/routine/:routineId', verifyAuth, AnalyticsController.getRoutineFullAnalytics);

export default router;
