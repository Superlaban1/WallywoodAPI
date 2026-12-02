import { Router } from "express";
import { authController } from "../controller/authController.js";
import { posterController } from "../controller/posterController.js";

const router = Router()

router.get('/', posterController.getRecords);
router.get('/:id', posterController.getRecord);
router.post('/', authController.authorize, authController.requireAdmin, posterController.createRecord);
router.put('/:id', authController.authorize, authController.requireAdmin, posterController.updateRecord);
router.delete('/:id', authController.authorize, authController.requireAdmin, posterController.deleteRecord);

export const posterRouter = router