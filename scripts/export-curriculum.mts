import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { INITIAL_PERSONA_DRILL_QUESTIONS as questions } from "../src/data/persona-drill-questions.data";
const seed = JSON.parse(readFileSync("supabase/seed_data.json","utf8"));
import {legacyDrills as oldQuestions} from "../src/data/upgrade-drills";
const sql = ["BEGIN;", "SET LOCAL standard_conforming_strings = on;"];
const quote = (v: unknown) => typeof v==="number" || typeof v==="boolean" ? String(v)
  : "'"+(typeof v==="string"?v:JSON.stringify(v)).replaceAll("'","''")+"'";
const drill = "id persona_id persona_name topic question criteria difficulty time_limit_seconds";
function stage(table:string,fields:string,rows:Record<string,unknown>[],name=table) {
  const cols = fields.split(" ");
  const tuples = rows.map(row=>"("+cols.map(c=>{
    const v = row[c] ?? row[c.replace(/_([a-z])/g,(_,s)=>s.toUpperCase())];
    if(v==null) throw Error(table+"."+c);
    return quote(v);
  }).join(",")+")");
  sql.push(`CREATE TEMP TABLE incoming_${name} ON COMMIT DROP AS SELECT ${cols} FROM public.${table} WITH NO DATA;
INSERT INTO incoming_${name} VALUES ${tuples.join(",\n")};`);
}
stage("persona_drill_questions",drill,oldQuestions,"legacy");
for(const [table,fields,rows] of [
  ["academic_domains","id slug name description icon_name color color_hex accent_bg order_index",seed.domains],
  ["academic_subjects","id slug name description difficulty_level order_index",seed.subjects],
  ["domain_subjects","domain_id subject_id is_core order_index",seed.domain_subjects],
  ["academic_topics","id subject_id title slug summary difficulty_level order_index estimated_reading_minutes required_concepts",seed.topics],
  ["persona_drill_questions",drill,questions]
] as const) {
  stage(table,fields,rows);
  const key = table==="domain_subjects"?"domain_id,subject_id":"id";
  const cols=fields.split(" ");
  const same = cols.map(c=>"d."+c+" IS NOT DISTINCT FROM i."+c).join(" AND ");
  if(table==="persona_drill_questions") {
    sql.push(`UPDATE public.persona_drill_questions d SET
      ${cols.slice(1).map(c=>c+"=n."+c).join(",")},updated_at=now()
      FROM incoming_legacy i JOIN incoming_persona_drill_questions n USING(id)
      WHERE ${same};`);
  }
  sql.push(`INSERT INTO public.${table} (${cols}) SELECT * FROM incoming_${table} ON CONFLICT (${key}) DO NOTHING;
DO $$ BEGIN
  IF EXISTS(SELECT FROM incoming_${table} i JOIN public.${table} d USING(${key}) WHERE NOT (${same})) THEN
    RAISE EXCEPTION 'Conflicting data in ${table}. Review before importing.';
  END IF;
END $$;`);
}
sql.push(`CREATE UNIQUE INDEX IF NOT EXISTS elis_drill_persona_question
ON public.persona_drill_questions (persona_id, lower(btrim(regexp_replace(question, '[[:space:]]+', ' ', 'g'))));
CREATE UNIQUE INDEX IF NOT EXISTS elis_academic_topic_slug ON public.academic_topics(slug);
COMMIT;`);
mkdirSync("scratch",{recursive:true});
writeFileSync("scratch/elis-import.sql",sql.join("\n")+"\n");
