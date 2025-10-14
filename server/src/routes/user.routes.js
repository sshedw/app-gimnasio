import {Router} from 'express';
import UserController from '../controllers/user.controller.js';
import { verifyAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/profile', verifyAuth, UserController.getProfile);
router.put('/profile', verifyAuth, UserController.updateProfile);
router.delete('/profile', verifyAuth, UserController.deleteAccount);

export default router;