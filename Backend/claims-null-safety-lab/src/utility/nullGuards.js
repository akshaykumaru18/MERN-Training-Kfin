/** NOT MIGRATED — convert to nullGuards.ts with proper type predicates */

function isDefined(value) {
  return value !== undefined && value !== null;
}

function isApprovedClaim(claim) {
  return claim && claim.status === "approved";
}

function isTermPolicy(policy) {
  return policy && policy.product === "term";
}

function assertApproved(claim) {
  if (!isApprovedClaim(claim)) {
    throw new Error("Claim is not approved");
  }
  return claim;
}

module.exports = {
  isDefined,
  isApprovedClaim,
  isTermPolicy,
  assertApproved,
};
