# Private Till — private merchant receipts, auditable books

**BNB Chain Privacy Hackathon · AnomaPay track ("Onchain Privacy Made Easy", $10,000)**
Deadline: 2027-01-15 23:59 UTC · Team: Ji Builds (Qi Guo)

## The problem, in merchant language

A small shop that accepts crypto today publishes its revenue to the world:
every payment amount, every customer, every slow week — visible to
competitors forever. So merchants either refuse crypto or accept a public
ledger of their business. Privacy tools exist, but they speak "shielded
resources", not "till".

## What Private Till does

1. **Customer pays shielded USDT** to the shop's AnomaPay Pay Address on
   BNB Smart Chain. Sender, amount and recipient stay hidden inside the
   shielded pool (per AnomaPay privacy guarantees; shield/unshield
   boundaries remain visible, and we say so in the UI).
2. **Public view = commitments only.** Anyone can see that payments
   happened; nobody can see amounts, memos or customers.
3. **Merchant reconciles exactly.** Receipts are matched against the shop
   ledger with the ProfitRecon rule: the difference must be **0.00**, or
   the exception is flagged — privacy never becomes an excuse for messy books.
4. **Auditor gets a scoped disclosure packet.** For a chosen period the
   merchant exports item amounts + salts that verify against the public
   commitments and sum to the declared total. The accountant proves the
   month without ever seeing the customer list. Tampering with any amount
   breaks verification (tested).

Privacy ≠ tax exemption: the packet is built for reporting, not hiding
from authorities.

## Run the prototype

```bash
node test.mjs          # 6/6 tests: no public leak, 0.00 diff, tamper caught
python3 -m http.server # then open index.html
```

Zero dependencies. Sample data is fictional (4 invoices, 193.00 USDT).

## Honest status

This is a **working simulation of the merchant layer**, not a live
AnomaPay integration. Commitments here are a demo hash standing in for
AnomaPay ARM resource commitments. Production path, per AnomaPay docs:
`@anomaorg/anoma-app-sdk` + Heliax-issued backend/indexer/Envio access
for shielded sends on BSC (USDT/USDC supported); proving service sees
witness metadata and cannot steal funds — disclosed to users in-app.
We will not fake a shielded transfer we cannot execute.

## Why it fits the track

AnomaPay asks for privacy made *easier to use or understand*, welcoming
LLM-assisted and non-code entries. Private Till translates shielded
payments into the three questions every merchant actually asks: *What can
people see? Do my books balance? What do I show my accountant?* — each
answered on one screen.

AI disclosure: built with LLM assistance; all claims above are limited to
what the code and tests demonstrate.
