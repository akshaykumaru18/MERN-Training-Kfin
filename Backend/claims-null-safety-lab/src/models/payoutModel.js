/** NOT MIGRATED — payouts exist only for approved claims; failureReason nullable */

const payouts = [
  {
    payoutId: "PAY001",
    claimId: "CLM004",
    amount: 72000,
    mode: "neft",
    beneficiaryAccount: "XXXX1234",
    initiatedAt: "2026-04-02T10:00:00Z",
    completedAt: "2026-04-03T11:30:00Z",
    failureReason: null,
  },
  {
    payoutId: "PAY002",
    claimId: "CLM004",
    amount: 5000,
    mode: "upi",
    beneficiaryAccount: null,
    initiatedAt: "2026-04-05T09:00:00Z",
    completedAt: null,
    failureReason: "UPI handle not registered",
  },
];

function getPayoutsByClaim(claimId) {
  return payouts.filter((p) => p.claimId === claimId);
}

function getPayoutById(payoutId) {
  return payouts.find((p) => p.payoutId === payoutId);
}

function getTotalPaidForClaim(claimId) {
  return payouts
    .filter((p) => p.claimId === claimId && p.completedAt != null)
    .reduce((sum, p) => sum + p.amount, 0);
}

module.exports = {
  getPayoutsByClaim,
  getPayoutById,
  getTotalPaidForClaim,
};
