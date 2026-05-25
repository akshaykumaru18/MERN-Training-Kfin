import { Router } from "express";
import {
  listPolicyholders,
  getPolicyholder,
  getPolicyholderSummary,
} from "../controllers/policyholderController";

export const policyholderRouter = Router();

policyholderRouter.get("/", listPolicyholders);
policyholderRouter.get("/:id/summary", getPolicyholderSummary);
policyholderRouter.get("/:id", getPolicyholder);
