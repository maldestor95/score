<template>
  <div>
    <div class="choice" disabled>STEP {{ ttmStore.step }}</div>
    <div
      class="flex justify-evenly gap-2"
      :class="{
        stepActive: ttmStore.step == 'categorie',
        'stepInActive ': ttmStore.step != 'categorie',
      }"
    >
      <div
        v-for="cat in ttmStore.getPossibleCategorie"
        :key="cat"
        @click="
          if (['---'].includes(ttmStore.selectedQuestion.categorie)) {
            ttmStore.setCategorie(cat);
            ttmStore.nextStep();
          }
        "
        class="choice"
        :class="{
          'bg-gray-300': !['---', cat].includes(ttmStore.selectedQuestion.categorie),
          'hover:cursor-not-allowed': !['---'].includes(
            ttmStore.selectedQuestion.categorie
          ),
        }"
      >
        {{ cat }}
      </div>
    </div>

    <div
      :class="{
        stepActive: ttmStore.step == 'theme',
        stepInActive: ttmStore.step != 'theme',
      }"
      class="grid grid-cols-2"
    >
      <div
        v-for="theme in ttmStore.getListThemeForCategorie"
        :key="theme"
        @click="
          ttmStore.setTheme(theme);
          ttmStore.nextStep();
        "
        class="choice"
      >
        {{ theme }}
      </div>
    </div>

    <div
      :class="{
        stepActive: ttmStore.step == 'questionOrDefi',
        stepInActive: ttmStore.step != 'questionOrDefi',
      }"
    >
      <div
        v-if="ttmStore.hasdefi"
        class="choice"
        @click="
          ttmStore.setDefiOrQuestion('defi');
          ttmStore.nextStep();
        "
      >
        defi
      </div>
      <div
        @click="
          ttmStore.setDefiOrQuestion('question');
          ttmStore.nextStep();
        "
        class="choice"
      >
        question
      </div>
    </div>

    <div
      :class="{
        stepActive: ttmStore.step == 'question',
        stepInActive: ttmStore.step != 'question',
      }"
    >
      <div class="grid grid-cols-5 justify-evenly">
        <div
          v-for="th in 10"
          @click="
            setQuestion(th);
            ttmStore.nextStep();
          "
          class="choice"
          :class="{ selectedQuestion: selectedPosition == th }"
        >
          {{ th }}
        </div>
      </div>
    </div>

    <div
      :class="{
        stepActive: ttmStore.step == 'resultat',
        stepInActive: ttmStore.step != 'resultat',
      }"
    >
      <div class="choice" @click="ttmStore.correctAnswer">bonne réponse</div>
      <div class="choice" @click="ttmStore.wrongAnswer">mauvaise réponse</div>
    </div>

    <div v-if="ttmStore.step > 0 /*== 4*/" @click="ttmStore.step = 1">Q/R</div>
    <div class="w-full texte">
      <div v-if="selectedPosition != -1 && defiOrQuestionChoice != 'none'">
        <div>{{ ttmStore.selectedQuestion.theme }}</div>
        <div class="question">{{ activeQuestion.Q }}</div>
        <div class="choice" @click="showResponse = true">Réponse</div>
        <template v-if="showResponse">
          <div class="reponse">{{ activeQuestion.R }}</div>
          <div class="source">{{ activeQuestion.source }}</div>
        </template>
      </div>
    </div>
    <div>{{ ttmStore.getCurrentScores }}</div>
    <div class="debug">SELECTED QUESTION</div>
    {{ ttmStore.selectedQuestion }}

    <div class="debug">ActiveCategorieQuestions</div>
    {{ ttmStore.getListThemeForCategorie }}
    <div class="debug">Questions</div>
    {{ ttmStore.getQuestion() }}
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useTtmStore } from "./ttm.store.ts";
const ttmStore = useTtmStore();
const showResponse = ref(false);
const defiOrQuestionChoice = ref<"defi" | "question" | "none">("none");

const setQuestion = (n: number) => {
  ttmStore.setPosition(n);
};

const stepActive = computed(() => {
  return ttmStore.step;
});
</script>

<style scoped>
.question {
  @apply bg-red-300;
}
.reponse {
  @apply bg-red-500 my-10;
}
.source {
  @apply bg-red-800 border-t-2 border-solid border-black pt-6;
}

.texte {
  @apply text-lg mx-auto;
}
.selectNumber {
  @apply rounded-full bg-blue-300 text-white text-xl w-16 h-16 my-4 py-4 hover:cursor-pointer;
}

.selectedQuestion {
  @apply bg-green-300;
}
.stepInActive {
  @apply cursor-not-allowed pointer-events-none bg-slate-200 italic text-slate-600  border-2;
}
.stepActive {
  @apply border-2 border-dashed border-blue-500 ;
}
.choice {
  @apply bg-blue-300 rounded-md m-2 h-8 cursor-pointer;
}
</style>
