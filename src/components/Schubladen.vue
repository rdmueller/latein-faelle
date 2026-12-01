<script setup lang="ts">
// Der Schrank der Fälle: one drawer per case, each with its function cards up to a stage. Display only. Grey cards
// (dashed frame) are known from „Sätze bauen und zerlegen“; the cards of this page have a thick frame and the word
// „neu“. The legend names both marks. At 360 px the cards of a drawer stack.
import { computed } from "vue";
import { bekannt, istNeu, schubladen } from "./Schubladen.ts";

const props = defineProps<{
  /** The cases of src/data/faelle.yaml. */
  faelle: { id: string; name: string; kurz: string }[];
  /** The cards of src/data/karten.yaml. */
  karten: {
    id: string;
    fall: string;
    stufe: number;
    name: string;
    frage: string;
    muster: string;
    beispiel: string;
    uebersetzung: string;
  }[];
  /** The highest stage shown. */
  bis: number;
  /** The stage whose cards are new on this page; 0 = none. */
  neu: number;
  texte: {
    /** The name of the cabinet, read by screen readers. */
    titel: string;
    /** An empty drawer. */
    leer: string;
    /** The mark on a new card. */
    neu: string;
    /** Legend: grey cards. */
    legendeBekannt: string;
    /** Legend: new cards. */
    legendeNeu: string;
    /** Legend: cards of earlier pages of this app (thin solid frame). */
    legendeFrueher: string;
  };
}>();

const liste = computed(() => schubladen(props.faelle, props.karten, props.bis));
const mitNeu = computed(() => props.karten.some((k) => istNeu(k, props.neu) && k.stufe <= props.bis));
const mitBekannt = computed(() => props.karten.some((k) => bekannt(k)));
const mitFrueher = computed(() =>
  props.karten.some((k) => !bekannt(k) && !istNeu(k, props.neu) && k.stufe <= props.bis),
);
</script>

<template>
  <div class="schubladen">
    <ul class="schubladen-legende">
      <li v-if="mitBekannt">
        <span class="schubladen-probe schubladen-bekannt" aria-hidden="true"></span>{{ texte.legendeBekannt }}
      </li>
      <li v-if="mitFrueher"><span class="schubladen-probe" aria-hidden="true"></span>{{ texte.legendeFrueher }}</li>
      <li v-if="mitNeu">
        <span class="schubladen-probe schubladen-neu" aria-hidden="true"></span>{{ texte.legendeNeu }}
      </li>
    </ul>
    <ul class="schubladen-schrank" :aria-label="texte.titel">
      <li v-for="s in liste" :key="s.fall.id" class="schubladen-lade">
        <p class="schubladen-griff">{{ s.fall.name }}</p>
        <p v-if="s.karten.length === 0" class="schubladen-leer">{{ texte.leer }}</p>
        <ul v-else class="schubladen-karten">
          <li
            v-for="k in s.karten"
            :key="k.id"
            class="schubladen-karte"
            :class="{ 'schubladen-bekannt': bekannt(k), 'schubladen-neu': istNeu(k, neu) }"
          >
            <p class="schubladen-name">
              {{ k.name }}<span v-if="istNeu(k, neu)" class="schubladen-marke">{{ texte.neu }}</span>
            </p>
            <p class="schubladen-frage">{{ k.frage }}</p>
            <p class="schubladen-muster">→ {{ k.muster }}</p>
            <p class="schubladen-beispiel">
              <span lang="la">{{ k.beispiel }}</span> – {{ k.uebersetzung }}
            </p>
          </li>
        </ul>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.schubladen ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.schubladen p {
  margin: 0;
}

.schubladen-schrank {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.5rem;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}

.schubladen-lade {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: flex-start;
  padding: 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-background);
}

.schubladen-griff {
  flex: 0 0 7.5rem;
  font-weight: 700;
}

.schubladen-leer {
  color: var(--page-muted);
  font-style: italic;
}

.schubladen-karten {
  display: flex;
  flex: 1 1 14rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.schubladen-karte {
  flex: 1 1 12rem;
  max-width: 20rem;
  padding: 0.4rem 0.6rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-surface);
}

.schubladen-bekannt {
  border-style: dashed;
  color: var(--page-muted);
}

.schubladen-neu {
  border: 3px solid var(--page-accent);
}

.schubladen-name {
  font-weight: 700;
}

.schubladen-marke {
  margin-left: 0.4rem;
  padding: 0 0.3rem;
  border-radius: 0.2rem;
  background: var(--page-accent);
  color: var(--page-on-accent);
  font-size: 0.8rem;
  font-weight: 700;
}

.schubladen-frage {
  font-style: italic;
}

.schubladen-beispiel {
  margin-top: 0.2rem;
  font-size: 0.9rem;
}

.schubladen-legende {
  margin-bottom: 0.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
  font-size: 0.9rem;
}

.schubladen-probe {
  display: inline-block;
  width: 1.5rem;
  height: 0.9rem;
  margin-right: 0.4rem;
  border: 1px solid var(--page-border);
  vertical-align: middle;
}

.schubladen-probe.schubladen-bekannt {
  border: 2px dashed var(--page-muted);
}

.schubladen-probe.schubladen-neu {
  border: 3px solid var(--page-accent);
}

@media (max-width: 30rem) {
  .schubladen-griff {
    flex-basis: 100%;
  }
  .schubladen-karte {
    max-width: none;
  }
}
</style>
