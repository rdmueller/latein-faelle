// The logic of KarteZiehen.vue: a Latin sentence with one marked word group. The learner opens a drawer (chooses the
// case) and draws a card (chooses the function). A task is one sentence of the block's list; the answer holds the
// case and the card. Pure functions, which the build tests over fixed seeds and every task number.
import { fallVon, kartenVon, karteVon } from "./Schubladen.ts";
import type { Fall, Karte } from "./Schubladen.ts";

/** A message for one wrong choice: a case id or a card id. */
export interface Falsch {
  wahl: string;
  /** What does not fit, with the rule and an example of another sentence; ends with a question, never the solution. */
  message: string;
}

/** One sentence. */
export interface Aufgabe {
  /** The words before the marked group (may be empty). */
  vor: string;
  /** The marked word group. */
  markiert: string;
  /** The words after it, with the full stop. */
  nach: string;
  /** Meanings of words the learner may not know, shown below the sentence. */
  glosse?: string;
  /** The right case (id of src/data/faelle.yaml). */
  fall: string;
  /** The right card (id of src/data/karten.yaml). */
  karte: string;
  falsch?: Falsch[];
  /** The rule, for a wrong choice without its own message. */
  regel: string;
  /** The German sentence, shown with the card once the answer is right. */
  deutsch: string;
}

export interface Texte {
  /** The question of step 1, with {wort}: "1. Öffne die Schublade: In welchem Fall steht {wort}?" */
  schublade: string;
  /** The question of step 2, with {wort}. */
  karte: string;
  /** Step 2 before a drawer is open. */
  zuerst: string;
  /** The state for screen readers, with {fall} and {karte}. */
  stand: string;
  /** Nothing chosen yet. */
  offen: string;
  /** How to use it with the keyboard. */
  tastatur: string;
  /** The message when the learner checks before choosing both. */
  ohne: string;
  /** The label before the translation shown when right. */
  deutsch: string;
  /** The beginning of a message for a wrong case or card, with {wort}. */
  schau: string;
}

export interface Props {
  faelle: Fall[];
  karten: Karte[];
  bis: number;
  tasks: Aufgabe[];
  texte: Texte;
}

export interface Answer {
  fall: string;
  karte: string;
}

/** The task of a task number: the block's sentences in turn. */
export function generate(seed: number, props: Pick<Props, "tasks">): Aufgabe {
  const n = props.tasks.length;
  const i = (((Math.trunc(seed) - 1) % n) + n) % n;
  const task = props.tasks[i] ?? props.tasks[0];
  if (!task) throw new Error("KarteZiehen braucht mindestens eine Aufgabe.");
  return task;
}

/** The drawers to choose from: the cases that hold at least one card up to `bis`. */
export function faelleZurWahl(props: Pick<Props, "faelle" | "karten" | "bis">): Fall[] {
  return props.faelle.filter((f) => kartenVon(props.karten, f.id, props.bis).length > 0);
}

/** The cards of an open drawer. */
export function kartenZurWahl(props: Pick<Props, "karten" | "bis">, fall: string | undefined): Karte[] {
  return fall === undefined ? [] : kartenVon(props.karten, fall, props.bis);
}

export function check(task: Aufgabe, answer: Answer | undefined): boolean {
  return !!answer && answer.fall === task.fall && answer.karte === task.karte;
}

export function solution(task: Aufgabe): Answer {
  return { fall: task.fall, karte: task.karte };
}

/** A wrong answer: the first typical wrong choice, else another case. */
export function wrong(task: Aufgabe): Answer {
  const typisch = task.falsch?.[0];
  if (typisch) {
    return typisch.wahl.includes("-")
      ? { fall: typisch.wahl.split("-")[0] ?? task.fall, karte: typisch.wahl }
      : { fall: typisch.wahl, karte: "?" };
  }
  return { fall: task.fall === "nom" ? "akk" : "nom", karte: "?" };
}

