import type { Request, Response } from "express";
import { getPayoutsByClaim } from "../models/payoutModel";
import { getClaimById } from "../models/claimModel";
const { sendSuccess, sendNotFound } = require("../utility/responseHelper");

/** PARTIALLY MIGRATED — tighten claim status check after Claim union exists */

export function listPayouts(req: Request, res: Response): void {
  const claimId = req.query.claimId as string | undefined;
  if (!claimId) {
    sendSuccess(res, []);
    return;
  }

  const claim = getClaimById(claimId);
  if (!claim) {
    sendNotFound(res, "Claim");
    return;
  }

  // TODO: narrow with isApprovedClaim; today relies on loose JS
  if (claim.status !== "approved") {
    sendSuccess(res, []);
    return;
  }

  sendSuccess(res, getPayoutsByClaim(claimId));
}
