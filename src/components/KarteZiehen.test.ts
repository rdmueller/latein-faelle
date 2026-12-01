import { expect, test } from "vite-plus/test";
import {
  check,
  describe,
  faelleZurWahl,
  generate,
  kartenZurWahl,
  mistakes,
  params,
  reason,
  satz,
  show,
  solution,
  unanswered,
  wrong,
} from "./KarteZiehen.ts";
import type { Aufgabe, Props } from "./KarteZiehen.ts";

const faelle = [
  { id: "nom", name: "Nominativ", kurz: "Nom." },
  { id: "gen", name: "Genitiv", kurz: "Gen." },
  { id: "dat", name: "Dativ", kurz: "Dat." },
  { id: "abl", name: "Ablativ", kurz: "Abl." },
];
const karte = (id: string, fall: string, stufe: number) => ({
  id,
  fall,
  stufe,
  name: id,
  frage: "?",
  muster: "m",
  beispiel: "b",
  uebersetzung: "u",
});
const karten = [
  karte("nom-subjekt", "nom", 0),
  karte("dat-objekt", "dat", 0),
  karte("gen-besitzer", "gen", 1),
  karte("dat-besitzer", "dat", 2),
  karte("abl-mittel", "abl", 4),
];
const texte: Props["texte"] = {
  schublade: "In welchem Fall steht {wort}?",
  karte: "Welche Karte passt zu {wort}?",
  zuerst: "Öffne zuerst eine Schublade.",
  stand: "Schublade: {fall}; Karte: {karte}",
  offen: "offen",
  tastatur: "Tab, Pfeiltasten",
  ohne: "Wähle Schublade und Karte.",
  deutsch: "Deutsch:",
  schau: "Schau noch einmal auf „{wort}“.",
};
const a: Aufgabe = {
  vor: "Servī",
  markiert: "dominī",
  nach: "labōrant.",
  fall: "gen",
  karte: "gen-besitzer",
  falsch: [{ wahl: "nom", message: "Frag: Wer arbeitet? Gibt es schon ein Subjekt?" }],
  regel: "Ein Genitiv hängt an einem Nomen.",
  deutsch: "Die Sklaven des Herrn arbeiten.",
};
const b: Aufgabe = {
  vor: "Puellae",
  markiert: "equus",
  nach: "est.",
  fall: "nom",
  karte: "nom-subjekt",
  falsch: [{ wahl: "dat-besitzer", message: "Welche Wortgruppe steht im Dativ?" }],
  regel: "Wer oder was ist da?",
  deutsch: "Das Mädchen hat ein Pferd.",
};
const props: Props = { faelle, karten, bis: 2, tasks: [a, b], texte };

test("task numbers go through the sentences in turn", () => {
  expect(generate(1, props)).toBe(a);
  expect(generate(2, props)).toBe(b);
  expect(generate(3, props)).toBe(a);
  expect(generate(0, props)).toBe(b);
});

test("only drawers with cards up to the stage are offered", () => {
  expect(faelleZurWahl(props).map((f) => f.id)).toEqual(["nom", "gen", "dat"]);
  expect(kartenZurWahl(props, "dat").map((k) => k.id)).toEqual(["dat-objekt", "dat-besitzer"]);
  expect(kartenZurWahl(props, undefined)).toEqual([]);
});

test("right only with case and card", () => {
  expect(check(a, solution(a))).toBe(true);
  expect(check(a, { fall: "gen", karte: "nom-subjekt" })).toBe(false);
  expect(check(a, { fall: "nom", karte: "nom-subjekt" })).toBe(false);
  expect(check(a, undefined)).toBe(false);
  expect(check(a, wrong(a))).toBe(false);
  expect(check(b, wrong(b))).toBe(false);
});

test("a wrong case gets the case message, a wrong card the card message", () => {
  expect(reason(a, { fall: "nom", karte: "nom-subjekt" }, props)).toBe(
    "Schau noch einmal auf „dominī“. Frag: Wer arbeitet? Gibt es schon ein Subjekt?",
  );
  expect(reason(b, { fall: "dat", karte: "dat-besitzer" }, props)).toContain("Welche Wortgruppe steht im Dativ?");
  expect(reason(a, { fall: "dat", karte: "dat-objekt" }, props)).toContain("Ein Genitiv hängt an einem Nomen.");
  expect(reason(a, solution(a), props)).toBeUndefined();
});

test("the message never names the solution card", () => {
  expect(reason(a, wrong(a), props)).not.toContain("Besitzer");
});

test("texts for the tutor and readers without JavaScript", () => {
  expect(satz(a)).toBe("Servī [dominī] labōrant.");
  expect(describe(a, props, "de").solution).toContain("Genitiv");
  expect(describe(a, props, "de").task).toContain("Nominativ, Genitiv, Dativ");
  expect(params(a, props, "de")).toEqual({ Satz: "Servī [dominī] labōrant." });
  expect(show(solution(a), a, props)).toBe("Genitiv, gen-besitzer");
  expect(mistakes(a)).toEqual([wrong(a)]);
  expect(unanswered(props)).toBe(texte.ohne);
});
