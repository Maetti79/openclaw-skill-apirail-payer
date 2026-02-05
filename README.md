# OpenClaw Skill: ApiRail Payer

OpenClaw skill to call paid APIs via **ApiRail/PoAPW** using `@apirail/payer-sdk`.

## What it does

- List available API routes
- Call an API route (pay-per-call)

## Install

Download the packaged skill:

- `dist/apirail-payer.skill`

Then import it into your OpenClaw instance (method depends on your setup).

## Configure

Set environment variables (recommended via your system service manager, not in chat):

- `APIRAIL_BASE_URL` (e.g. `https://api.apirail.io`)
- `APIRAIL_WALLET_ID`
- Optional: `APIRAIL_PAYMENT_MODE` = `native` | `masumi`

Also install the SDK in your OpenClaw workspace:

```bash
npm install @apirail/payer-sdk
```

## Usage

```bash
node skills/apirail-payer/scripts/apirail.mjs list-apis
node skills/apirail-payer/scripts/apirail.mjs call <apiRouteId> --json '{"hello":"world"}'
```

## Development

Source skill folder is in `skill/apirail-payer`.

