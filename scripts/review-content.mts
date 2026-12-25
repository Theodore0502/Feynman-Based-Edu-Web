import {readingFor} from "../src/data/lesson-reading";
import {lessonNotes} from "../src/data/lesson-notes";
import {writeFileSync,mkdirSync} from "node:fs";
import {THREE_TIER_LECTURES as lessons} from "../src/data/three-tier-curriculum.data";
import {INITIAL_PERSONA_DRILL_QUESTIONS as drills} from "../src/data/persona-drill-questions.data";
import {GRAPH_NODES as nodes,GRAPH_EDGES as edges} from "../src/data/knowledge-graph.data";
import {buildLectureContent,findLectureData} from "../src/lib/services/lecture-content-builder";
const findings:string[][]=[];
const add=(kind:string,id:string,detail:string)=>findings.push([kind,id,detail]);
let total=0, generic=0, all=0;
for(const t of lessons){
  for(const key of ["id","slug","title"] as const)
    if(findLectureData(t[key], t.subjectSlug)?.id!==t.id)add("lookup-"+key,t.id,t[key]);
  const {annotations}=buildLectureContent(t.id);
  const terms=Object.entries(annotations).filter(([id])=>id.startsWith("concept-")).map(([,v])=>v);
  const fallback=terms.filter(v=>!v.plainMeaning || v.plainMeaning.includes("Mắt xích quan trọng giúp hệ thống"));
  total+=terms.length;generic+=fallback.length;
  if(fallback.length===terms.length&&terms.length){all++;add("all-missing-or-generic",t.id,t.title)}
  if(terms.length!==t.requiredConcepts?.length)add("count-mismatch",t.id,t.title);
  for(const term of t.requiredConcepts??[]){
    if(term.length>=35&&[t.title,t.summary??""].some(x=>x.startsWith(term)&&/[\p{L}\p{N}]$/u.test(term)&&/^[\p{L}\p{N}]/u.test(x.slice(term.length))))add("cut-word",t.id,term);
    if(term.split("(").length!==term.split(")").length)add("parentheses",t.id,term);
  }
}
for(const d of drills){
 const overlap=d.criteria.bannedJargons.filter(w=>(" "+d.question.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ")+" ").includes(" "+w.toLowerCase()+" "));
 if(overlap.length)add("prompt-overlap",d.id,overlap.join(", ")+" — "+d.question);
}
for(const n of nodes)if(!edges.some(e=>e.source===n.id||e.target===n.id))add("isolated",n.id,n.label);
const counts:Record<string,number>={};
for(const [k] of findings)counts[k]=(counts[k]??0)+1;
console.log({total,generic,all,counts,reading:lessons.filter(t=>readingFor(t)).length,withSources:lessons.filter(t=>lessonNotes[t.id]?.url).length});
mkdirSync("reports",{recursive:true});
writeFileSync("reports/content-check.csv","\uFEFF"+[["type","id","detail"],...findings].map(row=>row.map(v=>'"'+v.replaceAll('"','""')+'"').join(",")).join("\r\n"));