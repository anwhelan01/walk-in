# Security

Walk-In is an operator’s field kit. Jobs live in the browser. There is no user database.

## API key

`XAI_API_KEY` is server-only. It must never be:

- prefixed with `VITE_`
- written into client bundles
- committed
- logged

Calls in `src/lib/ai.ts` are user-initiated, token-capped, and time-bounded. Dry-runs and diagnoses fall back to the street kit if the model is slow or missing.

## Data

Do not persist personal or clinical data from a real shop into a shared store. The desk is local. If you fork this into a hosted multi-user app, add accounts and scope every row by the verified user — do not ship world-writable client records of patients, matters, or invoices.

## Reports

Open a private GitHub security advisory on this repository, or email the maintainer via the GitHub profile.
