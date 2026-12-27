import assert from "node:assert";
import { makeReceipt, publicView, reconcile, disclosurePacket, verifyPacket, SAMPLE, SAMPLE_LEDGER_TOTAL } from "./app.js";

const receipts = SAMPLE.map(makeReceipt);

// 1. Public view leaks no amounts or memos
const pub = JSON.stringify(publicView(receipts));
assert(!pub.includes("49") && !pub.includes("pilot"), "public view must hide amount/memo");

// 2. Reconciliation diff is exactly 0.00
const rec = reconcile(receipts, SAMPLE_LEDGER_TOTAL);
assert.equal(rec.diff, "0.00");
assert.equal(rec.ok, true);
assert.equal(rec.count, 4);

// 3. Wrong ledger total is caught
assert.equal(reconcile(receipts, "190.00").ok, false);

// 4. Auditor packet verifies against public commitments
const packet = disclosurePacket(receipts, "2026-12");
const v = verifyPacket(packet);
assert.equal(v.ok, true);
assert.equal(v.verifiedTotal, "193.00");

// 5. Tampered amount in packet is caught
const bad = structuredClone(packet);
bad.items[0].amount = "59.00";
assert.equal(verifyPacket(bad).ok, false);

// 6. Commitments are stable and distinct
assert.equal(makeReceipt(SAMPLE[0]).commitment, receipts[0].commitment);
assert.equal(new Set(receipts.map((r) => r.commitment)).size, 4);

console.log("6/6 tests passed; reconciled", rec.received, "USDT diff", rec.diff);
