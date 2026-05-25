import { Router } from "express";
import { listPayouts } from "../controllers/payoutController";

export const payoutRouter = Router();

payoutRouter.get("/", listPayouts);
