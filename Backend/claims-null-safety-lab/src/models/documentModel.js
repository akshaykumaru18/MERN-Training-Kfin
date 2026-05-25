/** NOT MIGRATED — verification timestamps nullable */

const documents = [
  {
    documentId: "DOC001",
    claimId: "CLM001",
    type: "hospital_bill",
    fileName: "bill-april.pdf",
    uploadedAt: "2026-04-29T12:00:00Z",
    verifiedAt: null,
    rejectedReason: null,
  },
  {
    documentId: "DOC002",
    claimId: "CLM002",
    type: "police_report",
    fileName: "fir-scan.jpg",
    uploadedAt: "2026-05-03T15:00:00Z",
    verifiedAt: null,
    rejectedReason: null,
  },
  {
    documentId: "DOC003",
    claimId: "CLM004",
    type: "discharge_summary",
    fileName: "discharge.pdf",
    uploadedAt: "2026-03-16T10:00:00Z",
    verifiedAt: "2026-03-18T09:00:00Z",
    rejectedReason: null,
  },
  {
    documentId: "DOC004",
    claimId: "CLM001",
    type: "id_proof",
    fileName: "aadhaar.pdf",
    uploadedAt: "2026-04-30T08:00:00Z",
    verifiedAt: null,
    rejectedReason: "Image blurry — re-upload required",
  },
];

function getDocumentsByClaim(claimId) {
  return documents.filter((d) => d.claimId === claimId);
}

function getDocumentById(documentId) {
  return documents.find((d) => d.documentId === documentId);
}

function getVerifiedDocuments(claimId) {
  return documents.filter((d) => d.claimId === claimId && d.verifiedAt != null);
}

module.exports = {
  getDocumentsByClaim,
  getDocumentById,
  getVerifiedDocuments,
};
