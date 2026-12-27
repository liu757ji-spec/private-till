# HackQuest submission copy — Private Till (AnomaPay track)

**Project name:** Private Till — private merchant receipts, auditable books

**One-liner:** Customers pay shielded USDT via AnomaPay on BNB Smart Chain;
the public sees commitments, not your revenue; your books still reconcile
to 0.00 and your accountant gets a scoped proof instead of your customer list.

**Problem:** Accepting crypto today means publishing your revenue, customers
and slow weeks to competitors forever. Merchants refuse crypto, or accept a
public ledger of their business.

**Solution:** A merchant till on AnomaPay shielded payments with three views —
public (commitments only), merchant (exact reconciliation, diff must be
0.00), auditor (period disclosure packet that verifies against public
commitments; tampering breaks it). Privacy for the business, proof for the books.

**How AnomaPay is used:** Shielded USDT/USDC transfers to the shop's Pay
Address on BSC hide sender/amount/recipient inside the pool; shield/unshield
boundaries and proving-service metadata visibility are disclosed honestly in
the UI. Prototype simulates the merchant layer with demo commitments;
production integration uses @anomaorg/anoma-app-sdk once Heliax backend/
indexer access is issued — we do not fake shielded transfers.

**Demo:** https://private-till.netlify.app · **Code:** [GitHub repo URL — package ready: private-till-repo.zip]
**Video pitch:** [≤3 min: public view → reconcile 0.00 → auditor packet → tamper caught]
**X post:** https://x.com/Carluo8/status/2136973878832554271

**AI disclosure:** LLM-assisted build (track explicitly welcomes it); sample
data fictional; no real funds moved.

## Checklist before 2027-01-15 23:59 UTC
- [ ] Public GitHub repo (liu757ji-spec) pushed
- [x] Static demo deployed: https://private-till.netlify.app (verified live 2026-12-26)
- [x] X post published: https://x.com/Carluo8/status/2136973878832554271
- [ ] Video pitch recorded + uploaded (AI voiceover, screen demo)
- [ ] HackQuest form: codebase + app + X post + video links, AnomaPay track selected
- [ ] (Stretch) Request Heliax backend/indexer access; if granted, wire real shielded send on BSC testnet/mainnet small amount
