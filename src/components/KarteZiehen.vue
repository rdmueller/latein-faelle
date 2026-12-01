<script setup lang="ts">
// Karte ziehen: a Latin sentence with one marked word group. Step 1: open a drawer (choose the case). Step 2: draw a
// card of that drawer (choose the function). Native radio groups (Tab, arrow keys). It is the input of the task: it
// emits the answer once both are chosen; the explainer draws "Prüfen", checks it and gives the feedback. Nothing
// before "Prüfen" says whether a choice is right. Once a checked answer is right, the card and the translation show.
import { computed, ref, useId, watch } from "vue";
import { check, faelleZurWahl, generate, kartenZurWahl } from "./KarteZiehen.ts";
import type { Answer } from "./KarteZiehen.ts";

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
  /** The highest stage of the cards to choose from. */
  bis: number;
  /** The sentences of the block, one per task number in turn. */
  tasks: {
    vor: string;
    markiert: string;
    nach: string;
    glosse?: string;
    fall: string;
    karte: string;
    falsch?: { wahl: string; message: string }[];
    regel: string;
    deutsch: string;
  }[];
  texte: {
    schublade: string;
    karte: string;
    zuerst: string;
    stand: string;
    offen: string;
    tastatur: string;
    ohne: string;
    deutsch: string;
    schau: string;
  };
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer given now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const id = useId();
const task = computed(() => generate(props.seed, props));
const fall = ref<string | undefined>(undefined);
const karte = ref<string | undefined>(undefined);

watch(
  () => props.seed,
  () => {
    fall.value = undefined;
    karte.value = undefined;
  },
  { immediate: true },
);

const faelle = computed(() => faelleZurWahl(props));
const karten = computed(() => kartenZurWahl(props, fall.value));

function melde(): void {
  emit(
    "answer",
    fall.value !== undefined && karte.value !== undefined ? { fall: fall.value, karte: karte.value } : undefined,
  );
}

function waehleFall(wert: string): void {
  if (fall.value !== wert) karte.value = undefined;
  fall.value = wert;
  melde();
}

function waehleKarte(wert: string): void {
  karte.value = wert;
  melde();
}

const fuellen = (text: string, werte: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => werte[k] ?? "");
// The spaces around the marked group are part of the texts, so that formatting the template cannot lose them.
const vorText = computed(() => (task.value.vor ? `${task.value.vor} ` : ""));
const nachText = computed(() =>
  !task.value.nach || /^[.,!?]/.test(task.value.nach) ? task.value.nach : ` ${task.value.nach}`,
);
const wort = computed(() => task.value.markiert.replace(/[.,!?;:]+$/, ""));

const stand = computed(() =>
  fuellen(props.texte.stand, {
    fall: props.faelle.find((f) => f.id === fall.value)?.name ?? props.texte.offen,
    karte: props.karten.find((k) => k.id === karte.value)?.name ?? props.texte.offen,
  }),
);

const richtig = computed(
  () =>
    props.checked &&
    fall.value !== undefined &&
    karte.value !== undefined &&
    check(task.value, { fall: fall.value, karte: karte.value }),
);
const gezogen = computed(() => props.karten.find((k) => k.id === task.value.karte));
</script>

