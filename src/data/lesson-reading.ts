import { lessonNotes } from "./lesson-notes";
import type { CatalogTopic } from "../types/catalog.types";

// Supplemental reading by lesson, not a claim that the whole lesson has been verified.
const pg = "https://www.postgresql.org/docs/current/";
const python = "https://docs.python.org/3/";
const guides: Record<string,[string,string[]]> = {
  "cntt-ngon-ngu-lap-trinh-python": [python, [
    "tutorial/venv","reference/datamodel","tutorial/datastructures","tutorial/datastructures",
    "tutorial/controlflow","howto/functional","reference/compound_stmts","tutorial/classes",
    "tutorial/classes","reference/datamodel","tutorial/errors","tutorial/inputoutput",
    "library/re","library/asyncio","library/argparse"
  ]],
  "cntt-co-so-du-lieu": [pg, [
    "tutorial-concepts","","tutorial-concepts","ddl-constraints","","ddl","dml","tutorial-select",
    "tutorial-agg","tutorial-join","queries-with","","","tutorial-views","tutorial-transactions"
  ]],
  "co-so-du-lieu-sql": [pg, [
    "tutorial","ddl","dml","tutorial-select","queries-order","tutorial-agg","tutorial-join",
    "tutorial-views","","queries-with","tutorial-window","tutorial-transactions","indexes","ddl-rowsecurity","datatype-json"
  ]],
  "tri-tue-nhan-tao-machine-learning": ["https://scikit-learn.org/stable/", [
    "supervised_learning","modules/linear_model","modules/sgd","modules/linear_model","modules/model_evaluation",
    "modules/ensemble","modules/clustering","modules/decomposition","modules/neural_networks_supervised",
    "modules/learning_curve","","modules/model_evaluation"
  ]]
};
export function readingFor(t:CatalogTopic) {
  if (lessonNotes[t.id]) return lessonNotes[t.id].url;
  const guide=guides[t.subjectSlug ?? ""];
  const chapter=guide?.[1][(t.orderIndex ?? 0)-1];
  return chapter ? guide[0]+chapter+".html" : undefined;
}