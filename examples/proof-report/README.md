# Proof report — a complete, verifiable sample

This directory is a full proof package exactly as a pilot customer receives one:
the report a champion forwards internally, plus every raw row needed to recompute
it independently. It is synthetic — the outcomes were drawn from planted effects
so the report can be shown before real data exists, and every artifact says so.

## What is here

- `index.html` — the report itself, self-contained, no external assets. Open it
  in a browser. This is the artifact: verdicts per memory, the integrity audit,
  the evidence chain.
- `report.md` — the same content as plain text.
- `proof.json` — the machine-readable record: pre-registered design, per-memory
  estimates, verdicts, integrity checks, the signature.
- `assignments.csv` — every raw (lesson, occasion, arm, outcome) row the report
  was computed from.
- `demo-issuer.key` — the signing key for this demo package. **Publishing a key
  is correct here and only here**: it is a throwaway demo key with nothing to
  protect, and publishing it lets you check the signature yourself. Customer keys
  are generated per deployment and never leave the customer.

## Verify it instead of trusting it

```bash
unimem proof verify examples/proof-report --key-file examples/proof-report/demo-issuer.key
```

Every check should pass: the digests match the raw rows, the estimates recompute
from those rows, the pre-registered design matches its fingerprint, the ledger
chain is unbroken, and the signature validates against the published key. Without
the key, every check except the signature still runs.

## Generate your own in about a minute

```bash
unimem init --function support --dest ./mem
unimem proof demo support --dest ./mem        # synthetic data, real machinery
unimem proof report --dest ./mem --key-file mem/memory/.origin-key
```

The same machinery, pointed at real outcomes your agents already log, is the
12-week pilot. The report your customer success review receives at the end has
exactly this shape — with your queue's name on it and nothing synthetic in it.
