---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Plan: latein-faelle, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-01. Explore, Plan, Code, Commit.*

## Goal

Lernende der Stufen 5-6 (1. und 2. Lernjahr Latein) lernen, dass ein lateinischer Fall im Satz verschiedene
Aufgaben haben kann: Sie bestimmen an einem Satz die Funktion von Genitiv, Dativ, Ablativ und Präpositionalausdruck
(„Kasus-Schubladen“ mit Funktionskarten) und wählen die passende deutsche Übersetzung.

## Key decisions

- Archetyp `explainer`: Lernende brauchen pro Funktion eine Erklärung mit Beispiel, bevor sie üben; Kapitel 2 baut
  Seiten an. Vom Orchestrator vor dem Start gesetzt (creator's words: „Archetyp `explainer` gesetzt“).
- Einheiten-App: `subject: latein`, kein `strand`, `explainerFocus: competency`; alle Seiten im Strang satzlehre
  (creator's words, Bauauftrag #533).
- Erste Version nur Kapitel 1 (5-6); Kapitel 2 (7-8) später als `increment/7-8`, nach Go (creator's words).
- Leitbild „Kasus-Schubladen“: ein Schrank mit einer Schublade je Fall, darin Funktionskarten (Name, Frage,
  Übersetzungsmuster) (creator's words). Die Karten aus #532 (Subjekt, Akk.-Objekt, Dat.-Objekt) liegen schon grau in
  ihren Schubladen; jede Seite legt neue Karten dazu (guess).
- Zwei Vue-Bausteine nach Vorbild #532 (guess): `Schubladen` (nur Anzeige, HTML/CSS) und `KarteZiehen`
  (Übungsbaustein: Schublade öffnen = Fall wählen, Karte ziehen = Funktion wählen), vom Creator bestätigt. Grund: Zwei-Schritt-Antwort
  (Fall, dann Funktion) mit Schubladenbild kann kein eingebauter Block.
- Geschichte: erfunden, Schreibstube am Forum in Rom, Lucia (11), Aulus (12), Tante Flavia (creator's words: „ja, als
  erfunden gekennzeichnet“).
- Sprache: nur Deutsch; Latein als Beispielsprache mit Makrons (creator's words: gemeinsame Regeln).
- Kein Hören/Sprechen: keine Stimme für Latein, Reflexionssprache (creator's words).
- Kein `scope`: keine `open-task`, kein Material des Creators (structure.md „`scope`“) (guess).

## Notes

### Fach, Strang, Kompetenzen

- Fach `latein`, Karte `map/latein.yaml` (lernapps/apps, Klon vom 2026-12-01, und
  https://lernapps.net/apps/map/latein.json): `explainerFocus: competency` → Einheiten-App, alle Kompetenzen im Strang
  `satzlehre`. Keine der sechs Kompetenzen hat bisher eine App (`practisedBy` leer).
- Der Bauauftrag #533 bringt die Kompetenzen mit (map-assignment: Inhalt vom Creator). Abgedeckt:

Kapitel 1 „Genitiv, Dativ, Ablativ“ (5-6), erste Version:

| Seite | id | Schritt / öffnet | requires | „Ich kann …“ (Karte) |
|---|---|---|---|---|
| das-brauchst-du | `recap: [latein/attribut, latein/objekte, latein/adverbiale-bestimmung]` | – | – | (drei Sätze der Karte) |
| genitiv-attribut | `genitiv-attribut` | 5-6/5, öffnet 1 | attribut | einen Genitiv als Attribut erkennen und übersetzen, zum Beispiel villa domini „das Landhaus des Herrn“. |
| dativ-weitere-funktionen | `dativ-weitere-funktionen` | 5-6/5, öffnet 1 | objekte | den Dativ des Besitzers, des Zwecks und des Vorteils erkennen und übersetzen, zum Beispiel mihi liber est „ich habe ein Buch“. |
| praepositionen | `praepositionen` | 5-6/5, öffnet 4 | adverbiale-bestimmung | Präpositionen mit Akkusativ und mit Ablativ unterscheiden und Präpositionalausdrücke übersetzen. |
| ablativ-funktionen | `ablativ-funktionen` | 5-6/6, öffnet 3 | praepositionen | den Ablativ ohne Präposition als Mittel, Grund, Trennung, Ort oder Zeit erkennen und passend übersetzen. |

Kapitel 2 „Neue Karten für Genitiv und Ablativ“ (7-8), später: `genitiv-weitere-funktionen` (requires
genitiv-attribut; Karte: subiectivus, obiectivus, partitivus), `ablativ-weitere-funktionen` (requires
ablativ-funktionen; Karte: Beschaffenheit, Vergleich). Hinweis: Der Bauauftrag nennt für Kap. 2 „partitivus/obiectivus/
qualitatis“, die Karte „subiectivus, obiectivus, partitivus“ beim Genitiv und den Ablativ der Beschaffenheit
(= qualitatis) beim Ablativ. Im Inkrement gilt die Karte.

- Wiederholung: `attribut`, `objekte`, `adverbiale-bestimmung` übt #532 (https://rdmueller.github.io/latein-saetze/),
  dort noch nicht als `practisedBy` eingetragen → Sammel-Wiederholung „Das brauchst du hier“ am Kapitelanfang, ohne
  Setting, Figuren und Bild (`recap-no-setting`), mit Link auf #532.
- Formen: nur, was #529 Kap. 1–3 (a-, o-, 3. Dekl., u-, e-Dekl., i-Stämme, Zahlwörter, Adjektive), #531 Kap. 1–4
  (Präsens, Imperfekt, Perfekt, Plusquamperfekt, esse/posse, ferre, īre, velle) und #530 Kap. 1 (ego, tū, nōs, vōs,
  is/ea/id, Possessiv, sē/sibi/suus) lehren. Formen, die #529 erst in Stufe 7-8 lehrt (u-Dekl. metū, ūsuī; i-Stamm
  mare; prīmus), stehen nur mit Glosse (guess).
- Begriffe, Bedeutungen und Längen wie in #529–#532 (Content-Guides gelesen 2026-12-01).

### Seiten und Voraussetzungen

- Ein Kapitel, fünf Seiten: Wiederholung, dann eine Seite je Kompetenz in der Reihenfolge der Karte (Schritt 5, 5, 5,
  6). Genitiv vor Dativ, weil der Genitiv-Schublade noch keine Karte hat (leerste Schublade zuerst); Präpositionen
  vor Ablativ nach `requires`.
- genitiv-attribut braucht: Attribut (Wiederholung), Genitivformen a-/o-/3. Dekl. (#529, Link).
- dativ-weitere-funktionen braucht: Dativobjekt (Wiederholung), Dativformen, mihi/tibi/nōbīs/vōbīs/eī (#530, Link),
  esse (#531, Link).
- praepositionen braucht: adverbiale Bestimmung (Wiederholung), Akkusativ- und Ablativformen (#529, Link).
- ablativ-funktionen braucht: praepositionen (Vorseite), Ablativformen (#529, Link).

### Wie Lernende hinkommen, welche Fehlvorstellung die Rückmeldung fängt

- genitiv-attribut: Sie vergleichen „vīlla“ allein und „vīlla dominī“ und fragen „Wessen?“; sie leiten das Muster
  „der/des …“ selbst ab, indem sie die Karte an zwei Sätzen ausprobieren. Fehlvorstellung: -ī/-ae immer als Nom. Pl.
  lesen (dominī „die Herren“) oder den Genitiv als eigenes Satzglied ans Prädikat hängen.
- dativ-weitere-funktionen: Sie übersetzen „Mihi liber est“ erst wörtlich („Mir ist ein Buch“) und merken, dass das
  Deutsch holpert → Karte „Besitzer: Wer hat? → ‚ich habe‘“. Zweck und Vorteil über die Frage „Wozu?/Für wen?“.
  Fehlvorstellung: jeden Dativ als „Wem?“-Objekt übersetzen; beim Besitzer das Buch zum Subjekt des deutschen
  Satzes machen.
- praepositionen: Sie sortieren Präpositionalausdrücke nach der Endung des Nomens (Akk. -am/-um/-em, Abl. -ā/-ō/-e)
  und entdecken bei *in* zwei Fragen (Wohin? / Wo?). Fehlvorstellung: in immer „in“ übersetzen; die Präposition
  ohne ihren Fall lernen; in + Akk. als „wo?“.
- ablativ-funktionen: Sie sehen fünf Ablative ohne Präposition, stellen jedem die Fragen Womit? Weshalb? Woher? Wo?
  Wann? und finden die passende Karte am Sinn des Satzes. Fehlvorstellung: Ablativ immer „mit“ übersetzen; die
  Funktion an der Endung statt am Sinn bestimmen; nur eine deutsche Präposition gelten lassen.

### Prüfungen in Code (was ich behoben habe)

- Musterseite, Fachprüfung: zweideutige Sätze in Karte ziehen ersetzt (Amīcae puellae rīdent; stilum Lūciae quaerit),
  Genitiv-Stellung nur fürs Deutsche, Deklination bei -ae/-ī, Regeltexte ohne Lösung, Kartenbeispiele (Gaudiō rīdet,
  hieme, -que). Creator: gen-luecke ohne quaerit.
- Musterseite, Lernenden-Check: Einstieg nicht mehr per Sg./Pl. lösbar, ein Name für die Karten, Bezugswort erklärt,
  Fokus ≠ Auswahl, Aufgaben starten bei 1, Textmenge < 350.
- Seiten 2–4, Fachprüfung: „Mīlitēs hostēs …“ zweideutig → hostem; Glosse marī/-que/metū; Akk.-Präpositionen auch „Wo?“;
  „Dativ bei esse = Besitzer“ widerlegte die Karte Zweck → „Person im Dativ bei esse“; Regeltexte ohne Kartenfrage;
  fehlende Meldungen (Zweck, Trennung, in mit Abl.); weitere Übersetzungsvarianten; nur ein Bote.
- Ganze App, Lernenden-Check: Legende nennt jetzt auch Karten früherer Seiten (dünner Rahmen); Herkunft der grauen Karten
  richtig; Recap-Übung ohne ganze Übersetzung; Rückmeldungen ohne Lösung (Dativ); Bildunterschriften passen zum Text;
  ein Sohn statt Söhne; Wegbeschreibung ohne Aulus als Begleiter; Cornelia statt Flavia am Tor; puer im Wortblock;
  Ablenker in abl-fragen; „Kapitel 1“ → „dieses Kapitel“; Grund „Weshalb? Warum?“.
- Bewusst gelassen: Hinweis „erfunden“ steht in intro und auf der ersten Inhaltsseite (Regel); Flavia mit grauen
  Haaren (Content-Guide); „Loslegen“ überspringt die Wiederholungsseite (Laufzeit, `recap-no-setting`).

### Wie Lernende üben

- Muster aus `foreign-languages.md`, angepasst an Latein als Reflexionssprache (kein Hören/Sprechen, keine
  Kommunikationssituation): Funktion erkennen (Karte ziehen: Fall, dann Funktion), Frage zuordnen (matching
  Wortgruppe → Frage), Übersetzung wählen (single-choice, drei deutsche Sätze), Form wählen (`language-task`
  `choice`: Präposition oder Endung in der Lücke), Stimmt das? (`true-false` mit `hint`), Übersetzen ins Deutsche
  (`language-task` `to-source`, alle gleichwertigen Varianten), Alle Möglichkeiten (multiple-choice).
- Jede Seite: mind. 4 Übungen leicht → schwer, Einstieg vor der Regel, Mischung von Seite zu Seite anders.

### Umfang

- Drin: Funktionen von Genitiv (possessivus als Attribut), Dativ (Besitzer, Zweck sparsam, Vorteil), Präpositionen
  mit Akk. (ad, in [wohin?], per, post, ante, contrā, prope) und mit Abl. (ā/ab, cum, dē, ē/ex, in [wo?], sine,
  prō), Ablativ ohne Präposition (Mittel, Grund, Trennung, Ort nur feste Fälle wie terrā marīque, Zeit wie eō annō,
  prīmā lūce).
- Draußen: Kasusformen (#529), Satzglieder als Thema (#532), Ablativus absolutus (#534), Genitiv partitivus/obiectivus/
  subiectivus und Ablativ der Beschaffenheit/des Vergleichs (Kap. 2), Ablativ der Begleitung/Art und Weise ohne
  Präposition (Karte fordert ihn nicht; cum + Abl. steht bei den Präpositionen), doppelter Dativ (nicht verlangt),
  Lokativ (Rōmae).
- Datenumfang: alle Funktionen, die die Karte in den vier „Ich kann“-Sätzen nennt; Präpositionen: die 14 aus dem
  Bauauftrag (7 mit Akk., 7 mit Abl., in doppelt). Keine weiteren (apud, inter, sub …) in Kap. 1 (guess).
- Sprachen: Deutsch; lateinische Beispiele mit Makrons. Übersetzungen: alle gleichwertigen deutschen Präpositionen
  (mit/durch, aus/vor, von/aus) gelten.

### Quellen

- Lernlandkarte Latein (siehe oben), gelesen 2026-12-01.
- Content-Guides #529–#532 (Klone rdmueller/latein-deklination, -konjugation, -pronomen, -saetze; nur gelesen).
- en.wiktionary.org (`action=raw`, Kopfzeilen la-noun/la-verb/la-prep …), 2026-12-01: Längen jedes Lemmas, Liste im
  Content-Guide.
- Wikipedia (de) „Ablativ“, Abschnitt Latein (`action=raw`, 2026-12-01): ablativus instrumenti „Womit? Wodurch?“,
  übersetzt mit „mit“ oder „durch“, nie bei Personen; separativus „Woher? Wovon?“; Lokativ/Ortsangabe als
  Grundfunktion. Grund (causae) und Zeit (temporis) stehen dort nicht im gelesenen Teil → aus Karte (iCan) und
  Bauauftrag (Fragen „Weshalb?“, „Wann?“).
- Wikipedia (de) „Genitiv“, Abschnitt Genitivus possessivus: Frage „Wessen …?“.
- Wikipedia (de) „Dativ“, Abschnitte dativus commodi, possessivus, finalis: beschreibt den deutschen Dativ; die
  lateinischen Muster („mihi est“ → „ich habe“) kommen aus Karte und Bauauftrag (Zweitquelle für Latein: unchecked).
- Die Weiterleitungen „Dativus possessivus“ u. a. lieferten einen Wikimedia-Fehler: nicht gelesen.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] (skipped: Archetyp vom Orchestrator vor dem Start gesetzt) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Plan freigegeben. Schubladen mit grauen #532-Karten, Karte = Name · Frage · Muster · Beispiel, Fehlvorstellungen genau richtig; Kap. 2 nach der Karte: ja. Geschichte Schreibstube am Forum mit Lucia (11), Aulus (12), Tante Flavia – ja, als erfunden gekennzeichnet. Zwei Bausteine Schubladen und KarteZiehen – ja; KarteZiehen nicht über die Endung allein lösbar.

### Answers

Quelle: der Bauauftrag des Orchestrators (Creator) zu lernapps/apps#533, Nachricht vom 2026-12-01 („creator's words“).

- Goal: „Ich weiß, dass ein lateinischer Fall im Satz verschiedene Aufgaben haben kann, und wähle die passende
  Funktion und Übersetzung.“
- Learners: „Fach `latein` … Stufen 5-6, 7-8 … Latein ist die 2. Fremdsprache am Gymnasium; 5-6 = 1. und 2.
  Lernjahr. Reflexionssprache.“
- Model and focus: „Nimm das Satzbild von #532 als Bezug auf (Funktionskarte = Antwort auf die Frage des
  Satzglieds), ohne es nachzubauen.“ Fokus: „Kasus-Schubladen: Jeder Fall ist eine Schublade mit Funktionskarten.“
- Hurdles: „Übersetzungen ohne Zwang zu einer einzigen deutschen Präposition (mit/durch/vor) – alle gleichwertigen
  akzeptieren“; „*in* mit Akk. vs. Abl. (wohin/wo) ist der Kern“; „dativus finalis nur, wo eindeutig; doppelter Dativ
  nicht verlangen“. Weitere Fehler aus den Schwester-Apps (Gen.-Lesart bei -ī/-ae) (guess).
- Content: Ich schreibe ihn aus Karte, Bauauftrag und Wiktionary; kein eigenes Material des Creators.
- Amount: „Erste Version = nur Kapitel 1 (5-6) … Kapitel 2 später als `increment/7-8`, erst nach meinem Go.“
- Languages: Deutsch (gemeinsame Regeln: deutsche Erklärung, Latein mit Makrons).
- Look and feel: fixed by the archetype.
- Terms: „Kasus-Schubladen“, „Schublade“, „Funktionskarte“ (Name der Funktion, Frage, deutsches
  Übersetzungsmuster) (creator's words); dazu aus #532 Satzglied, Baustein, Frage (guess).
- Finding the app: (guess) „Latein Kasusfunktionen“, „Ablativ Funktionen“, „Dativ des Besitzers“, „Präpositionen
  mit Akkusativ und Ablativ“, „Genitivattribut“ – im Checkpoint vorgelegt.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Creator-Antworten #533 – Plan freigegeben. … Nächster Halt: Musterseite genitiv-attribut + Recap (b).

### Content method

Vom Creator am 2026-12-01 freigegeben (Checkpoint a). Zusätze des Creators: `KarteZiehen` nicht über die Endung
allein lösbar (gleiche Endung, verschiedene Funktion: Abl. Mittel vs. Zeit vs. Trennung); Ablativ des Mittels nie bei
Personen; Ort ohne Präposition nur in festen Wendungen; Dativus finalis nur in ein, zwei eindeutigen Wendungen;
Formen aus Stufe 7-8 (metū, ūsuī, prīmā) mit Glosse.

- **Kapitel und Seiten** (`src/kasus/`, Kapitel-id `kasus` (guess)): `das-brauchst-du` (recap), `genitiv-attribut`,
  `dativ-weitere-funktionen`, `praepositionen`, `ablativ-funktionen`. Kapitel 2 kommt später als Ordner
  `src/neue-karten/` mit eigenen Karten im selben Datensatz.
- **Abschnitte jeder Inhaltsseite:** `einstieg` (Szene, „Nach dieser Seite kannst du …“, Einstiegsaufgabe vor der
  Regel), `schrank` (Erklärung mit dem Baustein `Schubladen`, neue Karten markiert; Tabelle ≤ 2 Spalten; Merke nur für
  die typische Verwechslung), `woerter` (Aussprache als Text, `vocabulary` „Wörter für die Übungen“), `uebung`
  (mind. 5 Übungen leicht → schwer, letzte in der Geschichte, Schluss: was als Nächstes kommt). Letzte Seite
  zusätzlich `rueckblick`: der ganze Schrank nach Kapitel 1.
- **Daten** `src/data/karten.yaml`: je Funktionskarte `{ id, fall, name, frage, muster, beispiel, uebersetzung,
  seite, bekannt }` (`bekannt: true` = Karte aus #532, grau). Kein Feld `de`. Kapitel 2 hängt Karten an.
- **Figur `Schubladen`** (Vue, nur Anzeige, HTML/CSS): Was ist das Ganze? Der Schrank = alle Fälle; eine Schublade =
  ein Fall; eine Karte = eine Aufgabe, die dieser Fall im Satz haben kann (Name, Frage, Übersetzungsmuster, Beispiel).
  Grau = bekannt aus #532, dicker Rahmen + Wort „neu“ = neu auf dieser Seite (zwei Merkmale, Legende). Lernhandlung:
  Lernende lesen eine neue Karte, vergleichen sie mit den Karten derselben Schublade und erkennen: gleicher Fall,
  andere Frage, andere Übersetzung. Props: `karten` (`{ data: karten }`), `bis` (Seiten-id), `neu` (ids), `texte`.
  Zeigt nur Erklärbeispiele, nie einen Übungssatz.
- **Übungsbaustein `KarteZiehen`** (Vue, Logik `.ts`, Test): Satz mit markierter Wortgruppe → Schublade wählen (Fall)
  → Karte wählen (Funktion). Prüft beides; kann nicht prüfen, ob eine eigene deutsche Übersetzung stimmt (das machen
  `language-task`s). `reason`: Meldung zur falschen Schublade (z. B. -ō Dativ oder Ablativ) oder zur falschen Karte,
  mit Regel und fremdem Beispiel. Warum kein eingebauter Block: zwei abhängige Wahlen (Karte hängt an der Schublade)
  und das Schubladenbild; ein single-choice mit 15 Kombinationen wäre unlesbar.
- **Muster** (aus `foreign-languages.md`, angepasst): Karte ziehen (`KarteZiehen`, erkennen) · Frage zuordnen
  (`matching`, rechts ≤ 35 Zeichen) · Übersetzung wählen (`single-choice`, drei deutsche Sätze) · Lücke wählen
  (`language-task` `choice`, `mistakes.answer` = Lückenwort) · Stimmt das? (`true-false` + `hint`) · Alle richtigen
  Übersetzungen (`multiple-choice`, jede Option mit `info`) · Übersetzen ins Deutsche (`language-task` to-source,
  Varianten `(mit|durch)`, `form: { punctuation: ok, case: ok }`).
- **Wörter:** Bedeutungen und Längen wie in #529–#532; neue Lemmata in Wiktionary geprüft, Liste im Content-Guide;
  Wortblock auf der Seite des ersten Vorkommens.
- **Kein Hören/Sprechen:** Latein hat keine Stimme; Aussprache (restituiert) als Text vor dem Wortblock.
- **Typische Fehler mit eigener Meldung:** -ī/-ae als Nom. Pl. statt Gen. (genitiv); Dativ immer „Wem?“ (dativ);
  in + Akk. als „wo“ (präpositionen); Ablativ immer „mit“ (ablativ).
- **Wiederholung** `das-brauchst-du`: `recap: [latein/attribut, latein/objekte, latein/adverbiale-bestimmung]`, Text
  mit den drei „Ich kann“-Sätzen, Tabelle Satzglied → Frage, Link auf #532 und #529, genau eine Übung
  (`matching`), ohne Setting, Figuren, Bild.

Engagement je Seite:

- genitiv-attribut — Einstieg: In der Fundkiste der Schreibstube liegt eine Wachstafel mit „tabula Aulī“; wem gehört
  sie? (Antwort: Aulus; Grund: -ī = Genitiv „des Aulus“). Wechsel: Schrank ansehen → Karte ziehen → übersetzen.
  Belohnung: erste Karte in der leeren Genitiv-Schublade. Geschichte: Lucia und Aulus geben Fundsachen zurück; weiter
  zum Brief einer Kundin.
- dativ-weitere-funktionen — Einstieg: Kundin schreibt „Mihi equus est.“; drei deutsche Sätze zur Wahl. Wechsel:
  wörtlich vs. gutes Deutsch vergleichen → Karten → Lücken → übersetzen. Belohnung: drei neue Dativ-Karten neben dem
  bekannten Dativobjekt. Geschichte: Antwortbrief; weiter: ein Bote braucht den Weg.
- praepositionen — Einstieg: „in forum“ oder „in forō“: welcher heißt „auf das Forum“? Wechsel: sortieren
  (Akk./Abl.) → Lücke wählen → Karte ziehen → Wegbeschreibung übersetzen. Belohnung: Akk.- und Abl.-Schublade bekommen
  Präpositionskarten. Geschichte: Wegbeschreibung für einen Boten; weiter: Brief von Onkel über seine Reise.
- ablativ-funktionen — Einstieg: „Avunculus nāve vēnit.“ Womit kam der Onkel? Wechsel: Fragen zuordnen → Karte
  ziehen → alle richtigen Übersetzungen → übersetzen. Belohnung: Rückblick mit dem ganzen Schrank. Geschichte: Brief
  des Onkels wird vorgelesen; Ende von Kapitel 1.

Geschichte (guess; erfunden, in `intro` und auf der ersten Inhaltsseite so gesagt): Rom, Schreibstube am Forum.
Lucia (11, braune Locken, gelbe Tunika) und ihr Bruder Aulus (12, kurze schwarze Haare, grüne Tunika) helfen ihrer
Tante Flavia (Schreiberin, graue Haare, rote Palla), Briefe und Wachstafeln zu lesen. Szenenbilder je Inhaltsseite
(eigene Zeichnung, CC BY 4.0, ohne Schrift).

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Muster: Bausteine Schubladen und KarteZiehen (Logik, Tests, Tastatur, aria-live, 360 px), Daten karten.yaml, Recap das-brauchst-du und Seite genitiv-attribut komplett; zeigt den Schrank mit der ersten Genitiv-Karte
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Musterseite genitiv-attribut: Ja, freigegeben – mit einer Korrektur (gen-luecke: kein Verb mit Nähe zum Dativ des Vorteils; alle -ae/-ī-Sätze darauf prüfen), dann die übrigen Seiten und Szenenbilder nach diesem Muster.
- [x] Seite dativ-weitere-funktionen: drei neue Dativ-Karten, Übungen, Wortblock
- [x] Seite praepositionen: Präpositionskarten in Akk.- und Abl.-Schublade, in + Akk./Abl., Übungen
- [x] Seite ablativ-funktionen mit Rückblick: fünf Ablativ-Karten ohne Präposition, ganzer Schrank
- [x] Szenenbilder der vier Inhaltsseiten (eigene Zeichnung, ohne Schrift, unten 50 px frei)
<!-- tasks: pages (4 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Merge liegt jetzt beim Menschen. Ab jetzt nichts mehr auf work pushen. Nach dem Merge Deploy, Adresse, Retro, Plan-PR (neuer Branch auf main-Basis), main-SHA an mich.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Der Creator will den Plan-Commit als eigenen PR von increment/retro-v1 nach main, nicht als Push auf main) Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Eintrag im Fork bereit, Listing-Prüfung bestanden; Listing-PR öffnet der Mensch.
- [x] (skipped: Der Plan geht mit dem PR von increment/retro-v1 nach main, nicht als Push auf main) If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# entries/latein-faelle.yaml; Commit der veröffentlichten Version: b0a3f73 (main)
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: Was die Fälle leisten
subject: latein
grades: [6, 7, 8]
summary: >-
  Ein lateinischer Fall kann im Satz verschiedene Aufgaben haben. Im Schrank der Fälle sammelst du Funktionskarten für
  Genitiv, Dativ und Ablativ und für die Präpositionen: Name, Frage und wie du übersetzt. In der Übung „Karte ziehen“
  öffnest du die Schublade des Falls und ziehst die Karte, die zum Satz passt.
url: https://rdmueller.github.io/latein-faelle/
keywords:
  - Kasusfunktionen
  - Genitivattribut
  - Dativ des Besitzers
  - Präpositionen mit Akkusativ und Ablativ
  - Ablativ Funktionen
creator: { name: "Ralf D. Müller", url: "https://github.com/rdmueller" }
source: https://github.com/rdmueller/latein-faelle
fitness: { account: false, install: false, storage: device, thirdParty: none, checked: false }
```

## Retrospective

### Phases reached

Commit; Checkpoints Recherche+Plan (a, zusammen), Musterseite (b) und Veröffentlichen (c) bestanden. PR #1 vom
Menschen als Squash-Commit b0a3f73 auf main gemergt; Pages-Lauf erfolgreich, die App ist unter
https://rdmueller.github.io/latein-faelle/ online (geprüft: HTTP 200, Titel „Was die Fälle leisten“). Den
Listing-PR in lernapps/apps öffnet der Mensch (Eintrag im Fork des Orchestrators, Listing-Prüfung bestanden).
Live geprüft bei 360 px: Startseite, Recap, vier Inhaltsseiten, Selbsteinschätzung und Medienübersicht antworten mit
200, kein seitliches Scrollen, keine Skriptfehler, alle Bilder geladen. Die App hat ein Kapitel: Die Einschätzung
steht unter /einschaetzung/ (/kasus/einschaetzung/ gibt es nicht, wie vorgesehen).

### Creator turns after the plan

3: (1) Musterseite freigegeben mit einer Korrektur (gen-luecke: kein Verb mit Nähe zum Dativ des Vorteils, alle
-ae/-ī-Sätze darauf prüfen); (2) Veröffentlichen-Checkpoint bestätigt, Merge liegt beim Menschen; (3) zum
Copilot-Review: Recap-Tabelle „Satzteile“ jetzt ändern, `lernapps.init` nicht in der App umgehen (Tooling-Fund).

### Where I had to guess

- Kapitel-id `kasus`; Nominativ-Schublade mit grauer Subjekt-Karte; Karten aus #532 als Stufe 0.
- Formen aus #529-Stufe 7-8 (metū, ūsuī, marī, prīmus) nur mit Glosse.
- Nur die 14 Präpositionen des Auftrags; kein `scope` (keine open-task, kein Material).
- Kartenbeispiel-Wörter ohne Wortblock-Eintrag, weil jede Karte ihre Übersetzung zeigt (Fachprüfer hatte das
  bemängelt; im Content-Guide vermerkt).
- Story-Details über den Auftrag hinaus: Kundin Cornelia (Bäuerin), Onkel Gaius (Bruder der Mutter), ein Bote.
- Plan-Aufgabe „Selbsteinschätzung“ versehentlich vor der Arbeit abgehakt (`plan done` ohne Undo); Arbeit danach
  nachgeholt und committet.
- `lernapps plan skip` mit einem Grund, der „: “ enthält, schreibt eine Zeile, die der eigene pre-commit-Check als
  umformulierte Aufgabe ablehnt; Grund ohne Doppelpunkt neu gesetzt (Tooling-Fund).
- `lernapps create` entfernte `lernapps.init` aus package.json (AGENTS.md verweist darauf): nicht umgangen, an
  Tooling gemeldet.
- Auftrag nannte für Kap. 2 „qualitatis“ beim Genitiv; die Karte hat ihn als Ablativ der Beschaffenheit – Creator: die
  Karte gilt.
