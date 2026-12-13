import { Router } from "express";
import * as tagController from "./../controllers/tag";
import { authenticated } from "../middlewares/auth";

export const tagRoutes = Router();

tagRoutes.get("/", tagController.getAll);

tagRoutes.post("/", authenticated, tagController.create);
