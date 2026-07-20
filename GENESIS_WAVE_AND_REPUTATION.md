# Genesis Wave & Reputation Phase — Draft Spec

Status: **Draft** — captured for review, not yet implemented.
Scope: developer-facing surface only (`bbud.dev` + `@bbud/cli`).
Non-goals: no tokenomics changes, no audit-corpus edits, no on-chain mint until cap + deadline are locked in code.

---

## 1. Guiding sentence

> **Contributors are investors of labor.**

This is the anchor line for the entire developer experience. It appears on `bbud.dev`, in the CLI banner, in the Genesis badge metadata, and in the Manifesto. It is not marketing copy — it is the operating rule: the protocol recognizes verified value (time, expertise, code, reviews, governance, documentation), and rewards it through reputation and, later, escrowed BBUD.

---

## 2. Genesis Wave 1 — the scarcity primitive

**Cap:** 50 wallets. **Genesis Wave 1 is permanently limited to 50 contributors; the cap and eligibility rules are immutable once the Genesis window opens.** The specific on-chain enforcement mechanism (counter, mint-authority lifecycle, etc.) will be designed and audited before launch.
**Window:** Opens on public launch of `bbud.dev`; closes on the earlier of (a) 50 verified Genesis contributors, or (b) N days after launch (exact N committed in code at launch).
**Implementation finalization:** The on-chain counter, mint-authority lifecycle, and any emergency governance path are implementation details that must be finalized and audited before the Genesis window opens. The 50-cap and eligibility rules themselves are immutable; only the technical finalization path is an implementation decision made before launch.

### Genesis eligibility (all four required)

1. **Wallet verified** — completed `bbud login` against `verify-wallet-signature` (already live).
2. **First Commit** — at least one accepted contribution (PR merged, bounty accepted, or reviewed doc patch) inside the Genesis window.
3. **Founder Era** — timestamp of first accepted contribution falls inside the Genesis window; recorded from server clock, not client.
4. **Genesis Contributor** — assigned automatically once the three above are satisfied and the cap has not been reached.

### Genesis Soulbound Badge

- **Non-transferable** SPL token (soulbound), minted once per wallet.
- **Mint authority self-burns** the moment the 50th badge is issued or the deadline passes — whichever comes first. This is the guarantee that later contributors, no matter how prolific, can never earn it.
- **Metadata pins:** wallet, ordinal (1–50), first-contribution tx/PR ref, window open/close timestamps, immutable IPFS pointer.
- Displayed permanently on the contributor's `bbud.dev/profile/<wallet>`.

### Why this matters

Value comes from **history, not money**. Years later, a contributor with 10× more commits still cannot become Genesis. That asymmetry is the whole point.

---

## 3. Reputation categories (verified value)

Reputation is multi-dimensional. A wallet can be strong in one axis and empty in another; the profile shows all axes.

| Axis | What counts | Source of truth |
|---|---|---|
| Code | Accepted PRs, bounties claimed | `verify-bounty` edge function |
| Reviews | Reviews on other contributors' PRs | Portal review log |
| Governance | Votes cast, proposals authored | On-chain vote records |
| Documentation | Accepted doc patches, evidence stubs | Portal doc-review log |
| Time | Days active, streak | Server-side activity log |
| Expertise | Domain tags earned through repeated accepted work | Derived, never self-assigned |

All axes feed the **Trust Score** already referenced in `bbud status` / `bbud profile`. Genesis is orthogonal — it is a *historical* badge, not a reputation score.

---

## 4. Developer experience — launch surface

The v1 developer experience is the four commands already scaffolded in `@bbud/cli`. If a developer can do these four things and build a public reputation, we have already shipped something valuable.

```
bbud login          # wallet-signature auth, session persisted
bbud bounty list    # discoverable, filterable, no login required to read
bbud submit         # submit work against a bounty
bbud profile        # public reputation view for any wallet
```

Everything else (`status`, `claim`, future `vote`, `review`) is additive.

### Launch order

1. `bbud login` — **done** (wired to `verify-wallet-signature`).
2. `bbud bounty list` — read-only endpoint on `api.bbud.eu`; no auth needed.
3. `bbud submit` — auth required; writes to portal, no on-chain action yet.
4. `bbud profile` — read-only; renders reputation axes + Genesis badge.
5. `bbud claim` — last, because it touches Anchor escrow (Cerebrum Vault).

---

## 5. What we deliberately do NOT ship in the Genesis phase

- No token distribution to Genesis wallets. The badge *is* the reward.
- No leaderboard gamification beyond the profile page.
- No public issue tracker on GitHub. GitHub stays a marketing funnel.
- No Discord-style chat surface. Governance and review happen in the portal.
- No retroactive Genesis assignments. If a wallet misses the window, it misses the window — permanently.

---

## 6. Locked founder decisions

1. **Deadline format:** N days from `bbud.dev` public launch (count starts at launch day; exact N committed in code).
2. **First-commit definition:** PR merge, accepted bounty submission, and accepted doc patch all count uniformly.
3. **Ordinal visibility:** Public `#1` through `#50` displayed on `bbud.dev/profile/<wallet>` and in badge metadata.
4. **Mint chain:** Devnet-first; promised mainnet re-mint at a future date.
5. **Cap enforcement:** On-chain counter in an Anchor program; the final mint-authority lifecycle and any emergency governance path will be finalized and audited before the Genesis window opens.

---

## 7. Next actionable step

Lock the Genesis parameters (cap = 50, N-day window, devnet-first mint, on-chain counter with a finalization mechanism) into a single PR that:

- Adds a `genesis` section to `~/.bbud/config.json` defaults.
- Adds `bbud profile` rendering of the Genesis badge slot (empty until earned).
- Reserves `bbud genesis status` as a read-only command showing `slots_remaining` and `window_closes_at`.
