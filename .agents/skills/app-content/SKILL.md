---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Was die Fälle leisten“ (Auftrag lernapps/apps#533). Einheiten-App `subject: latein` (kein `strand`; die
Karte sagt `explainerFocus: competency`), alle Seiten im Strang `satzlehre`. Deutsche Erklärungen, lateinische
Beispiele mit Makrons. Kapitel 1 (Stufe 5-6, erste Version) und Kapitel 2 (Stufe 7-8, Inkrement `increment/7-8`).

## Curriculum

- Latein als 2. Fremdsprache am Gymnasium. Stufe 5-6 der Lernlandkarte = 1. und 2. Lernjahr (meist Klasse 6 und 7),
  7-8 = 3./4. Lernjahr. Katalog: `grades: [6, 7, 8]`.
- Orientierung: die Lernlandkarte `map/latein.yaml` in lernapps/apps (Quellen dort: Lehrpläne HE, BY, NW). Kein
  eigener Lehrplan, kein Schulbuch; die Reihenfolge kommt aus `requires` der Karte. Kein Material des Creators.
- Latein ist Reflexionssprache: keine Kommunikationssituationen, kein Hören/Sprechen (keine Stimme für Latein).
- Schwester-Apps, deren Wörter, Bedeutungen und Begriffe diese App übernimmt: Deklinationsbaukasten #529
  (https://rdmueller.github.io/latein-deklination/), Zeigerkarten #530 (https://rdmueller.github.io/latein-pronomen/),
  Konjugationsbaukasten #531 (https://rdmueller.github.io/latein-konjugation/), Sätze bauen und zerlegen #532
  (https://rdmueller.github.io/latein-saetze/).
- Formen: nur, was #529 Kap. 1–3, #531 Kap. 1–4 und #530 Kap. 1 lehren. Kapitel 1 (5-6) glossiert Formen aus #529
  Stufe 7-8 (metū, ūsuī, marī, prīmus). Kapitel 2 (7-8) verwendet u- und e-Deklination, i-Stämme und Zahlwörter ohne
  Glosse (Creator, Inkrement 7-8). Komparative lehrt die Karte erst in 9-10 (`komparation-adjektive`, keine App):
  in Kapitel 2 nur mit Glosse, kein `ahead`.

## Competencies

Kapitel 1 `kasus` „Genitiv, Dativ, Ablativ“ (5-6), Seiten in `src/kasus/`:

| Datei | `competencies` / `recap` | „Ich kann …“ (Karte) |
|---|---|---|
| `das-brauchst-du.yaml` | `recap: [latein/attribut, latein/objekte, latein/adverbiale-bestimmung]` | (die drei Sätze der Karte) |
| `genitiv-attribut.yaml` | `genitiv-attribut` | einen Genitiv als Attribut erkennen und übersetzen, zum Beispiel villa domini „das Landhaus des Herrn“. |
| `dativ-weitere-funktionen.yaml` | `dativ-weitere-funktionen` | den Dativ des Besitzers, des Zwecks und des Vorteils erkennen und übersetzen, zum Beispiel mihi liber est „ich habe ein Buch“. |
| `praepositionen.yaml` | `praepositionen` | Präpositionen mit Akkusativ und mit Ablativ unterscheiden und Präpositionalausdrücke übersetzen. |
| `ablativ-funktionen.yaml` | `ablativ-funktionen` | den Ablativ ohne Präposition als Mittel, Grund, Trennung, Ort oder Zeit erkennen und passend übersetzen. |

Übungs-ids `<präfix>-<kurzname>`. Präfixe: `wdh-`, `gen-`, `dat-`, `prae-`, `abl-`. Jede Inhaltsseite hat
`<präfix>-einstieg` (single-choice), einen `KarteZiehen`-Block (`<präfix>-karte`) und mindestens vier weitere
Übungen. Die Wiederholungsseite hat genau eine Übung (`wdh-fragen`).
Übungen je Seite (die Arten wechseln, kein Satz von Arten auf zwei Seiten):

- genitiv-attribut: `gen-einstieg`, `gen-zuordnen`, `gen-karte` (6 Sätze, bis 1), `gen-wahr`, `gen-luecke`, `gen-uebersetzen`.
- dativ-weitere-funktionen: `dat-einstieg`, `dat-karte` (7, bis 2), `dat-luecke`, `dat-alle`, `dat-bilden`, `dat-uebersetzen`.
- praepositionen: `prae-einstieg`, `prae-ablativ`, `prae-karte` (7, bis 3), `prae-luecke`, `prae-wahr`, `prae-uebersetzen`.
- ablativ-funktionen: `abl-einstieg`, `abl-fragen`, `abl-karte` (8, bis 4), `abl-alle`, `abl-uebersetzen`; danach `rueckblick`
  mit dem ganzen Schrank (`bis: 4`, `neu: 0`).

Kapitel 2 `neue-karten` „Neue Karten für Genitiv und Ablativ“ (7-8), Seiten in `src/neue-karten/`:

| Datei | `competencies` | „Ich kann …“ (Karte) |
|---|---|---|
| `genitiv-weitere-funktionen.yaml` | `genitiv-weitere-funktionen` | den Genitivus subiectivus, obiectivus und partitivus unterscheiden und passend übersetzen. |
| `ablativ-weitere-funktionen.yaml` | `ablativ-weitere-funktionen` | den Ablativ der Beschaffenheit und des Vergleichs erkennen und übersetzen. |

Kein Recap: beide `requires` (genitiv-attribut, ablativ-funktionen) stehen in Kapitel 1. Der Bauauftrag nannte
„qualitatis“ beim Genitiv; der Creator hat entschieden: Die Karte gilt (Genitivus qualitatis nur erwähnt, keine Karte).
Präfixe Kapitel 2: `gen2-`, `abl2-`. Übungen: genitiv-weitere-funktionen `gen2-einstieg`, `gen2-mengen` (matching),
`gen2-karte` (12 Sätze, bis 5, auch zwei Ablative), `gen2-alle` (multiple-choice), `gen2-wahr`, `gen2-uebersetzen`.
ablativ-weitere-funktionen: `abl2-einstieg`, `abl2-karte` (8 Sätze, bis 6), `abl2-luecke` (choice: Ablativ oder quam +
Nominativ), `abl2-bilden` (write: monte / mōns), `abl2-uebersetzen`; danach `rueckblick` mit dem ganzen Schrank
(`bis: 6`, `neu: 0`). Selbsteinschätzung Kapitel 2 in `src/neue-karten/chapter.yaml` (je 2 Übungen pro Seite).

Nicht in dieser App: Kasusformen (#529), Subjekt/Objekte/adverbiale Bestimmung als Satzglieder (#532, hier nur
Bezug), Ablativus absolutus (#534), Ablativ der Art und Weise und der Begleitung ohne Präposition (die Karte fordert
ihn nicht; cum + Abl. steht bei den Präpositionen), doppelter Dativ (nie verlangt), Lokativ (Rōmae), weitere
Präpositionen (apud, inter, sub …).

## Content structure

- Inhaltsseite, Abschnitte mit festen ids in dieser Reihenfolge: `einstieg` (Szene, erster Absatz „Nach dieser Seite
  kannst du …“ und Anschluss an die Vorseite, dann die Einstiegsaufgabe vor jeder Regel; der Text übersetzt nicht,
  was gefragt wird), `schrank` (Erklärung mit dem Baustein `Schubladen`, neue Karten markiert; Tabellen höchstens
  2 Spalten; `note` „Merke“ nur für die typische Verwechslung), `woerter` (Aussprachehinweis als `text`, dann
  `vocabulary` „Wörter für die Übungen“; keine Notiz verrät eine Übung), `uebung` (mind. 5 Übungen, leicht → schwer,
  die letzte in der Geschichte; letzter `text`: was als Nächstes kommt). Die letzte Seite des Kapitels hat danach
  `rueckblick`: der ganze Schrank nach Kapitel 1 und ein Satz zur Geschichte.
- Wiederholungsseite: Text mit den „Ich kann …“-Sätzen, eine Tabelle Satzglied → Frage, Links auf #532 und #529,
  genau eine Übung. Keine Figuren, kein Ort, kein Bild (die Geschichte steht in `intro`, `recap-no-setting`).
- Länge: höchstens 350 Wörter Erklärtext und 350 Wörter in Aufgaben/Feedback je Seite; höchstens 4 Textblöcke in
  Folge.
- Geschichte (erfunden; in `intro` und auf der ersten Inhaltsseite so gesagt): Rom, eine Schreibstube am Forum.
  Lucia (11, braune Locken, gelbe Tunika) und ihr Bruder Aulus (12, kurze schwarze Haare, grüne Tunika) helfen ihrer
  Tante Flavia (Schreiberin, graue Haare, rote Palla), Briefe und Wachstafeln zu lesen. In der Schreibstube steht ein
  Schrank mit Schubladen, in denen Flavia Karten mit Merksätzen sammelt: der Schrank der Fälle.
  - genitiv-attribut: Die Fundkiste der Schreibstube; Lucia und Aulus finden heraus, wem was gehört.
  - dativ-weitere-funktionen: Der Brief einer Kundin (Cornelia, Bäuerin vor der Stadt), die beschreibt, was sie hat.
  - praepositionen: Ein Bote (nūntius) braucht eine Wegbeschreibung durch die Stadt.
  - ablativ-funktionen: Ein Brief von Onkel Gaius (Bruder der Mutter von Lucia und Aulus, Händler), der von seiner Reise erzählt.
  - Kapitel 2: Onkel Gaius ist mit dem Schiff aus Griechenland zurück und erzählt am Abend in der Schreibstube; Lucia
    und Aulus schreiben mit (genitiv-weitere-funktionen: Reiseerlebnisse; ablativ-weitere-funktionen: Menschen und
    Schiffe, die er gesehen hat). Reiseangaben nur so konkret, wie sie geprüft sind (Griechenland, mit dem Schiff;
    keine Dauer, keine Route).
  Im deutschen Text deutsche Namen ohne Makron (Lucia, Aulus, Flavia, Gaius, Cornelia), im Latein Lūcia, Aulus,
  Flāvia, Gāius (Wiktionary: langes a). Lucia und Aulus haben keine Kinder; Flavia ist ihre Tante (amita).

## Terminology

- Anrede: du. Kurze Sätze, Klasse 6.
- Fachwörter beim ersten Vorkommen einer Seite erklärt: Fall (Kasus), Genitiv, Dativ, Akkusativ, Ablativ (wie in
  #529), Satzglied, Attribut (Beifügung), Objekt, adverbiale Bestimmung (Umstandsbestimmung), Präposition (Verhältniswort),
  Präpositionalausdruck (Präposition + Nomen, zusammen ein Baustein). Abkürzungen nach Einführung: Nom., Gen., Dat.,
  Akk., Abl., Sg., Pl.
- Bildwörter (immer gleich): **Schrank der Fälle**, **Schublade** (ein Fall), **Funktionskarte** oder kurz **Karte**
  (eine Aufgabe, die ein Fall im Satz haben kann: Name, Frage, Übersetzungsmuster, Beispiel), **Schublade öffnen**
  (den Fall bestimmen), **Karte ziehen** (die Funktion bestimmen). Graue Karten kennst du aus #532.
- Namen der Karten (immer genau so, deutsch ohne Latein; die lateinischen Schulbegriffe stehen einmal im
  Erklärtext): Subjekt, Akkusativobjekt, Dativobjekt (grau, aus #532); Genitiv: Besitzer (Attribut), Handelnder
  (Genitivus subiectivus), Ziel (Genitivus obiectivus), Teil vom Ganzen (Genitivus partitivus); Ablativ zusätzlich
  Beschaffenheit (Ablativus qualitatis), Vergleich (Ablativus comparationis); Dativ: Besitzer, Zweck, Vorteil; Akkusativ: Präposition mit Akkusativ, in mit Akkusativ; Ablativ:
  Präposition mit Ablativ, in mit Ablativ, Mittel, Grund, Trennung, Ort, Zeit.
- Fragen (immer genau so): Subjekt „Wer oder was?“, Akk.-Objekt „Wen oder was?“, Dat.-Objekt „Wem?“, Gen. Besitzer
  „Wessen …?“, Handelnder „Wer tut oder fühlt es?“, Ziel „Wen oder was trifft es?“, Teil vom Ganzen „Wovon ein
  Teil?“, Beschaffenheit „Was für ein …? Wie beschaffen?“, Vergleich „Als wer oder was?“, Dat. Besitzer „Wer hat …?“, Zweck „Wozu?“, Vorteil „Für wen? Wofür?“, Präpositionen mit Akk. „Wohin? Wo?
  Wann? Wodurch?“, in mit Akk. „Wohin?“, Präpositionen mit Abl. „Woher? Mit wem? Wovon?“, in mit Abl. „Wo?“, Mittel „Womit?
  Wodurch?“, Grund „Weshalb? Warum?“, Trennung „Woher? Wovon?“, Ort „Wo?“, Zeit „Wann?“.
- Übersetzungen: nie nur eine deutsche Präposition, wo mehrere gleichwertig sind (mit/durch, aus/vor, von/aus);
  Übungen akzeptieren alle.
- Makrons auf allen lateinischen Wörtern (nach Wiktionary). Ausnahmen wie in #530: ego, mihi, tibi, sibi ohne Länge
  am Ende. Schreibaufgaben mit `form: { accents: ok }`, der Aufgabentext sagt: „Längenstriche musst du nicht
  schreiben.“ `mistakes` solcher Aufgaben ohne Makron.
- Aussprache restituiert: c = k, ae = ai, v = w, qu = kw; als Text vor dem Wortblock, nie im `note`.
- Jedes lateinische Wort hat in der ganzen App genau eine Bedeutung (Wortliste unter Sources), gleich wie in #529–#532.
- „Bestimmen“ eines Wortes heißt: alle Möglichkeiten nennen (Fall, Zahl). „Bestimmen“ einer Wortgruppe heißt hier:
  Schublade (Fall) und Karte (Funktion) nennen.

## Exercise patterns

| Muster | Art | Form | Beispiel |
|---|---|---|---|
| Karte ziehen | Fall und Funktion erkennen | `vue-component` `KarteZiehen` | `genitiv-attribut.yaml`, `gen-karte` |
| Frage zuordnen | zuordnen | `matching` Wortgruppe → Frage oder Übersetzung (rechts ≤ 35 Zeichen) | `wdh-fragen`, `gen-zuordnen`, `abl-fragen` |
| Lücke wählen | Form oder Präposition im Satz | `language-task` `mode: choice`, eine Lücke, `distractors`; `mistakes.answer` ist das Lückenwort | `gen-luecke` |
| Übersetzung wählen | verstehen | `single-choice`, drei deutsche Sätze | `gen-einstieg` |
| Stimmt das? | beurteilen | `true-false` mit `hint` | `gen-wahr`, `prae-wahr` |
| Alle richtigen | gleichwertige Übersetzungen oder Präpositionen eines Falls | `multiple-choice` „Kreuze alle … an“, jede Option mit `info` | `dat-alle`, `prae-ablativ`, `abl-alle` |
| Form bilden | Konstruktion auf Latein schreiben | `language-task` `write`, `form: { accents: ok, punctuation: ok, case: ok }`, `accepted` für andere Wortstellung, 1–2 `mistakes` ohne Makron | `dat-bilden` |
| Übersetzen ins Deutsche | verstehen | `language-task` `direction: to-source`, `languages: { source: de, target: la }`, `form: { punctuation: ok, case: ok }`, Varianten `(a|b)` | `gen-uebersetzen` |

Regeln für jede Übung:

- Keine Markdown-Sternchen in Übungsfeldern. Übungssätze ≠ Erklärsätze derselben Seite (auch nicht im Schrank).
- Die Laufzeit mischt Optionen nicht: die richtige Option steht an wechselnden Stellen, über die ganze App.
- Kein Einheitstrick: Ein `KarteZiehen`-Block mischt gleiche Endungen mit verschiedener Funktion (puellae Gen./Dat.;
  -ō Dat./Abl.; Abl. Mittel/Zeit/Trennung), damit die Endung allein nicht reicht.
- Jede falsche Antwort nennt die Regel, mit einem fremden Beispiel, nie mit dem abgefragten Wort, und endet mit einer
  Frage, nicht mit der Lösung. `true-false` immer mit `hint`. Auswahl im Text mit „●“ markieren.
- Ablenker sind auch im Deutschen falsch. Nie „jeder/alle“, wo es Ausnahmen gibt; Regeln mit „meist“ oder „in
  diesem Kapitel“, wo spätere Kapitel mehr zeigen.
- Jeder lateinische Satz: genau eine Lesart (auch die Verbbedeutung); Subjekt und Prädikat stimmen in der Zahl
  überein (Neutrum Plural → Prädikat im Plural); Nom./Akk. bei Neutra und -ēs-Pluralen prüfen; Gen.-Lesart bei
  -ī/-ae prüfen; Anreden im Vokativ.
- Ablativ des Mittels nie bei Personen. Ort ohne Präposition nur in festen Wendungen (terrā marīque). Dativ des
  Zwecks nur in praesidiō esse und ūsuī esse, ohne zweiten Dativ.

Baustein `KarteZiehen` (`src/components/KarteZiehen.vue`, Logik `KarteZiehen.ts`, Test `KarteZiehen.test.ts`):

- Props: `faelle` (`{ data: faelle }`), `karten` (`{ data: karten }`), `bis` (die höchste `stufe` der Karten, die zur
  Wahl stehen), `tasks` (je Aufgabe: `vor`, `markiert`, `nach` (der Satz in drei Teilen), `glosse` (optional,
  Bedeutungen unter dem Satz), `fall`, `karte` (die Lösung), `falsch` (je `wahl` = Fall-id oder Karten-id und
  `message`), `regel`, `deutsch`), `texte`, `seed`, `checked`.
- Schritt 1: Radiogruppe der Fälle, die bis `bis` Karten haben („Schublade öffnen“). Schritt 2: Radiogruppe der Karten
  dieser Schublade bis `bis` (Name und Frage). Auswahl mit „●“ und Rahmen, Stand per `aria-live="polite"` ohne
  Urteil. Nach „Prüfen“ (checked) und richtiger Antwort: die gezogene Karte mit Frage und Muster (die Übersetzung
  `deutsch` steht in der Lösung, nicht doppelt). Fokus (gestrichelter Rahmen in Textfarbe) sieht anders aus als die
  Auswahl (dicker Rahmen in Akzentfarbe). `tasks: { start: first }` in `app.yaml`: jede Übung beginnt bei Aufgabe 1.
- `check`: Fall und Karte richtig. `reason`: die Meldung aus `falsch` zur gewählten Karte, bei falschem Fall sonst die
  zum gewählten Fall, sonst `regel`; davor „Schau noch einmal auf „…“.“ Nie die Lösung vor „Prüfen“. Karten-ids
  beginnen mit der Fall-id (`gen-besitzer`): `wrong` leitet daraus den Fall ab.

## Figures

- Daten `src/data/faelle.yaml`: je Fall `{ id, name, kurz }` (ids `nom`, `gen`, `dat`, `akk`, `abl`; Reihenfolge
  wie in #529; kein Vokativ, er hat keine Karte).
- Daten `src/data/karten.yaml`: je Funktionskarte `{ id, fall, stufe, name, frage, muster, beispiel, uebersetzung }`.
  `stufe` 0 = bekannt aus #532 (grau), 1 = genitiv-attribut, 2 = dativ-weitere-funktionen, 3 = praepositionen,
  4 = ablativ-funktionen, 5 = genitiv-weitere-funktionen, 6 = ablativ-weitere-funktionen. Kein Feld `de`.
- Baustein `Schubladen` (`src/components/Schubladen.vue`, Logik `Schubladen.ts`, Test `Schubladen.test.ts`), nur
  Anzeige, HTML/CSS. Props: `faelle`, `karten`, `bis` (höchste Stufe, die zu sehen ist), `neu` (Stufe, deren Karten
  als neu markiert sind; 0 = keine), `texte`. Fünf Schubladen untereinander, je Schublade ein Griff mit dem Fall und
  die Karten nebeneinander (bei 360 px untereinander); eine leere Schublade sagt „noch leer“. Graue Karte (gestrichelter
  Rahmen) = bekannt aus #532, dünner Rahmen = von einer früheren Seite dieser App, neue Karte = dicker Rahmen in
  Akzentfarbe und das Wort „neu“; alle drei in der Legende, die über dem Schrank steht (Lernenden-Check Kapitel 2).
  `nojs`: jede Schublade als Liste. Er zeigt nur Erklärbeispiele (die Beispiele der Karten), nie einen Übungssatz.
- Szenenbilder (eigene Zeichnung, CC-BY-4.0, ohne Schrift; Stil der Vorlage `story-characters.svg`), erzeugt mit einem
  Skript, die Figuren einmal in `defs` und mit `use` gesetzt: Lucia (braune Locken, gelbe Tunika), Aulus (kurze schwarze
  Haare, grüne Tunika), Tante Flavia (graue Haare mit Knoten, rote Palla), der Bote (braune Tunika, Hut), Flavias
  Schrank mit fünf Schubladen. Je Inhaltsseite eins im `einstieg`, vor der Einstiegsaufgabe: `szene-fundkiste.svg`
  (genitiv-attribut), `szene-brief.svg` (dativ), `szene-bote.svg` (praepositionen), `szene-reise.svg` (ablativ).
  Boden ab y = 262 von 340, darunter nichts (Lizenz-Badge). Sie zeigen nie eine Lösung. Kapitel 2: `szene-gaius.svg`
  (genitiv-weitere-funktionen) mit Onkel Gaius (brauner Bart, blaue Tunika), `szene-schiffe.svg`
  (ablativ-weitere-funktionen: Gaius zeigt auf ein großes und ein kleines Schiff). Das Skript schreibt alle Bilder neu: die
  Bilder von Kapitel 1 danach mit git zurücksetzen, wenn sie sich nur in unbenutzten `defs` unterscheiden.

## Sources

- Lernlandkarte Latein (lernapps/apps `map/latein.yaml`, https://lernapps.net/apps/map/latein.json), gelesen
  2026-12-01: ids, „Ich kann …“, `requires`.
- Content-Guides der Schwester-Apps #529–#532: Wörter mit Längen und Bedeutungen, Begriffe, Fragen.
- en.wiktionary.org (`action=raw`, Kopfzeile la-noun/la-verb/la-adj/la-prep/la-proper noun) für jedes Lemma,
  2026-12-01.
- Wikipedia (de) „Ablativ“ (Abschnitt Latein): ablativus instrumenti „Womit? Wodurch?“, mit „mit“ oder „durch“
  übersetzt, nie bei Personen; separativus „Woher? Wovon?“. „Genitiv“ (Genitivus possessivus, „Wessen …?“).

### Wortliste (Bedeutung, Lernangabe)

Aus den Schwester-Apps (gleiche Bedeutung): servus, servī m. Sklave; amīcus, amīcī m. Freund; amīca, amīcae f.
Freundin; puer, puerī m. Junge; puella, puellae f. Mädchen; pater, patris m. Vater; mercātor, mercātōris m. Händler;
nauta, nautae m. Seemann; vīlla, vīllae f. Landhaus; forum, forī n. Marktplatz; dōnum, dōnī n. Geschenk; epistula,
epistulae f. Brief; dominus, dominī m. Herr; liber, librī m. Buch; tabula, tabulae f. Tafel, Wachstafel; equus, equī
m. Pferd; hortus, hortī m. Garten; templum, templī n. Tempel; via, viae f. Weg, Straße; cista, cistae f. Kiste.
Verben (3. Person, Infinitiv in Klammern): vocāre rufen; clāmāre (laut) rufen; salūtāre grüßen; portāre tragen;
labōrāre arbeiten; habēre haben; vidēre sehen; quaerere suchen; dare geben; esse sein; laudāre loben; rīdēre lachen;
exspectāre warten auf, erwarten; intrāre betreten. et und; nōn nicht.
Pronomen aus #530 Kap. 1: mihi mir; tibi dir; nōbīs uns; vōbīs euch; eī ihm, ihr.

Neu, in Wiktionary geprüft: ambulāre gehen; properāre eilen; habitāre wohnen; venīre kommen (venit); Lūcia; Aulus; Flāvia; amita, amitae f. Tante; stilus, stilī m. Griffel (Schreibstift);
fīlia, fīliae f. Tochter; fīlius, fīliī m. Sohn; māter, mātris f. Mutter; frāter, frātris m. Bruder; soror, sorōris f.
Schwester; porta, portae f. Tor; iānua, iānuae f. Tür; nūntius, nūntiī m. Bote; oppidum, oppidī n. Stadt (Kleinstadt);
silva, silvae f. Wald; mūrus, mūrī m. Mauer; campus, campī m. Feld; aqua, aquae f. Wasser; theātrum, theātrī n.
Theater; gladius, gladiī m. Schwert; terra, terrae f. Land, Erde; annus, annī m. Jahr; hōra, hōrae f. Stunde; īra,
īrae f. Zorn; gaudium, gaudiī n. Freude; perīculum, perīculī n. Gefahr; sagitta, sagittae f. Pfeil; saxum, saxī n.
Stein, Fels; pecūnia, pecūniae f. Geld; praesidium, praesidiī n. Schutz; vīta, vītae f. Leben; schola, scholae f.
Schule; īnsula, īnsulae f. Insel; nāvis, nāvis f. Schiff; lūx, lūcis f. Licht (prīmā lūce „bei Tagesanbruch“, mit
Glosse); metus, metūs m. Furcht (metū „aus Furcht“, mit Glosse); ūsus, ūsūs m. Nutzen (ūsuī esse „nützlich sein“, mit
Glosse); amor, amōris m. Liebe; patria, patriae f. Heimat, Vaterland; adventus, adventūs m. Ankunft; clāmor,
clāmōris m. Geschrei; pars, partis f. Teil; multitūdō, multitūdinis f. Menge; cibus, cibī m. Essen; homō, hominis m.
Mensch; līberī, līberōrum m. Kinder; satis genug; nihil nichts; novus neu (nihil novī „nichts Neues“); nunc jetzt;
relinquere verlassen (relīquit); vir, virī m. Mann; virtūs, virtūtis f. Tapferkeit; ingenium, ingeniī n. Begabung;
mōns, montis m. Berg; audācia, audāciae f. Kühnheit; gubernātor, gubernātōris m. Steuermann; asinus, asinī m. Esel;
Graecus griechisch; noster unser; quam als; Komparative nur mit Glosse: maior größer, altior höher, longior länger,
celerior schneller, fortior tapferer; hic dieser, ille jener (#530 Kap. 2, nur mit Glosse); amāre lieben (amat); narrāre erzählen (narrat); tempestās, tempestātis f.
Sturm; terrēre erschrecken; Graecia Griechenland; discere lernen (discimus); agricola, agricolae m. Bauer; parvus klein; multī viele; meus mein; mōnstrāre
zeigen; Cornēlia; mīles, mīlitis m. Soldat; hostis, hostis m. Feind; dolor, dolōris m. Schmerz; nox, noctis f.
Nacht (eā nocte „in dieser Nacht“); fugere fliehen; dormīre schlafen; nāvigāre segeln; servāre retten; mare, maris n. Meer (terrā marīque „zu Land und zu Wasser“, als feste Wendung, -que „und“ glossiert); hiems, hiemis f. Winter;
aestās, aestātis f. Sommer; pugnāre kämpfen; līberāre befreien; expellere vertreiben; tacēre schweigen; scrībere
schreiben; legere lesen; mittere schicken; Präpositionen: ad (+ Akk.) zu, an, bei; in (+ Akk.) in (… hinein), nach,
auf; in (+ Abl.) in, auf, an; per (+ Akk.) durch; post (+ Akk.) nach, hinter; ante (+ Akk.) vor; contrā (+ Akk.)
gegen; prope (+ Akk.) nahe bei; ā/ab (+ Abl.) von; cum (+ Abl.) mit; dē (+ Abl.) von (… herab), über; ē/ex (+ Abl.)
aus; sine (+ Abl.) ohne; prō (+ Abl.) vor, für.
Neue Wörter hier eintragen, wenn eine Seite sie zuerst braucht, erst nach der Prüfung in Wiktionary. Jedes Wort
steht im Wortblock der Seite, auf der es zuerst vorkommt (auch in Erklärung, Merke und Rückmeldungen), oder trägt
dort eine Glosse in Klammern. Ausnahme (guess): Die Beispiele der Funktionskarten im Schrank zeigen ihre Übersetzung
direkt daneben; ihre Wörter brauchen keinen Wortblock-Eintrag, solange keine Übung sie verwendet.

## Adding a chapter or round

1. Kompetenzen aus `map/latein.yaml` (Strang satzlehre) mit ihren ids; jedes `requires` steht auf einer früheren
   Seite, in einer Wiederholungsseite oder in einer Schwester-App.
2. Ordner `src/<kapitel-id>/` mit `chapter.yaml` (title, summary, pages); in `src/app.yaml` an `chapters` anhängen.
3. Neue Karten als Datensätze in `src/data/karten.yaml` mit der nächsten `stufe` (Kapitel 2: Genitiv subiectivus,
   obiectivus, partitivus mit Stufe 5; Ablativ der Beschaffenheit und des Vergleichs mit Stufe 6). `Schubladen` mit
   `bis` und `neu` der Seite; `KarteZiehen` mit `bis` der Seite.
4. Jede Seite nach „Content structure“; neue Wörter erst in Wiktionary prüfen und in die Wortliste oben eintragen.
5. Übungen nach „Exercise patterns“, Arten anders mischen als auf der Vorseite. 1 bis 3 ihrer Übungen in
   `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
6. `npx vp build`, `npx vp check --fix`, `npx --no -- lernapps check`, 360-px-Durchsicht, Lernenden- und Fachprüfung;
   Commit auf `increment/<stufe>` mit Conventional Commits.

## Rules learned from mistakes

Aus den Schwester-Apps übernommen:

- Ein Fehler einer `choice`-Aufgabe ist das Lückenwort; ein ganzer Satz passt nie (#531).
- Ein Datenfeld namens `de` macht den Datensatz zur Sprachkarte: `bedeutung` verwenden (#531).
- Ein Text mit „: “ in einem YAML-Skalar ohne Anführungszeichen bricht die Datei (#531).
- Auswahl mit „●“, nicht „✓“: ein Haken neben einer falschen Antwort las sich als „richtig“ (#531).
- Merke-Kästen nennen Regeln, nicht das Wort einer Übung derselben Seite (#529).
- Story-Fakten (Alter, wer wem gehört) vor jedem Übungssatz prüfen (#530).
- „-us ist Nominativ“ ist falsch (lītus, tempus): Endungen immer mit Deklination nennen (#532).
- Jedes lateinische Wort, auch in Merke und Rückmeldungen, steht im Wortblock der Seite oder einer früheren Seite (#532).
- Mehrdeutige Formen (puerī, nautae, puellae) nie mit nur einer Lesart erklären (#532).

Aus dieser App (Fachprüfung der Musterseite):

- Ein Genitiv kann im Lateinischen vor oder hinter dem Bezugswort stehen: „steht hinter“ nur fürs Deutsche sagen.
  Zwei Nomen auf -ae nebeneinander (Amīcae puellae) haben zwei Lesarten: das Prädikat im Singular und ein Akkusativ als
  Bezugswort machen sie eindeutig.
- Verben, bei denen ein Dativ des Vorteils natürlich ist (quaerere, parāre, emere, facere: „für jemanden …“), nie mit einem Genitiv auf
  -ae/-ī in einer Genitiv-Aufgabe (auch nicht in Lückenaufgaben; Creator, Checkpoint b); spätere Karten dürfen frühere Meldungen nicht widerlegen.
- „-ae/-ī kann … sein“ immer mit der Deklination (in der 3. Deklination ist -ī Dativ).
- `regel` nennt nie die Frage der richtigen Karte; sie fragt nach dem Weg dorthin.
- Rückmeldungen nennen Verben in der Form, die im Wortblock steht (dat „er, sie gibt“), nicht im Infinitiv, solange
  die Seite keinen Infinitiv einführt (Lernenden-Check).
- Ein Bildwort hat genau einen Namen („Funktionskarte“/„Karte“, nie „Merkkarte“) (Lernenden-Check).
- Eine Regel „Dativ bei esse = Besitzer“ widerlegt die Karte Zweck (praesidiō/ūsuī esse): „Person im Dativ bei
  esse“ sagen. Zwei Nomen auf -ēs (Nom./Akk. Pl.) in einem Satz haben zwei Lesarten (Fachprüfung Seiten 2–4).
- `accepted` kennt keine Varianten `(a|b)`: Jede Fassung ausschreiben; nur `source`/`target` expandieren Klammern
  (Lernenden-Check Kapitel 2; in Kapitel 1 und 2 nachgezogen).
- Kein Einheitstrick in Karte ziehen: auch ein Gefühl als Handelnder (īra Gāiī) und ein Mittel mit Adjektiv (magnīs saxīs),
  sonst gilt „Gefühl → Ziel“ und „Adjektiv → Beschaffenheit“.
- Der Ablativ des Vergleichs steht vor oder nach dem Komparativ (melle dulcior, maior patre): „Komparativ im selben
  Satz“ sagen, nie „davor“ oder „meist davor“; bei ille ist der Dativ illī, nicht -ō (Fachprüfung, Creator Kapitel 2).
- Beschaffenheit nie als Ablativ mit Adjektiv direkt beim Verb (Gāius mercātōrem magnā audāciā salūtat = Art und Weise,
  keine Karte): nur bei esse (Mercātor magnā audāciā est) oder an einem Nomen außerhalb des Verbs, z. B. als
  Apposition (virum magnā audāciā) (Creator, Checkpoint c Kapitel 2).
- Kartenbeispiele und Merke-Beispiele kommen in keiner Übung derselben Seite vor (pars mīlitum stand als Karte und als
  Aufgabe; Fachprüfung Kapitel 2).
- Jedes Wort im Kartenbeispiel hat in der App eine Bedeutung (clāmāre heißt „rufen“, nicht „schreien“); -que glossieren.
