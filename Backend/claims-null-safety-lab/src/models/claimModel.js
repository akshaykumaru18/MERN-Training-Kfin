/** NOT MIGRATED — lifecycle discriminant `status`; settlement only on approved */

const claims = [
  {
    claimId: "CLM001",
    policyId: "POL002",
    status: "draft",
    incidentDate: "2026-04-28",
    description: "Hospitalization — planned surgery",
    estimatedLoss: 180000,
    submittedAt: null,
    assignedAdjusterId: null,
    settlementAmount: null,
    approvedAt: null,
    reason: null,
    rejectedAt: null,
  },
  {
    claimId: "CLM002",
    policyId: "POL003",
    status: "submitted",
    incidentDate: "2026-05-02",
    description: "Rear bumper damage — third party",
    estimatedLoss: 45000,
    submittedAt: "2026-05-03T11:00:00Z",
    assignedAdjusterId: null,
    settlementAmount: null,
    approvedAt: null,
    reason: null,
    rejectedAt: null,
  },
  {
    claimId: "CLM003",
    policyId: "POL001",
    status: "submitted",
    incidentDate: "2026-05-10",
    description: "Critical illness rider review",
    estimatedLoss: 500000,
    submittedAt: "2026-05-11T09:30:00Z",
    assignedAdjusterId: "ADJ007",
    settlementAmount: null,
    approvedAt: null,
    reason: null,
    rejectedAt: null,
  },
  {
    claimId: "CLM004",
    policyId: "POL002",
    status: "approved",
    incidentDate: "2026-03-15",
    description: "Day-care procedure — approved full cover",
    estimatedLoss: 75000,
    submittedAt: "2026-03-16T08:00:00Z",
    assignedAdjusterId: "ADJ003",
    settlementAmount: 72000,
    approvedAt: "2026-04-01T14:00:00Z",
    reason: null,
    rejectedAt: null,
  },
  {
    claimId: "CLM005",
    policyId: "POL004",
    status: "rejected",
    incidentDate: "2026-02-01",
    description: "Claim on lapsed policy",
    estimatedLoss: 100000,
    submittedAt: "2026-02-02T10:00:00Z",
    assignedAdjusterId: "ADJ001",
    settlementAmount: null,
    approvedAt: null,
    reason: "Policy lapsed before incident date",
    rejectedAt: "2026-02-20T16:00:00Z",
  },
];

function getAllClaims() {
  return claims;
}

function getClaimById(claimId) {
  return claims.find((c) => c.claimId === claimId);
}

function getClaimsByPolicy(policyId) {
  return claims.filter((c) => c.policyId === policyId);
}

function getClaimsByPolicyAndStatus(policyId, status) {
  return claims.filter((c) => c.policyId === policyId && c.status === status);
}

function getOpenClaimsByPolicyholder(policyholderId) {
  const { getPoliciesByPolicyholder } = require("./policyModel");
  const policyIds = getPoliciesByPolicyholder(policyholderId).map((p) => p.policyId);
  return claims.filter(
    (c) =>
      policyIds.includes(c.policyId) &&
      (c.status === "draft" || c.status === "submitted")
  );
}

module.exports = {
  getAllClaims,
  getClaimById,
  getClaimsByPolicy,
  getClaimsByPolicyAndStatus,
  getOpenClaimsByPolicyholder,
};
