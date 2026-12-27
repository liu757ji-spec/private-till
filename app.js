// Private Till — prototype core (simulation, no real funds, no AnomaPay SDK call yet)
// Merchant receipts stay private to the public; the merchant reconciles exactly;
// an auditor receives a scoped disclosure packet that proves a period total
// without seeing the customer list.

export function cents(amount) {
  return Math.round(Number(amount) * 100);
}
export function fmt(c) {
  return (c / 100).toFixed(2);
}

// Deterministic demo hash (FNV-1a 64-bit via BigInt) standing in for a
// shielded-resource commitment. Production: AnomaPay ARM commitment.
export function commitment(receipt) {
  const s = [receipt.id, receipt.amountCents, receipt.currency, receipt.salt].join("|");
  let h = 1469598103934665603n;
  for (let i = 0; i < s.length; i++) {
    h ^= BigInt(s.charCodeAt(i));
    h = (h * 1099511628211n) & ((1n << 64n) - 1n);
  }
  return "cm_" + h.toString(16).padStart(16, "0");
}

export function makeReceipt({ id, amount, currency = "USDT", memo = "", salt }) {
  const r = { id, amountCents: cents(amount), currency, memo, salt: salt || ("s_" + id) };
  r.commitment = commitment(r);
  return r;
}

// What a public chain observer sees: commitments only. No amounts, no customers.
export function publicView(receipts) {
  return receipts.map((r) => ({ commitment: r.commitment, currency: r.currency }));
}

// Merchant reconciliation against the shop ledger (ProfitRecon rule: diff must be 0.00).
export function reconcile(receipts, ledgerTotal) {
  const received = receipts.reduce((a, r) => a + r.amountCents, 0);
  const expected = cents(ledgerTotal);
  return {
    received: fmt(received),
    expected: fmt(expected),
    diff: fmt(received - expected),
    ok: received === expected,
    count: receipts.length,
  };
}

// Scoped disclosure: auditor can verify each disclosed receipt against its
// public commitment and check the period total — nothing else is revealed.
export function disclosurePacket(receipts, period) {
  return {
    period,
    currency: receipts[0]?.currency || "USDT",
    total: fmt(receipts.reduce((a, r) => a + r.amountCents, 0)),
    items: receipts.map((r) => ({
      id: r.id, amount: fmt(r.amountCents), salt: r.salt, commitment: r.commitment,
    })),
  };
}

export function verifyPacket(packet) {
  const errors = [];
  let sum = 0;
  for (const it of packet.items) {
    const r = makeReceipt({ id: it.id, amount: it.amount, currency: packet.currency, salt: it.salt });
    if (r.commitment !== it.commitment) errors.push(`commitment mismatch: ${it.id}`);
    sum += r.amountCents;
  }
  if (fmt(sum) !== packet.total) errors.push(`total mismatch: ${fmt(sum)} != ${packet.total}`);
  return { ok: errors.length === 0, errors, verifiedTotal: fmt(sum) };
}

export const SAMPLE = [
  { id: "INV-1001", amount: "49.00", memo: "Profit dashboard pilot" },
  { id: "INV-1002", amount: "35.00", memo: "CSV cleanup" },
  { id: "INV-1003", amount: "29.00", memo: "Shopify import pack" },
  { id: "INV-1004", amount: "80.00", memo: "Landing page" },
];
export const SAMPLE_LEDGER_TOTAL = "193.00";
