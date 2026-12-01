// src/routes/authRouter.ts
import { Router } from "express";
import { authController } from "../controller/authController.js";
import { userController } from "../controller/userController.js";


const routes = Router();

routes.post("/login", authController.authenticate);
routes.get("/authorize", authController.authorize, userController.getRecords);

export const authRouter = routes;