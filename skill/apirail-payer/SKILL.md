---
name: apirail-payer
description: Use the apirail pay-per-call gateway from OpenClaw. Use when Dennis wants to call a paid API via ApiRail/PoAPW, list available API routes, or run `apirail call` / `apirail list-apis` using the @apirail/payer-sdk.
---

# ApiRail Payer Skill

This skill provides a small CLI wrapper around `@apirail/payer-sdk`.

## Setup (one-time)

Set these env vars (recommended via launchctl, not by pasting secrets):

- `APIRAIL_BASE_URL` (e.g. `https://api.apirail.io`)
- `APIRAIL_WALLET_ID` (payer wallet id in ApiRail)
- Optional: `APIRAIL_PAYMENT_MODE` = `native` or `masumi` (default: `native`)

Install the SDK (once):

```bash
cd /Users/dennismittmann/.openclaw/workspace
npm install @apirail/payer-sdk
```

## Commands

### List APIs

```bash
node skills/apirail-payer/scripts/apirail.mjs list-apis
```

### Call an API route (with payment)

```bash
node skills/apirail-payer/scripts/apirail.mjs call <apiRouteId> --json '{"hello":"world"}'
```

## Output conventions

- `list-apis` prints a compact table-like list (id, method, name, basePrice)
- `call` prints JSON (full result object)

## Notes

- For automation, prefer piping JSON.
- If payment is required (HTTP 402), the SDK may settle and retry depending on PoAPW config; see payer SDK behavior.

## Resources

If you need endpoint semantics, read:
- `references/endpoints.md`
