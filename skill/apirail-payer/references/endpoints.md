# ApiRail / PoAPW endpoints (payer-side)

This skill uses `@apirail/payer-sdk`, which calls the PoAPW/ApiRail server endpoints.

Typical endpoints:
- `GET /api/routes` (list available APIs)
- `POST /api/proxy/execute` (execute a paid call)
- `GET /api/balances/:walletId`
- `POST /api/cardano/settle-balance`

Masumi mode:
- `POST /start_job`
- `GET /status?job_id=...`
- `GET /availability`
- `POST /masumi/payment-confirmed`
