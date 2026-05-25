/**
 * NOT MIGRATED — contains deliberate unsafe patterns for students to fix.
 */
const {
  getAllClaims,
  getClaimById,
  getClaimsByPolicy,
  getClaimsByPolicyAndStatus,
} = require("../models/claimModel");
const { getSettlementDetails, formatClaimHeader } = require("../services/claimService");
const {
  sendSuccess,
  sendNotFound,
  sendInvalidState,
} = require("../utility/responseHelper");

function listClaims(req, res) {
  const { policyId, status } = req.query;
  let data;
  if (policyId && status) {
    data = getClaimsByPolicyAndStatus(policyId, status);
  } else if (policyId) {
    data = getClaimsByPolicy(policyId);
  } else {
    data = getAllClaims();
  }
  sendSuccess(res, data);
}

function getClaim(req, res) {
  const claim = getClaimById(req.params.id);
  if (!claim) {
    sendNotFound(res, "Claim");
    return;
  }
  sendSuccess(res, formatClaimHeader(claim));
}

function getClaimSettlement(req, res) {
  const claim = getClaimById(req.params.id);
  if (!claim) {
    sendNotFound(res, "Claim");
    return;
  }

  // BAD: non-null assertion — remove when migrating
  const details = getSettlementDetails(req.params.id);
  if (!details) {
    sendInvalidState(res, "Settlement only available for approved claims");
    return;
  }

  sendSuccess(res, details);
}

module.exports = { listClaims, getClaim, getClaimSettlement };
