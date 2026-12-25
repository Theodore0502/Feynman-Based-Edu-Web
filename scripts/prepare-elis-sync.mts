// Generate only. Run after data:export, against the locally verified REST snapshot.
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const before=JSON.parse(readFileSync("scratch/live.json","utf8"));
const ddl=readFileSync("supabase/migrations/20261114_create_persona_drill_questions.sql","utf8")
  .match(/CREATE TABLE IF NOT EXISTS public\.persona_drill_questions[\s\S]*?\);/)![0];
let sql=readFileSync("scratch/elis-import.sql","utf8");
sql=sql.replace("BEGIN;",`BEGIN;
SET LOCAL lock_timeout = '5s';
${ddl}
ALTER TABLE public.persona_drill_questions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.persona_drill_questions FROM anon, authenticated;
GRANT SELECT ON public.persona_drill_questions TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.persona_drill_questions TO service_role;
DROP POLICY IF EXISTS elis_drill_read ON public.persona_drill_questions;
CREATE POLICY elis_drill_read ON public.persona_drill_questions FOR SELECT TO anon, authenticated USING (true);`);
for (const table of ["academic_domains","academic_subjects","academic_topics"]) {
  const idx=sql.indexOf("INSERT INTO public."+table+" (");
  assert(idx>0);
  const cols=sql.slice(idx).split(")")[0].split("(")[1].split(",").filter(k=>k!=="id");
  const match=cols.map(k=>"d."+k+" IS NOT DISTINCT FROM b."+k).join(" AND ");
  const changed=cols.map(k=>"d."+k+" IS DISTINCT FROM n."+k).join(" OR ");
  const set=cols.map(k=>k+"=n."+k).join(",");
  const snapshot=JSON.stringify(before[table]).replaceAll("'","''");
  sql=sql.slice(0,idx)+`UPDATE public.${table} d SET ${set}
FROM jsonb_populate_recordset(NULL::public.${table}, '${snapshot}'::jsonb) b
JOIN incoming_${table} n USING(id)
WHERE d.id=b.id AND ${match} AND (${changed});
`+sql.slice(idx);
}
writeFileSync("scratch/elis-v2-sync.sql",sql);
