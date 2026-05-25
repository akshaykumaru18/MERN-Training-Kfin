const {
  getDocumentsByClaim,
  getDocumentById,
} = require("../models/documentModel");
const { sendSuccess, sendNotFound } = require("../utility/responseHelper");
const { isDefined } = require("../utility/nullGuards");

function listDocuments(req, res) {
  const { claimId } = req.query;
  if (!claimId) {
    sendSuccess(res, []);
    return;
  }
  const docs = getDocumentsByClaim(claimId);
  const mapped = docs.map((d) => ({
    ...d,
    verificationStatus: isDefined(d.verifiedAt)
      ? "verified"
      : d.rejectedReason
        ? "rejected"
        : "pending",
  }));
  sendSuccess(res, mapped);
}

function getDocument(req, res) {
  const doc = getDocumentById(req.params.id);
  if (!doc) {
    sendNotFound(res, "Document");
    return;
  }
  sendSuccess(res, doc);
}

module.exports = { listDocuments, getDocument };
