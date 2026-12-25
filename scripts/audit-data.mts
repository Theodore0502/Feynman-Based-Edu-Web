import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import {
  THREE_TIER_DOMAINS as domains, THREE_TIER_SUBJECTS as subjects,
  THREE_TIER_DOMAIN_SUBJECTS as links, THREE_TIER_LECTURES as lessons
} from "../src/data/three-tier-curriculum.data";
import { INITIAL_PERSONA_DRILL_QUESTIONS as questions } from "../src/data/persona-drill-questions.data";
import { GRAPH_NODES as nodes, GRAPH_EDGES as edges } from "../src/data/knowledge-graph.data";
import { getLecturesBySubjectSlug, getSubjectsByDomainSlug } from "../src/data/three-tier-curriculum.data";
import { isDeepStrictEqual } from "node:util";

const seed: {topics: {id:string,title:string}[]} = JSON.parse(readFileSync("supabase/seed_data.json", "utf8"));
const titles = new Map<string,string>(seed.topics.map(({id,title}) => [id,title]));
const norm = (s:string) => s.normalize("NFC").trim().replace(/\s+/g," ").toLowerCase();
function duplicates<T>(rows:T[], key:(r:T)=>string) {
  const groups = new Map<string,number[]>();
  rows.forEach((r,i)=>{
    const k=key(r);
    if (!groups.has(k)) groups.set(k,[]);
    groups.get(k)!.push(i);
  });
  return [...groups.values()].filter(g=>g.length>1).map(g=>g.map(i=>rows[i]));
}
const domainIds = new Set(domains.map(d=>d.id));
const subjectIds = new Set(subjects.map(s=>s.id));
const ids = new Set(nodes.map(n=>n.id));
const visited = new Set<string>(), active = new Set<string>(), cycles = new Set<string>();
function visit(id:string) {
  if(active.has(id)) { cycles.add(id); return; }
  if(visited.has(id)) return;
  active.add(id);
  edges.filter(e=>e.source===id && e.relationType==="PREREQUISITE").forEach(e=>visit(e.target));
  active.delete(id);
  visited.add(id);
}
ids.forEach(visit);
const errors = {
  seedMismatch: isDeepStrictEqual(seed,{domains,subjects,domain_subjects:links,topics:lessons}) ? [] : ["supabase/seed_data.json"],
  graphCycles:[...cycles],
  invalidEdges:edges.filter(e=>!ids.has(e.source)||!ids.has(e.target)||e.target===e.source),
  repeatedEdges:duplicates(edges,e=>JSON.stringify([e.source,e.target,e.relationType])),
  repeatedNodes:duplicates(nodes,n=>n.id),
  invalidDomains:domains.filter(d=>getSubjectsByDomainSlug(d.slug).length!==d.subjectCount).map(d=>d.id),
  invalidSubjects:subjects.filter(s=>!s.topicCount||getLecturesBySubjectSlug(s.slug).length!==s.topicCount).map(s=>s.id),
  invalidLessons:lessons.filter(t=>!t.title.trim()||!t.summary?.trim()||!t.requiredConcepts?.length||
    !subjects.some(s=>s.id===t.subjectId&&s.slug===t.subjectSlug&&s.name===t.subjectName)||
    t.status!=="NOT_STARTED"||t.activeSessionId!=null||t.highestClarityScore!=null).map(t=>t.id),
  invalidDrills:questions.filter(q=>!q.question.trim()||!q.criteria.rubricGuide.trim()||!q.criteria.requiredAnalogy.trim()||q.timeLimitSeconds<=0).map(q=>q.id),
  badLinks: links.filter(x=>!domainIds.has(x.domain_id)||!subjectIds.has(x.subject_id)),
  repeatedLinks: duplicates(links,x=>JSON.stringify([x.domain_id,x.subject_id])),
  missingSubject: lessons.filter(t=>!subjectIds.has(t.subjectId)).map(t=>t.id),
  duplicateKeys: Object.fromEntries(Object.entries({domains,subjects,lessons,questions}).map(([name,rows])=>{
    const keys = rows as {id:string,slug?:string}[];
    return [name,["id",...(name==="questions"?[]:["slug"])].flatMap(k=>
      duplicates(keys,r=>k==='id'?r.id:r.slug??'').map(g=>[k,k==='id'?g[0].id:g[0].slug]))];
  }).filter(([,groups])=>groups.length))
};
const review = {
  unlinked: subjects.filter(s=>!links.some(x=>x.subject_id===s.id && domainIds.has(x.domain_id)))
    .map(s=>({id:s.id,name:s.name,lessons:lessons.filter(t=>t.subjectId===s.id).map(t=>t.id)})),
  repeatedNames: duplicates(subjects,s=>norm(s.name)).map(g=>g.map(s=>s.id)),
  placeholders: lessons.filter(t=>/chuyên đề nâng cao\s*#/iu.test(t.title)).map(t=>t.id),
  titleChanges: lessons.filter(t=>titles.has(t.id)&&titles.get(t.id)!==t.title)
    .map(t=>({id:t.id,current:t.title,seed:titles.get(t.id)})),
  repeatedText: duplicates(questions,q=>JSON.stringify([q.personaId,norm(q.question)])).map(g=>g.map(q=>q.id)),
  repeatedRecords: duplicates(questions,({id,createdAt,updatedAt,...row})=>JSON.stringify(row)).map(g=>g.map(q=>q.id))
};
const counts = {domains:domains.length,subjects:subjects.length,links:links.length,lessons:lessons.length,questions:questions.length,nodes:nodes.length,edges:edges.length};
mkdirSync("reports",{recursive:true});
writeFileSync("reports/elis-audit-local.json",JSON.stringify({counts,errors,review},null,2)+"\n");
console.log(counts,errors);
for(const [key,rows] of Object.entries(review)) console.log(key,rows.length);
if(Object.values(errors).some(v=>Object.keys(v).length)||Object.values(review).some(rows=>rows.length)) process.exitCode=1;
