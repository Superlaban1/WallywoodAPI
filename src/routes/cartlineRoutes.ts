import { Router } from "express";
import { cartlineController } from "../controller/cartlineController.js";

const router = Router()

router.get('/', cartlineController.getRecords);
router.get('/:id', cartlineController.getRecord);
router.post('/', cartlineController.createRecord);
router.put('/:id', cartlineController.updateRecord);
router.delete('/:id', cartlineController.deleteRecord);

export const cartlineRouter = router