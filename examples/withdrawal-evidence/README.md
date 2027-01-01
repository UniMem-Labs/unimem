# Withdrawal evidence — a public, inspectable example

This directory contains real output artifacts from `unimem demo`, committed so you
can inspect the full evidence chain of a memory being withdrawn **without running
anything**. Every byte here is reproducible:

```bash
unimem demo --keep ./demo-store
```

The demo is synthetic by design — memories are planted with known effects so the
measurement can be checked against ground truth. That is the point: you can verify
that the system detects what was actually planted.

## The story in five files

### 1. The experiment is configured before anything is measured

`experiment.json` — written before the first occasion runs:

```json
{"detect": 0.1, "note": "unimem demo", "rate": 0.5, "salt": "demo-7", ...}
```

`rate: 0.5` means every memory is withheld on a random half of the occasions where
it would otherwise be delivered. The `salt` makes assignments deterministic and
auditable — anyone with the salt can recompute which occasions were holdouts.

### 2. Every delivery decision is logged at decision time

`holdout_log.sample.jsonl` — 8 of 3,000 entries. One line per lesson per occasion:

```json
{"occasion_id": "ticket-00000", "lesson": "verify-owner", "injected": false,
 "rate": 0.5, "salt": "demo-7", "rank": 1, "revision": "sha256:6d7c6400b7ee012b",
 "scorer": "external", "context": "support"}
```

`injected: false` means this memory was deliberately withheld on this occasion.
The decision is logged **when it is made**, not after outcomes are known — this is
what makes the measurement a randomized comparison rather than a narrative.

### 3. Outcomes arrive later, pinned to the occasion

`occasion_outcomes.sample.jsonl` — 8 of 1,000 entries:

```json
{"occasion_id": "ticket-00000", "succeeded": true, "at": "..."}
```

Late outcomes are evidence receipts pinned to the original experiment occasion.
Because assignment was fixed in step 2, a late outcome cannot retroactively change
which arm it belongs to.

### 4. The verdicts: measured against ground truth

Across the 1,000 simulated occasions (three planted memories, known effects):

| memory             | planted | measured | 95% interval    | verdict   |
| ------------------ | ------- | -------- | --------------- | --------- |
| verify-owner       | +20%    | +20%     | [+4%, +35%]     | HELPS     |
| retry-429          | +0%     | +1%      | [-15%, +17%]    | NO_MEASURABLE_EFFECT |
| legacy-refund-api  | -20%    | -23%     | [-38%, -7%]     | HURTS     |

`legacy-refund-api` measured negative with an interval excluding zero. In the demo
the planted harm and the measured harm agree — which is what the synthetic setup is
for.

### 5. The withdrawal is a signed, hash-chained record

`lineage.jsonl` — the complete lineage log for this run:

```json
{"record": {"kind": "taint", "id": "legacy-refund-api",
  "reason": "randomized evidence: harm withdrawal",
  "recorded_at": "2026-12-30T15:08:34.905357+00:00"},
 "principal": "local", "organization": "local-store", "authority": "operator",
 "digest": "a0bac67d...", "signature": "8a4b5336..."}
```

From this point, retrieval governance (`retrieval.json`, `harm_policy: withdraw`)
means the memory is never delivered again. The withdrawal is not a deleted row — it
is an affirmative, auditable act: what was withdrawn, why, by whose authority, and
when.

### 6. Everything is anchored in a transparency log

`transparency-leaves.sample.jsonl` + `transparency-heads.jsonl` — all 2,001 events
of the run are appended to a hash-chained transparency log whose head commits to a
`root_hash` over the full tree:

```json
{"record": {"tree_size": 2001,
  "root_hash": "027b588aa6ef813e7d9305131fd7c3ff5dea78d151c5b500f179865ab08b31ea",
  "log_id": "local-store", ...}, "digest": "c905c698...", "signature": "e769f9b0..."}
```

Retroactively editing any holdout decision, outcome, or withdrawal record breaks
the chain. This is the same construction certificate-transparency logs use, applied
to agent memory governance.

## What this example does and does not show

- It **does** show: the mechanism end to end — randomized assignment, logged at
  decision time; outcomes pinned to occasions; verdicts with intervals; automatic
  withdrawal with a signed receipt; a tamper-evident log over all of it.
- It **does not** show: harm measurement on real production traffic. The occasions
  here are simulated. For live measurement against real ticket outcomes, see the
  pilot connectors (Zendesk, Intercom, GitHub) in `docs/pilot/`.

## Files

| file                              | contents                                             |
| --------------------------------- | ---------------------------------------------------- |
| `experiment.json`                 | experiment configuration (complete)                  |
| `holdout_log.sample.jsonl`        | first 8 of 3,000 assignment decisions                |
| `occasion_outcomes.sample.jsonl`  | first 8 of 1,000 outcome receipts                    |
| `transparency-leaves.sample.jsonl`| first 4 of 2,001 transparency-log leaves             |
| `transparency-heads.jsonl`        | signed log head committing to the full tree (complete) |
| `lineage.jsonl`                   | the signed withdrawal record (complete)              |
| `retrieval.json`                  | retrieval governance configuration (complete)        |

Reproduce: `unimem demo --keep ./demo-store` — then compare `demo-store/memory/`
against these files. Entry counts, structure, and the per-memory verdicts will match;
exact timestamps, hashes, and measured values vary slightly per run (the
simulation is stochastic; the planted effects are not).
