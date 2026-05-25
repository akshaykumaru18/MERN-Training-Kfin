const {
  getAllPolicies,
  getPolicyById,
  getPoliciesByPolicyholder,
} = require("../models/policyModel");
const { sendSuccess, sendNotFound } = require("../utility/responseHelper");
const { isTermPolicy } = require("../utility/nullGuards");

function listPolicies(req, res) {
  const { policyholderId } = req.query;
  const data = policyholderId
    ? getPoliciesByPolicyholder(policyholderId)
    : getAllPolicies();
  sendSuccess(res, data);
}

function getPolicy(req, res) {
  const policy = getPolicyById(req.params.id);
  if (!policy) {
    sendNotFound(res, "Policy");
    return;
  }

  const extra = {};
  if (isTermPolicy(policy)) {
    extra.nomineeDisplay = policy.nominee || "Not nominated";
    extra.sumAssured = policy.sumAssured;
  }

  sendSuccess(res, { ...policy, ...extra });
}

module.exports = { listPolicies, getPolicy };
