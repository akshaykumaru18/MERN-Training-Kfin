/** NOT MIGRATED — discriminated union by `product`; nullable nominee / preExisting */

const policies = [
  {
    policyId: "POL001",
    policyholderId: "PH001",
    product: "term",
    status: "active",
    premiumAnnual: 18500,
    startDate: "2024-01-15",
    sumAssured: 10000000,
    nominee: "Priya Sharma",
    importedAt: null,
  },
  {
    policyId: "POL002",
    policyholderId: "PH001",
    product: "health",
    status: "active",
    premiumAnnual: 42000,
    startDate: "2023-06-01",
    members: 4,
    preExisting: false,
    importedAt: undefined,
  },
  {
    policyId: "POL003",
    policyholderId: "PH002",
    product: "motor",
    status: "active",
    premiumAnnual: 12000,
    startDate: "2025-03-10",
    vehicleReg: "WB06AB1234",
    idv: 850000,
    importedAt: "2025-03-09T18:00:00Z",
  },
  {
    policyId: "POL004",
    policyholderId: "PH003",
    product: "term",
    status: "lapsed",
    premiumAnnual: 9000,
    startDate: "2022-08-20",
    sumAssured: 2500000,
    nominee: null,
    importedAt: null,
  },
  {
    policyId: "POL005",
    policyholderId: "PH004",
    product: "health",
    status: "cancelled",
    premiumAnnual: 0,
    startDate: "2020-01-01",
    members: 1,
    preExisting: null,
    importedAt: null,
  },
];

function getAllPolicies() {
  return policies;
}

function getPolicyById(policyId) {
  return policies.find((p) => p.policyId === policyId);
}

function getPoliciesByPolicyholder(policyholderId) {
  return policies.filter((p) => p.policyholderId === policyholderId);
}

function getActivePoliciesByPolicyholder(policyholderId) {
  return policies.filter(
    (p) => p.policyholderId === policyholderId && p.status === "active"
  );
}

module.exports = {
  getAllPolicies,
  getPolicyById,
  getPoliciesByPolicyholder,
  getActivePoliciesByPolicyholder,
};
