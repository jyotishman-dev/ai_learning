# L5-middleware-and-human-approval — Middleware and Human Approval

Controlling the agent loop with middleware (retry, summarization), and asking a human before a risky tool runs. This is the pattern for approving an invoice before the agent creates it.

## Files (read in this order)
- `01-middleware.ts` — originally `src/middleware_control_agent_loop/index.ts`
- `02-human-approval.ts` — originally `src/human_approval/index.ts`

## Run
From the `bookstore-agent` folder: `bunx tsx src/L5-middleware-and-human-approval/<file>.ts`

## Notes
Write 2-3 lines here in your own words: what this level does, and where it will be used in invoice_ai / Billore.
