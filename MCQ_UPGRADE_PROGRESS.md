# MCQ Upgrade Progress — COMPLETE (code), pending local build + SQL run

## Done
- [x] supabase/mcq_upgrade.sql (additive, idempotent; run after mcq_exams.sql)
- [x] app/lib/mcq.ts (TYPE_LABEL, fmtDur, forbidden error text)
- [x] app/mcq/ExamClient.tsx (type filter, mark-for-review, clear answer, save status, keyboard, report, history)
- [x] app/admin/mcq/McqAdmin.tsx (exam types, topics, question bank tab, add-from-bank, per-question stats)

## Not done / needs you
- Sandbox has no network: `npm install` hangs, so `npm run build` was NOT run here. Typecheck was done with tsc against stub React types (0 errors).
- Run `supabase/mcq_upgrade.sql` in Supabase SQL Editor, then `npm install && npm run build` locally.
- SQL could not be executed here (no Postgres); test it on a staging project first.
