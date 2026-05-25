import type { Policyholder, PolicyholderId } from "../types";

/** MIGRATED — reference for nullable / optional fields */
const policyholders: Policyholder[] = [
  {
    id: "PH001" as PolicyholderId,
    fullName: "Rahul Sharma",
    email: "rahul@kfintech.demo",
    mobile: "9876500001",
    nationalId: "ABCDE1234F",
    kycStatus: "verified",
    address: {
      line1: "12 MG Road",
      line2: null,
      city: "Bengaluru",
      pincode: "560001",
    },
    deceasedAt: null,
  },
  {
    id: "PH002" as PolicyholderId,
    fullName: "Anjali Verma",
    email: null,
    mobile: "9876500002",
    nationalId: "FGHIJ5678K",
    kycStatus: "verified",
    address: {
      line1: "88 Park Street",
      line2: "Apt 4B",
      city: "Kolkata",
      pincode: "700016",
    },
    deceasedAt: null,
  },
  {
    id: "PH003" as PolicyholderId,
    fullName: "Vikram Patel",
    email: undefined,
    mobile: "9876500003",
    nationalId: "LMNOP9012Q",
    kycStatus: "pending",
    address: null,
    deceasedAt: null,
  },
  {
    id: "PH004" as PolicyholderId,
    fullName: "Meera Iyer",
    email: "meera@kfintech.demo",
    mobile: "9876500004",
    nationalId: "QRSTU3456V",
    kycStatus: "verified",
    address: null,
    deceasedAt: "2025-11-02T00:00:00Z",
  },
];

export function getAllPolicyholders(): Policyholder[] {
  return policyholders;
}

export function getPolicyholderById(id: string): Policyholder | undefined {
  return policyholders.find((p) => p.id === id);
}

export function getDisplayEmail(holder: Policyholder): string | null {
  if (holder.email === undefined || holder.email === null) {
    return null;
  }
  return holder.email;
}
