import assert from "node:assert/strict";
import {lessonNotes} from "../src/data/lesson-notes";
import {buildLectureContent,findLectureData} from "../src/lib/services/lecture-content-builder";
import {readFileSync} from "node:fs";
import {INITIAL_PERSONA_DRILL_QUESTIONS as questions, getQuestionsByPersona} from "../src/data/persona-drill-questions.data";
import {upgradeDrills} from "../src/data/upgrade-drills";
import {getLecturesBySubjectSlug, getSubjectsByDomainSlug, THREE_TIER_DOMAINS as domains, THREE_TIER_LECTURES as lessons} from "../src/data/three-tier-curriculum.data";
import {legacyDrills as originals} from "../src/data/upgrade-drills";
const upgraded=upgradeDrills(originals);
assert.ok(upgraded.length >= 272);
assert.ok(upgraded.every((q,i)=>q.id===originals[i].id && JSON.stringify(q)!==JSON.stringify(originals[i])));
assert.deepEqual(upgradeDrills(upgraded),upgraded);
const edit={...originals[0],question:"Đã được giảng viên biên tập"};
assert.deepEqual(upgradeDrills([edit]),[edit]);
assert.deepEqual(upgradeDrills([]),[]);
for(const id of ["child_10yo","farmer","non_tech","investor"]){
  const rows=getQuestionsByPersona(id);
  assert.equal(rows.length,100);
  assert.equal(new Set(rows.map(r=>r.question)).size,100);
  assert.equal(new Set(rows.map(r=>r.difficulty)).size,3);
}
const reachable = new Set<string>();
for(const d of domains){
  const rows=getSubjectsByDomainSlug(d.slug).flatMap(s=>getLecturesBySubjectSlug(s.slug));
  assert.equal(rows.length,d.totalLectures);
  rows.forEach(t=>reachable.add(t.id));
}
assert.equal(reachable.size,lessons.length);
for(const lesson of lessons) {
  assert.equal(findLectureData(lesson.title,lesson.subjectSlug)?.id,lesson.id);
  const {sections,annotations}=buildLectureContent(lesson.id);
  for(const token of sections.flatMap(s=>s.tokens)){
    if(token.annotationId) assert.ok(annotations[token.annotationId]);
  }
  const note=lessonNotes[lesson.id];
  if(note) for(const term of lesson.requiredConcepts) assert.ok(note.definitions[term],term);
}
for(const q of questions){
  const plain=" "+q.question.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ")+" ";
  for(const term of q.criteria.bannedJargons) assert.ok(!plain.includes(" "+term.toLowerCase()+" "),q.id);
}
console.log("PASS: navigation, personas, cache upgrades, edits, deletions");
