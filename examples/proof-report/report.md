# Agent Learning Proof: demo-support

> **SYNTHETIC DEMO DATA -- not a customer measurement.** Outcomes were drawn by the tool from planted effects so this report can be shown before there is real data.

Function: **Customer support**. Occasion: one ticket. Success: resolved without reopen within 7 days, CSAT of at least 4/5, and no human takeover. Window: 7 days.

## Result

1 memory/memories HELP; 1 HURT; 1 show no measurable effect.

## Can this be trusted?

**Sound.** Nothing in the assignment record undermines the comparison below.

2400 of 2400 assignment(s) have a recorded outcome. Only those enter the comparison.

- **[OK] Both arms are observed at a similar rate (100.0% injected, 100.0% withheld; p=1).**
  Dropping unresolved occasions is unbiased when the two arms lose them equally, which is what this measures.
- **[OK] Reporting schedule not checkable.**
  This log does not carry an assignment time and a resolution time for every row, so how long each occasion was watched is unknown. The attrition check still reads the totals; only the timing does not.
- **[OK] Withheld share is 49.9%, consistent with the configured 50.0% (p=0.951).**
- **[OK] One randomization throughout.**
- **[OK] One retrieval configuration throughout.**
- **[OK] Every (lesson, occasion) sits in exactly one arm.**
- **[OK] All 3 lesson(s) held the same text throughout.**
- **[OK] 1673 of 2400 recorded occasions succeeded.**
- **[OK] No retrieval scores recorded, so eligibility strength cannot be assessed.**
  Assignments logged before retrieval evidence was recorded carry no relevance score. Newer assignments will carry one; this check reports on those.
- **[OK] No lesson is absorbing a disproportionate share of occasions.**

_Checked here: attrition, arm balance, mid-run re-randomization, conflicting arms, whether the lesson text held still, and whether the outcome varies at all. NOT checkable here: whether an agent used a lesson it was told to withhold. That leaves no trace in the record and biases the effect toward zero -- it is honoured by the client or not at all._

## What each memory did

| Memory | Verdict | Effect | 95% CI | Injected | Withheld |
|---|---|---|---|---|---|
| `demo-harmful-memory` | **HURTS** | -26.3% | [-42.8%, -8.6%] | 401 | 399 |
| `demo-helpful-memory` | **HELPS** | +25.0% | [+12.1%, +36.5%] | 394 | 406 |
| `demo-neutral-memory` | **NO_MEASURABLE_EFFECT** | +0.7% | [-15.4%, +16.9%] | 407 | 393 |

_Intervals are anytime-valid: they stay valid however often the run was looked at, which is why they are wider than a single look at a finished run would give._

## Harmful memories

These made outcomes WORSE: `demo-harmful-memory`. The store's policy is `inform`, so they are still being delivered: `unimem retrieval --on-harm withdraw` stops that.

Over the measured window they cost about **105 occasions**, 95% interval 34 to 172. That is what stopping them gives back; it is measured, not forecast, and it is not billed.

## Value delivered

**-7 occasions** went differently because of this memory, over the measured window (95% CI -124 to +110).

Computed from 2 memory/memories whose causal effect is established. 1 contributed nothing, listed below with why.

_Counting every measured memory rather than only the ones that cleared significance gives -4 occasions. The figure above selects on the same data it reports, which biases its magnitude away from zero; this one does not, and is not billable because it includes effects the experiment did not establish. The gap between them is what that selection is worth._

**Whole-policy comparison:** -0.3% (95% CI -10.3% to +9.6%) across 1,202 occasions that received a memory against 1,198 that received none -- -4 occasions.

_Every occasion counts once here, whatever number of memories it received, which is what makes this addable when the per-memory figures are not. It attributes nothing to an individual memory._

| Memory | Verdict | Injected | Effect | Occasions | Counted |
|---|---|---:|---:|---:|---|
| `demo-harmful-memory` | HURTS | 401 | -26.3% | -105 | yes |
| `demo-helpful-memory` | HELPS | 394 | +25.0% | +98 | yes |
| `demo-neutral-memory` | NO_MEASURABLE_EFFECT | 407 | +0.7% | +3 | no |

Why the others contributed nothing:

- `demo-neutral-memory` — measured, and the effect is indistinguishable from zero -- so its contribution is zero, which is a result rather than an omission.

> Memories measured as HURTING are **subtracted above, not dropped**. A value figure that sums only the winners is a brochure; this product's claim is that it will tell you when its own memory is making things worse, and a number that quietly excludes those retracts the claim.

## Pre-registration

Registered before the run and run as registered.

- fingerprint `4e384ecb401a9a7c373a6c208a6ee1fb9bbeb40a7fd31abbffdea1778057bd9f`

## Ledger and signature

No ledger: nothing is billable here (no agreed value per occasion, an unreadable experiment, or nothing established).

Ledger root `1d8041199d906bc4e6ac2c2a07d08e98720e7000c13bc6d95773e40dfd4c43b6`
Data digest `30421de075f578f649f092b5724abf9b5ccfe6d3d042bd79fb35ea911f5aa1e1`

Signed by the issuer over the whole record, including the ledger root, the data digest and the pre-registration fingerprint (HMAC-SHA256, org `demo-support`, 2027-01-01T12:32:13.829679+00:00).

## Check it yourself

`proof.json` is this report in machine-readable form and `assignments.csv` is one row per arm decision, including those that never got an outcome. Run:

    unimem proof verify <this directory> [--key-file KEY]

It recomputes the audit, every estimate and the value arithmetic from the CSV alone, and checks the digest, the ledger chain, the pre-registration fingerprint and the signature. The digest rule is in `unimem/raw_export.py` and is short enough to reimplement in any language.

## What this does not show

This report does not show that the agent honoured a memory it was told to withhold (that leaves no trace and biases the effect toward zero), that outcomes were reported honestly, or that the registration predates the data beyond what the assignment log's own timestamps say. A signature authenticates who issued this package, not that the issuer was honest about what it ran; that is what the raw data and `unimem proof verify` are for.