<template>
  <div class="karte-ziehen">
    <p class="karte-ziehen-satz" lang="la">
      {{ vorText }}<strong class="karte-ziehen-markiert">{{ task.markiert }}</strong
      >{{ nachText }}
    </p>
    <p v-if="task.glosse" class="karte-ziehen-glosse">{{ task.glosse }}</p>
    <fieldset class="karte-ziehen-feld">
      <legend>{{ fuellen(texte.schublade, { wort }) }}</legend>
      <div class="karte-ziehen-optionen">
        <label v-for="f in faelle" :key="`${seed}-${f.id}`" class="karte-ziehen-lade">
          <input
            type="radio"
            :name="`${id}-fall`"
            :value="f.id"
            :checked="fall === f.id"
            @change="waehleFall(f.id)"
          /><span aria-hidden="true" class="karte-ziehen-punkt">{{ fall === f.id ? "●" : "○" }}</span
          ><span>{{ f.name }}</span>
        </label>
      </div>
    </fieldset>
    <fieldset class="karte-ziehen-feld">
      <legend>{{ fuellen(texte.karte, { wort }) }}</legend>
      <p v-if="karten.length === 0" class="karte-ziehen-zuerst">{{ texte.zuerst }}</p>
      <div v-else class="karte-ziehen-karten">
        <label v-for="k in karten" :key="`${seed}-${k.id}`" class="karte-ziehen-karte">
          <input
            type="radio"
            :name="`${id}-karte`"
            :value="k.id"
            :checked="karte === k.id"
            @change="waehleKarte(k.id)"
          /><span aria-hidden="true" class="karte-ziehen-punkt">{{ karte === k.id ? "●" : "○" }}</span
          ><span class="karte-ziehen-name">{{ k.name }}</span>
          <span class="karte-ziehen-frage">{{ k.frage }}</span>
        </label>
      </div>
    </fieldset>
    <p class="karte-ziehen-stand" aria-live="polite">{{ stand }}</p>
    <p class="karte-ziehen-tastatur">{{ texte.tastatur }}</p>
    <div v-if="richtig && gezogen" class="karte-ziehen-belohnung">
      <p class="karte-ziehen-gross">
        <strong>{{ gezogen.name }}</strong> · <em>{{ gezogen.frage }}</em> · → {{ gezogen.muster }}
      </p>
      <p>{{ texte.deutsch }} {{ task.deutsch }}</p>
    </div>
  </div>
</template>

<style scoped>
.karte-ziehen {
  position: relative;
}

.karte-ziehen p {
  margin: 0 0 0.5rem;
}

.karte-ziehen-satz {
  font-size: 1.25rem;
}

.karte-ziehen-markiert {
  text-decoration: underline;
  text-decoration-thickness: 3px;
  text-underline-offset: 0.25em;
}

.karte-ziehen-glosse {
  color: var(--page-muted);
  font-size: 0.9rem;
}

.karte-ziehen-feld {
  margin: 0 0 0.75rem;
  padding: 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
}

.karte-ziehen-feld legend {
  padding: 0 0.25rem;
  font-weight: 700;
}

.karte-ziehen-optionen,
.karte-ziehen-karten {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.karte-ziehen-lade,
.karte-ziehen-karte {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.3rem;
  min-height: 44px;
  padding: 0.25rem 0.7rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: var(--page-background);
  cursor: pointer;
}

.karte-ziehen-karte {
  flex: 1 1 11rem;
  max-width: 18rem;
}

.karte-ziehen-lade input,
.karte-ziehen-karte input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.karte-ziehen-lade:has(input:checked),
.karte-ziehen-karte:has(input:checked) {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}

.karte-ziehen-lade:has(input:focus-visible),
.karte-ziehen-karte:has(input:focus-visible) {
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}

.karte-ziehen-punkt {
  color: var(--page-accent);
}

.karte-ziehen-frage {
  flex-basis: 100%;
  font-style: italic;
  font-weight: 400;
}

.karte-ziehen-zuerst {
  color: var(--page-muted);
  font-style: italic;
}

.karte-ziehen-stand {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.karte-ziehen-tastatur {
  color: var(--page-muted);
  font-size: 0.875rem;
}

@media (pointer: coarse) {
  .karte-ziehen-tastatur {
    display: none;
  }
}

.karte-ziehen-belohnung {
  margin-top: 0.75rem;
  padding: 0.5rem 0.75rem;
  border: 3px solid var(--page-accent);
  border-radius: 0.25rem;
}

@media (max-width: 30rem) {
  .karte-ziehen-karte {
    max-width: none;
  }
}
</style>
