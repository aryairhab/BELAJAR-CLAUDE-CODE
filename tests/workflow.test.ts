import { describe, expect, it } from "vitest";
import { applyAction, assetActions, rentalActions, type AssetState } from "../src/lib/workflow";

const base: AssetState = { verificationStatus: "submitted", agreementStatus: "not_started", pickupStatus: "not_scheduled", listingStatus: "not_listed" };
const ids = (s: AssetState) => assetActions(s).map((a) => a.id);

describe("rental workflow", () => {
  it("never offers payment before customer approval", () => {
    for (const st of ["submitted", "under_review", "awaiting_customer_confirmation", "confirmed", "preparing", "dispatched", "inspection_pending"] as const) {
      expect(rentalActions(st).some((a) => a.set.status === "payment_pending" || a.set.status === "paid")).toBe(false);
    }
  });
  it("offers payment_pending only from approved_by_customer, and paid only from payment_pending", () => {
    expect(rentalActions("approved_by_customer").map((a) => a.set.status)).toContain("payment_pending");
    expect(rentalActions("payment_pending").map((a) => a.set.status)).toContain("paid");
    expect(rentalActions("approved_by_customer").map((a) => a.set.status)).not.toContain("paid");
  });
  it("handles inspection mismatch by returning to preparing, with a required note", () => {
    const a = rentalActions("inspection_pending").find((x) => x.id === "mismatch_replace")!;
    expect(a.set.status).toBe("preparing");
    expect(applyAction({}, [a], a.id, "").ok).toBe(false);
    expect(applyAction({}, [a], a.id, "Warna tidak sesuai").ok).toBe(true);
  });
  it("allows cancellation only before the rental is active; terminal states have no actions", () => {
    expect(rentalActions("confirmed").some((a) => a.id === "cancel")).toBe(true);
    expect(rentalActions("active").some((a) => a.id === "cancel")).toBe(false);
    expect(rentalActions("completed")).toEqual([]);
    expect(rentalActions("cancelled")).toEqual([]);
  });
  it("rejects unknown actions", () => {
    expect(applyAction({}, rentalActions("submitted"), "to_paid", "x").ok).toBe(false);
  });
});

describe("asset workflow", () => {
  it("preliminary approval is not final: agreement/pickup/listing are locked", () => {
    for (const v of ["submitted", "preliminary_review", "initially_approved", "inspection_scheduled", "needs_repair", "rejected"] as const) {
      const out = ids({ ...base, verificationStatus: v });
      expect(out.some((i) => i.startsWith("a_") || i.startsWith("p_") || i.startsWith("l_"))).toBe(false);
    }
  });
  it("walks the owner journey in order", () => {
    expect(ids(base)).toContain("v_prelim");
    expect(ids({ ...base, verificationStatus: "initially_approved" })).toContain("v_schedule");
    const ok = { ...base, verificationStatus: "approved" as const };
    expect(ids(ok)).toContain("a_pending");
    expect(ids(ok)).not.toContain("p_sched");
    const signed = { ...ok, agreementStatus: "signed" as const };
    expect(ids(signed)).toContain("p_sched");
    expect(ids(signed)).not.toContain("l_draft");
    expect(ids({ ...signed, pickupStatus: "collected" })).toContain("l_draft");
  });
  it("needs_repair requires a note and records owner consent when approved", () => {
    const repair = assetActions({ ...base, verificationStatus: "needs_repair" }).find((a) => a.id === "v_approve")!;
    const r = applyAction({}, [repair], "v_approve", "Pemilik setuju perbaikan");
    expect(r.ok && r.patch.ownerConsentForRepair).toBe(true);
  });
  it("lets admin reject until final approval, with a note", () => {
    expect(ids({ ...base, verificationStatus: "inspection_scheduled" })).toContain("v_reject");
    expect(ids({ ...base, verificationStatus: "approved" })).not.toContain("v_reject");
    expect(applyAction({}, assetActions(base), "v_reject", "").ok).toBe(false);
  });
});
