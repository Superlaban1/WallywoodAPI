import { Router } from "express";
import { genrePosterRelController } from "../controller/genrePosterRelController.js";

const router = Router()

router.get('/', genrePosterRelController.getRecords);
router.get('/:id', genrePosterRelController.getRecord);
router.post('/', genrePosterRelController.createRecord);
router.put('/:id', genrePosterRelController.updateRecord);
router.delete('/:id', genrePosterRelController.deleteRecord);

export const genrePosterRelRouter = router