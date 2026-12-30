<template>
  <div>
  <div>{{ ttmStore.step}}</div>
    <div class="flex justify-evenly gap-2" :class="{'stepActive':stepActive==1, 'stepInActive': stepActive>1}">
      <button
        v-for="cat in ttmStore.getPossibleCategorie"
        :key="cat"
        @click="
          if (['---'].includes(ttmStore.selectedQuestion.categorie)) {
            ttmStore.setCategorie(cat);
            ttmStore.step = 2;
          }
        "
        :class="{
          'bg-gray-300': !['---', cat].includes(ttmStore.selectedQuestion.categorie),
          'hover:cursor-not-allowed': !['---'].includes(
            ttmStore.selectedQuestion.categorie
          ),
        }"
      >
        {{ cat }}
      </button>
    </div>

    <div :class="{'stepActive':stepActive==2, 'stepInActive': stepActive>2}"
    class="grid grid-cols-2 "
    >
      <button
        v-for="theme in ttmStore.getListThemeForCategorie"
        :key="theme"
        @click="
          ttmStore.setTheme(theme);
          ttmStore.step = 3;
        "
      >
        {{ theme }}
      </button>
    </div>

    <div :class="{'stepActive':stepActive==3, 'stepInActive': stepActive>3}">
      <button
        v-if="ttmStore.hasdefi"
        @click="
          ttmStore.setDefiOrQuestion('defi');
          ttmStore.step = 3;
        "
      >
        defi
      </button>
      <button
        @click="
          ttmStore.setDefiOrQuestion('question');

          ttmStore.step = 3;
        "
      >
        question
      </button>
    </div>

    <div :class="{'stepActive':stepActive==4, 'stepInActive': stepActive>4}">
      <div class="grid grid-cols-5 justify-evenly">
        <div
          v-for="th in 10"
          @click="
            setQuestion(th);
            ttmStore.step = 4;
          "
          class="selectNumber"
          :class="{ selectedQuestion: selectedPosition == th }"
        >
          {{ th }}
        </div>
      </div>
    </div>

    <div :class="{'stepActive':stepActive==5, 'stepInActive': stepActive>5}">
      <button @click="ttmStore.correctAnswer">bonne réponse</button>
      <button @click="ttmStore.wrongAnswer">mauvaise réponse</button>
    </div>

    <div v-if="ttmStore.step > 0 /*== 4*/" @click="ttmStore.step = 1">Q/R</div>
    <div class="w-full texte">
      <div v-if="selectedPosition != -1 && defiOrQuestionChoice != 'none'">
        <div>{{ ttmStore.selectedQuestion.theme }}</div>
        <div class="question">{{ activeQuestion.Q }}</div>
        <button @click="showResponse = true">Réponse</button>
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
  return ttmStore.step
})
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
  @apply border-4 border-blue-800 
}
.stepActive {
  @apply border-4 border-green-500 
}
</style>
