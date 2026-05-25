/**
 * STARTER TYPES — advanced migration lab (null safety + unions).
 * Students: complete Policy, Claim, Document, Payout; add branded IDs and guards.
 */

/** Branded IDs — use at boundaries; avoid passing raw strings between domains */
export type PolicyholderId = string & { readonly __brand: "PolicyholderId" };
export type PolicyId = string & { readonly __brand: "PolicyId" };
export type ClaimId = string & { readonly __brand: "ClaimId" };

export type Address = {
  line1: string;
  line2: string | null;
  city: string;
  pincode: string;
};

export interface Policyholder {
  id: PolicyholderId;
  fullName: string;
  /** Legacy CRM: null when not captured; undefined when not yet synced */
  email: string | null | undefined;
  mobile: string;
  nationalId: string;
  kycStatus: "verified" | "pending" | "rejected";
  address: Address | null;
  deceasedAt: string | null;
}

// TODO: Policy = TermPolicy | HealthPolicy | MotorPolicy (discriminant: product)
// TODO: Claim = DraftClaim | SubmittedClaim | ApprovedClaim | RejectedClaim (discriminant: status)
// TODO: Document, Payout with nullable verification / failure fields

export type ApiSuccess<T> = {
  success: true;
  data: T;
};

export type ApiError = {
  success: false;
  message: string;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;
