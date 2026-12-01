import { expect, test } from "vite-plus/test";
import { alsText, bekannt, fallVon, istNeu, kartenVon, karteVon, schubladen } from "./Schubladen.ts";
import type { Fall, Karte } from "./Schubladen.ts";

const faelle: Fall[] = [
  { id: "nom", name: "Nominativ", kurz: "Nom." },
  { id: "gen", name: "Genitiv", kurz: "Gen." },
  { id: "abl", name: "Ablativ", kurz: "Abl." },
];
const karte = (id: string, fall: string, stufe: number): Karte => ({
  id,
  fall,
  stufe,
  name: id,
  frage: "?",
  muster: "m",
  beispiel: "b",
  uebersetzung: "u",
});
const karten = [karte("nom-subjekt", "nom", 0), karte("gen-besitzer", "gen", 1), karte("abl-mittel", "abl", 4)];

test("a drawer holds only the cards up to the stage", () => {
  expect(kartenVon(karten, "gen", 0)).toEqual([]);
  expect(kartenVon(karten, "gen", 1).map((k) => k.id)).toEqual(["gen-besitzer"]);
});

test("every drawer stays, an empty one too", () => {
  const liste = schubladen(faelle, karten, 1);
  expect(liste.map((s) => s.fall.id)).toEqual(["nom", "gen", "abl"]);
  expect(liste[2]?.karten).toEqual([]);
});

test("grey and new marks", () => {
  expect(bekannt(karten[0]!)).toBe(true);
  expect(istNeu(karten[1]!, 1)).toBe(true);
  expect(istNeu(karten[0]!, 0)).toBe(false);
});

test("unknown ids fail", () => {
  expect(() => karteVon(karten, "x")).toThrow();
  expect(() => fallVon(faelle, "x")).toThrow();
});

test("the cabinet as text names empty drawers", () => {
  const text = alsText(faelle, karten, 1, "noch leer");
  expect(text[1]).toContain("gen-besitzer");
  expect(text[2]).toBe("Ablativ: noch leer");
});
