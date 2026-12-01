// The logic of Schubladen.vue: the cabinet of the cases. Each case is a drawer; each drawer holds the function cards
// up to a stage. Cards of stage 0 are known from the app „Sätze bauen und zerlegen“; the cards of the stage `neu` are
// new on this page. Pure functions, shared with KarteZiehen.

/** A case: one drawer (src/data/faelle.yaml). */
export interface Fall {
  id: string;
  name: string;
  kurz: string;
}

/** A function card (src/data/karten.yaml). */
export interface Karte {
  id: string;
  fall: string;
  stufe: number;
  name: string;
  frage: string;
  muster: string;
  beispiel: string;
  uebersetzung: string;
}

/** A drawer with the cards it holds up to the stage. */
export interface Schublade {
  fall: Fall;
  karten: Karte[];
}

/** The cards of a case up to and including the stage `bis`, in the order of the data file. */
export function kartenVon(karten: Karte[], fall: string, bis: number): Karte[] {
  return karten.filter((k) => k.fall === fall && k.stufe <= bis);
}

/** Every drawer of the cabinet with its cards up to `bis`; an empty drawer stays (it is „noch leer“). */
export function schubladen(faelle: Fall[], karten: Karte[], bis: number): Schublade[] {
  return faelle.map((fall) => ({ fall, karten: kartenVon(karten, fall.id, bis) }));
}

/** Whether a card is known from „Sätze bauen und zerlegen“ (grey). */
export const bekannt = (karte: Karte) => karte.stufe === 0;

/** Whether a card is new on this page. */
export const istNeu = (karte: Karte, neu: number) => neu > 0 && karte.stufe === neu;

/** A card by its id; throws for an unknown id, so that a typo fails the tests and the build. */
export function karteVon(karten: Karte[], id: string): Karte {
  const karte = karten.find((k) => k.id === id);
  if (!karte) throw new Error(`Unbekannte Karte: ${id}`);
  return karte;
}

/** A case by its id; throws for an unknown id. */
export function fallVon(faelle: Fall[], id: string): Fall {
  const fall = faelle.find((f) => f.id === id);
  if (!fall) throw new Error(`Unbekannter Fall: ${id}`);
  return fall;
}

/** The cabinet as text, one line per drawer: for readers without the figure and for the tutor. */
export function alsText(faelle: Fall[], karten: Karte[], bis: number, leer: string): string[] {
  return schubladen(faelle, karten, bis).map(({ fall, karten: liste }) => {
    if (liste.length === 0) return `${fall.name}: ${leer}`;
    const teile = liste.map((k) => `${k.name} (${k.frage} → ${k.muster}; ${k.beispiel} – ${k.uebersetzung})`);
    return `${fall.name}: ${teile.join("; ")}`;
  });
}
