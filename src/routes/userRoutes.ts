import { Router } from "express";
import { authController } from "../controller/authController.js";
import { userController } from "../controller/userController.js";

const router = Router()

router.get('/', userController.getRecords);
router.get('/:id', userController.getRecord);
router.post('/', authController.authorize, authController.requireAdmin, userController.createRecord);
router.put('/:id', authController.authorize, authController.requireAdmin, userController.updateRecord);
router.delete('/:id', authController.authorize, authController.requireAdmin, userController.deleteRecord);

export const userRouter = router