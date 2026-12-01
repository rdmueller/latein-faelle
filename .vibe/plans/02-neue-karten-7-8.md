---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: neue-karten-7-8

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-01. Explore, Plan, Code, Commit.*

## Goal

Lernende der Stufe 7-8 bekommen fünf neue Funktionskarten: Genitivus subiectivus, obiectivus und partitivus sowie
Ablativ der Beschaffenheit und des Vergleichs. Sie bestimmen diese Funktionen im Satz (Karte ziehen) und übersetzen
passend, auch wenn ein Genitiv wie amor patris zwei Lesarten hat.

## Key decisions

- Kapitel 2 `neue-karten` „Neue Karten für Genitiv und Ablativ“, zwei Seiten, Karten mit `stufe` 5 (Genitiv) und 6
  (Ablativ) im bestehenden Datensatz; Bausteine `Schubladen` und `KarteZiehen` unverändert (creator's words: „So wie in
  deinem Content-Guide geplant. Die Karte gilt.“).
- `lernapps update` als erster, eigener Commit (creator's words): tooling 0.21.1, app-templates 0.36.0; neu: „Loslegen“
  führt jetzt auch über die Wiederholungsseite (Banner mit Sprung zur ersten Lernseite).
- Kein Recap im Kapitel 2: beide `requires` (genitiv-attribut, ablativ-funktionen) stehen in Kapitel 1 dieser App.
- Komparative (maior, altior, longior, celerior …) lehrt die Karte erst in 9-10 (`komparation-adjektive`): nur mit
  Glosse, kein `ahead` (es ist kein `requires` der Seite) (creator's words: „sonst mit Glosse“).
- Formen aus #529 Stufe 7-8 (u-, e-Deklination, i-Stämme, Zahlwörter) jetzt ohne Glosse (creator's words); Guide
  anpassen.
- Kartennamen deutsch ohne Latein wie in Kapitel 1: Handelnder, Ziel, Teil vom Ganzen, Beschaffenheit, Vergleich; die
  lateinischen Schulbegriffe einmal im Erklärtext (creator's words).
- Geschichte (creator's words: „Ja, Onkel Gaius erzählt von seiner Reise“; jede Reiseangabe vorher prüfen): weiter in der Schreibstube; Onkel Gaius ist zurück und erzählt von seiner Reise, Lucia und Aulus
  (jetzt Stufe 7-8, gleiche Figuren) schreiben mit. Je Seite ein Szenenbild im bestehenden Stil, Gaius neu gezeichnet.
- Kapitel 1 bleibt inhaltlich unverändert (creator's words).
- Kein `scope`: weiterhin keine open-task und kein Material des Creators (guess, wie Plan 01).
- Branch heißt `increment/7-8` (creator's words), nicht `increment/<NN>-<name>`.

## Notes

### Kompetenzen (Karte `map/latein.yaml`, latein.json gelesen 2026-12-01)

Kapitel 2 `neue-karten` „Neue Karten für Genitiv und Ablativ“ (7-8), Ordner `src/neue-karten/`:

| Seite | id | Stufe/Schritt | requires | „Ich kann …“ |
|---|---|---|---|---|
| genitiv-weitere-funktionen | `genitiv-weitere-funktionen` | 7-8/1 | genitiv-attribut (Kap. 1) | den Genitivus subiectivus, obiectivus und partitivus unterscheiden und passend übersetzen. |
| ablativ-weitere-funktionen | `ablativ-weitere-funktionen` | 7-8/1 | ablativ-funktionen (Kap. 1) | den Ablativ der Beschaffenheit und des Vergleichs erkennen und übersetzen. |

- `komparation-adjektive` steht in 9-10 (requires adjektive-dritte-deklination) und hat noch keine App → Komparative auf
  der Ablativ-Seite glossieren.
- Neue Karten (Datensatz `src/data/karten.yaml`):
  - Stufe 5, Genitiv: „Handelnder“ (Schulbegriff Genitivus subiectivus, einmal im Text) – „Wer tut oder fühlt es?“ – „des, der …“ (amor patris: der Vater liebt);
    „Ziel“ (Genitivus obiectivus) – „Wen oder was trifft es?“ – „zu, vor, nach …“ oder ein zusammengesetztes Wort (amor patriae: Vaterlandsliebe) (amor patris: die Liebe zum Vater);
    „Teil vom Ganzen“ (Genitivus partitivus) – „Wovon ein Teil?“ – „von, unter …“ oder ohne Präposition (pars mīlitum, satis
    cibī, nihil novī).
  - Stufe 6, Ablativ: „Beschaffenheit“ – „Was für ein …? Wie beschaffen?“ – „von, mit …“, immer mit Adjektiv (vir magnā
    virtūte); „Vergleich“ – „Als wer oder was?“ – „als …“ nach Komparativ (maior patre = größer als der Vater; gleich:
    maior quam pater).

### Prüfungen in Code (was ich behoben habe)

- Musterseite, Fachprüfung: narrat/amat ohne Bedeutung, Merke und Kartenbeispiel nutzten Übungswörter, Lucia war
  nicht auf der Reise, „größer als alle Schiffe in Ostia“ gestrichen, Varianten.
- Musterseite, Lernende Kl. 8/9: Legende über den Schrank (alle Seiten), Ähnlichkeit Handelnder/Subjekt erklärt, zwei
  Ablativ-Sätze in Karte ziehen, Meldungen ohne Kartenfrage, Fallmeldung bei falscher Schublade. Creator: hostium-Meldung
  mit -ium/-um.
- Ablativ-Seite, Fachprüfung: „Komparativ davor“ falsch (Ablativ steht vor oder nach dem Komparativ), illī statt -ō, „Person im Dativ bei
  esse“, zweideutiger Satz mit laudat, Kartenbeispiele in Übungen, Cue ohne Entsprechung im Latein.
- Kapitel 2, Lernende: `accepted` mit (a|b) wurde nicht expandiert → in allen Seiten ausgeschrieben (auch Kapitel 1);
  Einheitstricks (Gefühl → Ziel, Adjektiv → Beschaffenheit) mit īra Gāiī und magnīs saxīs aufgebrochen; Flavia im Bild,
  Gaius zeigt; Hinweis auf die Selbsteinschätzung; Ort-Karte „in dieser App“.
- Offen gelassen: Die Selbsteinschätzung zieht bei Karte ziehen auch Sätze mit Karten aus Kapitel 1 (Laufzeit wählt aus
  allen Aufgaben des Blocks); die „Lösung“ zeigt Varianten roh als (hat|haben) (Laufzeit, Tooling-Fund).

### Didaktik und Fehlvorstellungen

- subiectivus/obiectivus: an *amor patris* zeigen, dass beide Lesarten möglich sind; der Satz entscheidet. Ehrlich:
  manchmal bleibt es offen. Übungen nur mit Sätzen, deren Kontext eindeutig ist (metū hostium fugiunt = aus Furcht vor den
  Feinden; adventus Gaiī = Gaius kommt). Fehlvorstellung: jeder Genitiv ist „des …“ (Besitzer).
- partitivus: Mengenwörter (pars, satis, nihil, multitūdō, cōpia) und ihr Genitiv; Fehlvorstellung: „nichts des Neuen“
  wörtlich; Übersetzung „nichts Neues“, „genug Essen“, „ein Teil der Soldaten“.
- Beschaffenheit: Ablativ + Adjektiv bei einem Nomen (Attribut!), fragt „Was für ein …?“; Abgrenzung zum Mittel (Kap. 1:
  Womit?). Genitivus qualitatis nur erwähnt (vir magnae virtūtis), kein Karte, kein Baustein.
- Vergleich: Komparativ + Ablativ = Komparativ + quam + gleicher Fall; Fehlvorstellung: Ablativ nach Komparativ als
  Mittel („größer mit dem Vater“).

### Umfang

- Drin: die fünf Funktionen der Karte. Draußen: Genitivus qualitatis als Karte, Ablativus mensurae (multō maior),
  Superlativ, Bildung der Komparative (9-10), weitere Genitive (Genitiv bei Verben, pretii).
- Komparative nur: maior (größer), altior (höher), longior (länger), celerior (schneller), fortior (tapferer), pulchrior
  (schöner) – mit Glosse.
- Sprache: Deutsch, Latein mit Makrons; keine Hör-/Sprechaufgaben.

### Quellen

- Lernlandkarte Latein (s. o.), Content-Guide dieser App, Plan 01.
- en.wiktionary.org (`action=raw`), 2026-12-01: amor, patria, cūra, adventus (u-Dekl.), pars (3., f.), satis, nihil,
  novus, cibus, virtūs, vir, corpus, mōns (i-Stamm), sentīre, laus, imperātor, mulier, ingenium, audācia, multitūdō,
  cōpia, homō, animus, Komparative maior (Wiktionary ohne Makron), altior, longior, celerior, fortior, pulchrior; quam.
- Wikipedia (de) „Genitiv“ (Abschnitte Genitivus subiectivus/obiectivus/partitivus) und „Ablativ“ (Latein): in Code vor
  der ersten Seite öffnen (unchecked).

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: Keine neue Seitenart, kein neuer Baustein und keine neue Übungsart; der Guide deckt alles ab) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Go für Recherche und Plan, mit zwei Änderungen. Kartennamen wie Kapitel 1 deutsch ohne Latein, Handelnder statt Täter, Ziel, Teil vom Ganzen oder geteiltes Ganzes (eins wählen), Beschaffenheit, Vergleich; lateinische Fachwörter einmal im Text. Geschichte mit Onkel Gaius ja, jede Reiseangabe prüfen.

### Answers

Quelle: Go des Orchestrators (Creator), Nachricht vom 2026-12-01 („creator's words“).

- Kompetenzen: „Kapitel 2 `neue-karten` „Neue Karten für Genitiv und Ablativ“: `genitiv-weitere-funktionen` mit
  Genitivus subiectivus, obiectivus und partitivus; `ablativ-weitere-funktionen` mit Ablativ der Beschaffenheit und des
  Vergleichs.“ Stufe 7-8.
- Hürden/Beispiele: „Genitivus subiectivus und obiectivus an einem Wort zeigen, das beides zulässt (amor patris), und
  im Kontext entscheiden lassen. Dabei ehrlich sagen, dass es manchmal offen bleibt.“ – „Partitivus mit Mengenwörtern
  (pars mīlitum, satis cibī, nihil novī).“ – „Ablativus comparationis neben quam, nur Komparative, die #529 oder die
  Karte schon lehrt (sonst mit Glosse).“ – „Ablativ der Beschaffenheit neben dem Genitivus qualitatis nur erwähnen …
  Kein eigener Baustein.“
- Menge: zwei Seiten (ein Kapitel).
- Aussehen/Begriffe: unverändert; „Der Schrank wächst um die Karten mit stufe 5 und 6“. Katalog: „grades: [6, 7, 8, 9]“.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: Kein neuer Baustein und keine neue Übungsart, Schubladen und KarteZiehen bleiben) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Go für Recherche und Plan, mit zwei Änderungen. Kartennamen wie Kapitel 1 deutsch ohne Latein, Handelnder statt Täter, Ziel, Teil vom Ganzen oder geteiltes Ganzes (eins wählen), Beschaffenheit, Vergleich; lateinische Fachwörter einmal im Text. Geschichte mit Onkel Gaius ja, jede Reiseangabe prüfen. Weiter mit der Musterseite genitiv-weitere-funktionen.

### Content method

- Slices: (1) `genitiv-weitere-funktionen` (Musterseite des Kapitels), (2) `ablativ-weitere-funktionen` mit
  Rückblick. Nacheinander, nicht parallel: Slice 2 hängt an Karten und Wortliste von Slice 1 (guess).
- Seitenaufbau wie Kapitel 1 (`einstieg` mit Szene und Einstiegsaufgabe, `schrank`, `woerter`, `uebung`; Seite 2 zusätzlich
  `rueckblick` mit dem ganzen Schrank, `bis: 6`, `neu: 0`).
- `Schubladen` (Seite 1: `bis: 5`, `neu: 5`; Seite 2: `bis: 6`, `neu: 6`): Lernhandlung wie in Kapitel 1 – die neue
  Genitiv-Karten liegen neben der Karte Besitzer und zeigen: gleicher Fall, andere Frage. Legende unverändert (grau,
  dünn = frühere Seite, dick = neu).
- `KarteZiehen` (`bis: 5` bzw. `bis: 6`): je 7–8 Sätze; Genitiv-Seite mischt Besitzer, Täter, Ziel, geteiltes Ganzes
  (gleiche Endungen, Kontext entscheidet); Ablativ-Seite mischt Beschaffenheit, Vergleich, Mittel, Zeit, Grund.
- Übungsarten je Seite anders gemischt als in Kapitel 1 (z. B. Seite 1: Einstieg SC, matching, KarteZiehen, true-false,
  multiple-choice „Kreuze alle passenden Übersetzungen an“ für amor patris, to-source; Seite 2: Einstieg SC, KarteZiehen,
  choice (Ablativ oder quam + Nominativ), write (Komparativ + Ablativ → Deutsch mit „als“), to-source).
- Selbsteinschätzung: in `src/neue-karten/chapter.yaml` eigene `selfAssessment` mit je 2 Übungen pro Seite.
- Kein neuer Baustein, keine neue Übungsart → keine Skizze nötig.
- Voraussetzungen: genitiv-attribut und ablativ-funktionen (Kap. 1, Link im Einstieg); Komparative mit Glosse; keine
  Wiederholungsseite.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Slice 1: Seite neue-karten/genitiv-weitere-funktionen mit Karten Stufe 5 (Handelnder, Ziel, Teil vom Ganzen), chapter.yaml des Kapitels 2, Szenenbild mit Gaius; Musterseite; nicht parallel
- [x] Slice 2: Seite neue-karten/ablativ-weitere-funktionen mit Karten Stufe 6 (Beschaffenheit, Vergleich) und Rückblick bis Stufe 6, Szenenbild; nach Slice 1, nicht parallel
<!-- tasks: slices (2 added): one per competency, as written in Plan -->
- [x] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
      Creator: Musterseite freigegeben. Die Ablativ-Seite darf diesem Muster folgen.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Ja, darf online. Beide Korrekturen geprüft. Ich gebe PR #3 an den Menschen zum Squash-Merge.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Der Plan kommt über einen eigenen PR von increment/retro-7-8 nach main, nicht als Push auf main) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Den Listing-PR stellt der Orchestrator bzw. der Mensch, nicht der Builder) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Eintrag im Fork aktualisiert, Listing-Prüfung bestanden; Listing-PR öffnet der Mensch.
- [x] (skipped: Der Plan geht mit PR 4 von increment/retro-7-8 nach main) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

### Phases reached

Commit; Checkpoints Recherche+Plan (a, zusammen), Musterseite (b) und Veröffentlichen (c) bestanden. PR #3 vom
Menschen als Squash-Commit b57e2f0 auf main gemergt; Pages-Lauf erfolgreich, „published at
https://rdmueller.github.io/latein-faelle/“. Live geprüft bei 360 px: alle 12 Seiten (Start, Recap, 4 + 2 Lernseiten,
3 Selbsteinschätzungen, Medien) HTTP 200, kein seitliches Scrollen, keine Skriptfehler, Bilder geladen. Geänderter
Eintrag (grades [6, 7, 8, 9], summary um Kapitel 2) an den Orchestrator; den Listing-PR stellt er bzw. der Mensch.

### Creator turns after the plan

3: (1) Musterseite freigegeben, hostium-Meldung mit -ium/-um; (2) Checkpoint (c) fast: Beschaffenheit nur am Nomen
(Ablativ der Art und Weise beim Verb), „vor oder nach dem Komparativ“ statt „meist davor“; (3) Ja zum Veröffentlichen.

### Where I had to guess

- Kein `scope`; Branchname `increment/7-8` statt `increment/<NN>-<name>` (creator's words).
- Slices nacheinander, keine Sub-Agents fürs Schreiben (Slice 2 hängt an Karten und Wortliste von Slice 1).
- Checkpoint (b) vor Slice 2 gezeigt, wie vom Creator verlangt; im Plan steht der Checkpoint nach den Slices und wurde
  danach mit seinen Worten abgehakt.
- Legende des Schranks über dem Schrank auf allen Seiten (Komponente; Kapitel 1 sonst unverändert).
- `accepted`-Varianten in Kapitel 1 ausgeschrieben, weil der Fehler alle Seiten betraf (feedback-applied-everywhere).
- Szenenbild-Skript schreibt alle Bilder neu: Bilder von Kapitel 1 danach mit git zurückgesetzt.
- Selbsteinschätzung mit Karte ziehen kann Sätze mit Karten aus Kapitel 1 ziehen (Laufzeit; Tooling-Fund).
