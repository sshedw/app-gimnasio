import {Router} from 'express';
import UserController from '../controllers/user.controller.js';
import { verifyAuth } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', verifyAuth, UserController.getProfile);
router.put('/', verifyAuth, UserController.updateProfile);
router.put('/updatePassword',verifyAuth, UserController.updatePassword);
router.delete('/', verifyAuth, UserController.deleteAccount);


export default router;