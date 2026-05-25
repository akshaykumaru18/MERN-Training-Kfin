import type { Request, Response } from "express";
import {
  getAllPolicyholders,
  getPolicyholderById,
  getDisplayEmail,
} from "../models/policyholderModel";
import { getActivePoliciesByPolicyholder } from "../models/policyModel";
import { getOpenClaimsByPolicyholder } from "../models/claimModel";
const { sendSuccess, sendNotFound } = require("../utility/responseHelper");

/** MIGRATED — summary endpoint needs null-safe address + email */

export function listPolicyholders(_req: Request, res: Response): void {
  const publicView = getAllPolicyholders().map((p) => ({
    id: p.id,
    fullName: p.fullName,
    mobile: p.mobile,
    kycStatus: p.kycStatus,
    city: p.address?.city ?? null,
    contactEmail: getDisplayEmail(p),
  }));
  sendSuccess(res, publicView);
}

export function getPolicyholder(req: Request, res: Response): void {
  const holder = getPolicyholderById(req.params.id);
  if (!holder) {
    sendNotFound(res, "Policyholder");
    return;
  }
  sendSuccess(res, holder);
}

export function getPolicyholderSummary(req: Request, res: Response): void {
  const holder = getPolicyholderById(req.params.id);
  if (!holder) {
    sendNotFound(res, "Policyholder");
    return;
  }

  const policies = getActivePoliciesByPolicyholder(req.params.id);
  const openClaims = getOpenClaimsByPolicyholder(req.params.id);

  sendSuccess(res, {
    policyholder: {
      id: holder.id,
      fullName: holder.fullName,
      deceasedAt: holder.deceasedAt,
      hasAddress: holder.address !== null,
      pincode: holder.address?.pincode ?? null,
    },
    activePolicyCount: policies.length,
    openClaims,
  });
}
