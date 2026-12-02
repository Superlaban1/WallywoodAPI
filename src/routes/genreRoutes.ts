import { Router } from "express";
import { authController } from "../controller/authController.js";
import { genreController } from "../controller/genreController.js";

const router = Router()

router.get('/', genreController.getRecords);
router.get('/:id', genreController.getRecord);
router.post('/', authController.authorize, authController.requireAdmin, genreController.createRecord);
router.put('/:id', authController.authorize, authController.requireAdmin, genreController.updateRecord);
router.delete('/:id', authController.authorize, authController.requireAdmin, genreController.deleteRecord);

export const genreRouter = router