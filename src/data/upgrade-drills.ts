import wording from "./legacy-drill-wording.json";
import legacy from "./legacy-drill-map.json";
import criteria from "./legacy-drill-criteria.json";
import { INITIAL_PERSONA_DRILL_QUESTIONS, type PersonaDrillQuestion } from "./persona-drill-questions.data";

const current = new Map(INITIAL_PERSONA_DRILL_QUESTIONS.map(q => [q.id, q]));
const v4 = new Map(INITIAL_PERSONA_DRILL_QUESTIONS.map(q => [
  q.id, { ...q, question: (wording as Record<string,string>)[q.id] ?? q.question, criteria: (criteria as Record<string, PersonaDrillQuestion["criteria"]>)[q.id] ?? q.criteria }
]));
export const legacyDrills = [
  ...Object.values(legacy).map(([source, delta]) => ({
    ...v4.get(String(source))!, ...Object(delta)
  } as PersonaDrillQuestion)),
  ...Array.from(new Set([...Object.keys(criteria), ...Object.keys(wording)])).map(id => v4.get(id)!)
];
const previous = new Set(legacyDrills.map(q => JSON.stringify(q)));

// Only replace rows still identical to a known seed, preserving all user edits.
export function upgradeDrills(rows: PersonaDrillQuestion[]): PersonaDrillQuestion[] {
  return rows.map(row => previous.has(JSON.stringify(row))
    ? current.get(row.id) ?? row : row);
}
