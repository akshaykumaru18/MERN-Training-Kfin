/**
 * NOT MIGRATED — business logic that must narrow Claim unions and handle null settlement.
 * Students: claimService.ts + use nullGuards; no `!` or unchecked property access.
 */
const { getClaimById } = require("../models/claimModel");
const { getTotalPaidForClaim } = require("../models/payoutModel");
const { getVerifiedDocuments } = require("../models/documentModel");

function getSettlementDetails(claimId) {
  const claim = getClaimById(claimId);
  if (!claim) {
    return null;
  }

  // INTENTIONALLY UNSAFE — breaks under strictNullChecks
  if (claim.status !== "approved") {
    return null;
  }

  const paid = getTotalPaidForClaim(claimId);
  const docs = getVerifiedDocuments(claimId);

  return {
    claimId: claim.claimId,
    settlementAmount: claim.settlementAmount,
    approvedAt: claim.approvedAt,
    totalPaid: paid,
    verifiedDocumentCount: docs.length,
    outstanding: claim.settlementAmount - paid,
  };
}

function formatClaimHeader(claim) {
  const adjuster = claim.assignedAdjusterId;
  return {
    id: claim.claimId,
    status: claim.status,
    adjusterLabel: adjuster ? `Adjuster ${adjuster}` : "Unassigned",
    // Students: only expose settlementAmount when status is approved (narrow first)
    previewAmount: claim.settlementAmount ?? claim.estimatedLoss,
  };
}

module.exports = {
  getSettlementDetails,
  formatClaimHeader,
};
