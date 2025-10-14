import { Router } from "express";
import RoutineController from '../controllers/routine.controller.js';
import { verifyAuth } from "../middlewares/auth.middleware.js";
import routineController from "../controllers/routine.controller.js";

const router = Router();

router.post('/', verifyAuth, RoutineController.create);
router.get('/',verifyAuth, RoutineController.getAll);
router.get('/:id', verifyAuth, RoutineController.getOne);
router.put('/:id', verifyAuth, routineController.update);
router.delete('/:id', verifyAuth, RoutineController.delete);

export default router;
