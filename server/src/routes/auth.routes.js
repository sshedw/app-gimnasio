import { Router } from 'express';
import AuthController from '../controllers/auth.controller.js';
import { verifyAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.post('/logout', verifyAuth, AuthController.logout);


export default router;