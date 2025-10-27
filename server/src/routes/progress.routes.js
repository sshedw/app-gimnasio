import { Router } from 'express';
import ProgressController from '../controllers/progress.controller.js';
import { verifyAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/', verifyAuth, ProgressController.createProgress);
router.get('/', verifyAuth, ProgressController.getUserProgress);

export default router;
