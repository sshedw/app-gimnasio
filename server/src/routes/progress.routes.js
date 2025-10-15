import { Router } from 'express';
import ProgressController from '../controllers/progress.controller.js';
import { verifyAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/', verifyAuth, ProgressController.createProgress);
router.get('/', verifyAuth, ProgressController.getUserProgress);
router.get('/:id', verifyAuth, ProgressController.getProgressById);
router.put('/:id', verifyAuth, ProgressController.updateProgress);
router.delete('/:id', verifyAuth, ProgressController.deleteProgress);

export default router;
