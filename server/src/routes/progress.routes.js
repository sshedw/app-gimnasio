import express from 'express';
import ProgressController from '../controllers/progress.controller.js';
import { verifyAuth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/', verifyAuth, ProgressController.createProgress);
router.get('/', verifyAuth, ProgressController.getUserProgress);
router.get('/:routineId', verifyAuth, ProgressController.getRoutineProgress);

// Debug / Test: generar progreso de prueba
router.post('/mock', verifyAuth, ProgressController.generateMock);

export default router;