const rein = (text: string) => text.replace(/[.,!?;:]+$/, "");

const fuellen = (text: string, werte: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => werte[k] ?? "");

/** The message for a wrong answer: the task's own message for the chosen card or case, else its rule. */
export function reason(
  task: Aufgabe,
  answer: Answer | undefined,
  props?: Pick<Props, "texte">,
  _lang?: string,
): string | undefined {
  if (!answer || check(task, answer)) return undefined;
  // The most specific message first: for the chosen card, then (with a wrong case) for the chosen case.
  const wahlen = answer.fall !== task.fall ? [answer.karte, answer.fall] : [answer.karte];
  const eigene = wahlen.map((w) => task.falsch?.find((f) => f.wahl === w)).find(Boolean);
  const anfang = props ? fuellen(props.texte.schau, { wort: rein(task.markiert) }) + " " : "";
  return `${anfang}${eigene?.message ?? task.regel}`;
}

/** The message when "Prüfen" comes before both choices. */
export function unanswered(props: Pick<Props, "texte">, _lang?: string): string {
  return props.texte.ohne;
}

/** The sentence as text, the marked group in square brackets. */
export const satz = (task: Aufgabe) =>
  [task.vor, `[${task.markiert}]`, task.nach]
    .filter((t) => t !== "")
    .join(" ")
    .replace(" .", ".");

/** The task as a learner sees it, and its solution. */
export function describe(task: Aufgabe, props: Pick<Props, "faelle" | "karten" | "bis">, _lang: string) {
  const karte = karteVon(props.karten, task.karte);
  const fall = fallVon(props.faelle, task.fall);
  const faelle = faelleZurWahl(props)
    .map((f) => f.name)
    .join(", ");
  const glosse = task.glosse ? ` (${task.glosse})` : "";
  return {
    task: `${satz(task)}${glosse} – In welchem Fall steht die Wortgruppe in eckigen Klammern (zur Wahl: ${faelle}), und welche Aufgabe hat sie im Satz?`,
    solution: `${fall.name}, Karte „${karte.name}“ (${karte.frage}). ${task.deutsch}`,
  };
}

/** The task once, for the tutor. */
export function template(_props: unknown, _lang: string): string {
  return "Satz: {Satz} – Fall und Aufgabe der Wortgruppe in eckigen Klammern";
}

export function params(task: Aufgabe, _props: unknown, _lang: string): Record<string, string> {
  return { Satz: satz(task) };
}

/** Per about.mistakes the answer it gives: the task's first typical wrong choice. */
export function mistakes(task: Aufgabe, _props?: unknown): (Answer | undefined)[] {
  return [task.falsch && task.falsch.length > 0 ? wrong(task) : undefined];
}

export function show(answer: Answer, _task: Aufgabe, props: Pick<Props, "faelle" | "karten">, _lang?: string): string {
  const fall = props.faelle.find((f) => f.id === answer?.fall)?.name ?? "?";
  const karte = props.karten.find((k) => k.id === answer?.karte)?.name ?? "?";
  return `${fall}, ${karte}`;
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Ein lateinischer Satz, eine Wortgruppe ist markiert. Das Kind öffnet eine Schublade (wählt den Fall) und zieht eine Karte (wählt die Aufgabe, die der Fall hier im Satz hat), dann drückt es „Prüfen“.",
  answer: "Ein Fall und eine Funktionskarte dieses Falls.",
  correct:
    "Richtig, wenn der Fall stimmt (an der Endung, bei mehrdeutigen Endungen am Satz) und die Karte die Frage beantwortet, die der Satz an die Wortgruppe stellt (Wessen? Wem? Für wen? Wozu? Wohin? Wo? Womit? Weshalb? Woher? Wann?).",
  mistakes: [
    "Die typische Verwechslung der Aufgabe, etwa -ae oder -ī als Nominativ Plural statt Genitiv gelesen, ein Dativ immer als „Wem?“ oder ein Ablativ immer als „mit“.",
  ],
};
