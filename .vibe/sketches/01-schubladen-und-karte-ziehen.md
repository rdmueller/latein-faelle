# Skizze: Schrank mit Kasus-Schubladen und Übung „Karte ziehen“

## Baustein `Schubladen` (nur Anzeige, HTML/CSS, kein SVG)

Desktop (640 px): fünf Schubladen untereinander, jede eine Zeile mit Griff links und Karten rechts nebeneinander.
360 px: Schubladen untereinander, Karten in der Schublade untereinander (eine Spalte).

```
┌ Schrank der Fälle ─────────────────────────────────────────────────────────┐
│ ▭ NOMINATIV │ [Subjekt · Wer oder was? · der/die/das …]  (grau: aus #532)  │
│ ▭ GENITIV   │ [★ Besitzer · Wessen …? · „… des/der …“  Bsp. vīlla dominī]  │  ← neu auf dieser Seite: dicker Rahmen + „neu“
│ ▭ DATIV     │ [Dativobjekt · Wem? · dem/der …] (grau)                      │
│ ▭ AKKUSATIV │ [Akkusativobjekt · Wen oder was? · den/die/das …] (grau)     │
│ ▭ ABLATIV   │ (noch leer)                                                  │
└────────────────────────────────────────────────────────────────────────────┘
Legende: grau = Karte kennst du aus „Sätze bauen und zerlegen“; dicker Rahmen + „neu“ = neue Karte dieser Seite.
```

Eine Karte: oben der Name der Funktion (fett), darunter die Frage (kursiv), darunter das Übersetzungsmuster
(„→ ‚ich habe‘“), unten ein Beispiel mit Übersetzung. Zustand nach Kapitel 1:

- Genitiv: Besitzer (Attribut).
- Dativ: Dativobjekt (grau), Besitzer, Zweck, Vorteil.
- Akkusativ: Akkusativobjekt (grau), nach Präposition (ad, per, post, ante, contrā, prope), in + Akk. (Wohin?).
- Ablativ: nach Präposition (ā/ab, cum, dē, ē/ex, sine, prō), in + Abl. (Wo?), Mittel, Grund, Trennung, Ort, Zeit.

`nojs`: jede Schublade als Liste „Fall: Karte – Frage – Muster – Beispiel“.

## Übungsbaustein `KarteZiehen` (Schritte)

1. Lernende sehen einen lateinischen Satz; eine Wortgruppe ist unterstrichen und fett (z. B. „Servī **gladiīs**
   pugnant.“ mit Glosse darunter). Darunter: „1. Öffne die Schublade: In welchem Fall steht die Wortgruppe?“ – fünf
   Knöpfe (Radiogruppe, Pfeiltasten) mit den Fällen, die schon Karten haben.
2. Nach der Wahl einer Schublade: „2. Zieh die Karte: Welche Aufgabe hat sie hier?“ – die Karten dieser Schublade
   als Radiogruppe (Name + Frage, ohne Beispiel). Gewählt: „●“ und dicker Rahmen. Nichts verrät vor „Prüfen“, ob es
   stimmt; `aria-live` sagt nur „Gewählt: Ablativ, Karte Mittel“.
3. „Prüfen“ (von der Seite): richtig → die gezogene Karte groß mit Übersetzung des Satzes („Die Sklaven kämpfen mit
   Schwertern.“). Falsch → Meldung zur ersten falschen Wahl (Fall oder Karte), mit der Regel und einem fremden
   Beispiel, endet mit einer Frage. „Lösung zeigen“ zeigt Schublade + Karte + Übersetzung.
4. „Neue Aufgabe“ wechselt den Satz (Aufgabennummer).
