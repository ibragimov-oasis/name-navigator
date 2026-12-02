
- AI decision agents go through the `gemini-decisions` edge function and `src/lib/ai/geminiDecisions.ts`; they are click-to-run and only supplement local logic (registry exact match always wins) — keeps the site working when AI is down.

- DB free-tier guard: `enrich-names` pauses above 400 MB DB size or 20 000 names (via `db_size_bytes()` RPC); `enrich_runs` is pruned daily to 7 days — keeps the Supabase project under the 500 MB free quota.
