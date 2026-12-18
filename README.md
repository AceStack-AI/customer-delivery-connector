# Customer Delivery Connector

This integration replays synthetic import events for two customer accounts. It maps legacy and current pickup records into a common worklist, records processing receipts, and exposes an operator report over a fixed time window. The fixture has no personal information.

```sh
npm ci
npm start
npm run report
npm test
```

Requires Node.js 22 or later and Git. View the default report at `http://127.0.0.1:4196/report`. Use the CLI report to inspect the counts, current worklist and errors returned for the same tenant and time period.

| Layer | Relevant source |
| --- | --- |
| Import adapter | `src/adapter/legacy.mjs`, `src/adapter/current.mjs`, `src/adapter/normalize.mjs` |
| Replay and reconciliation | `src/app/importer.mjs`, `src/app/reconcile.mjs`, `src/domain/` |
| Receipt and worklist | `src/storage/receipts.mjs`, `src/app/operator.mjs` |
| Interfaces | `src/cli.mjs`, `src/server.mjs`, `src/web/reports.mjs` |

Open the pinned exercise at [AceStack AI](https://acestack.ai/repository-interview). Keep tenant isolation and preserve the customer-visible receipt interface. Explain how you would verify the repair in a pilot.

## Challenge · Keep old and new pickup feeds compatible

The customer is rolling out v2 in batches. Some v2 producers still send a flat `trackingRef`. Others send a structured `tracking.id` and may repeat the flat value while migrating. Either one is valid. When both are present they must agree. For pairs `pickupId/id`, `site/branchCode`, and `pickupTime/scheduledAt`, preserve agreeing aliases and reject conflicts. Keep legacy v1 clients working. Expose invalid records in the operator error queue and show how duplicate events affect pilot acceptance.
