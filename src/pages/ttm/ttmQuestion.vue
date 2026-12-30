<template>
  <div>
    <div v-if="ttmStore.step >0/*== 1*/">
      <!-- <div v-if="categori == undefined"> -->
        <button
          v-for="cat in ['plaisir', 'scolaire', 'mature']"
          :key="cat"
          @click="
            ttmStore.setCategorie(cat);
            ttmStore.step = 2;
          "
        >
          {{ cat }}
        </button>
      <!-- </div> -->
    </div>
        
    <div v-if="ttmStore.step >0/*== 2*/">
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
    <div v-if="ttmStore.step >0/*== 2*/">
      <button v-if="ttmStore.hasdefi"@click="
          ttmStore.setDefiOrQuestion('defi');
          ttmStore.step = 3;
        ">defi</button>
      <button @click="          ttmStore.setDefiOrQuestion('question');

          ttmStore.step = 3;">
        question</button>
    </div>

    <div v-if="ttmStore.step >0/*== 3*/" @click="ttmStore.step = 4">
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

    <div>
    <button @click="ttmStore.correctAnswer">bonne réponse</button>
    <button>mauvaise réponse</button>
    
    </div>
    <div v-if="ttmStore.step >0/*== 4*/" @click="ttmStore.step = 1">Q/R</div>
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
<div class="debug">SELECTED QUESTION </div>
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
const themes = computed(() => {
  return ttmStore.getListThemeForCategorie;
});
const categori = computed(() => {
  return ttmStore.getActiveThemeQuestions;
});
const selectTheme = computed(() => {
  return ttmStore.selectedQuestion.theme;
});
const selectedPosition = computed(() => {
  return ttmStore.selectedQuestion.position;
});
const defiselected = computed(() => {
  return ttmStore.hasdefi;
});

const activeQuestion = computed(() => {
  return ttmStore.getQuestion();
});
const hasdefi = computed(() => {
  // const selectedTheme = questions.value?.find((q) => q.theme == selectTheme.value);
  return ttmStore.hasdefi;
});
const changeTheme = (event: Event) => {
  showResponse.value = false;
  ttmStore.setPosition();
  ttmStore.setDefiOrQuestion();
  ttmStore.setTheme((event.currentTarget as HTMLSelectElement).value);
  //   selectTheme.value = (event.currentTarget as HTMLSelectElement).value;
};

const changeQuestion = (event: Event) => {
  showResponse.value = false;
  ttmStore.setPosition(Number((event.currentTarget as HTMLSelectElement).value) - 1);
};

const setQuestion = (n: number) => {
  ttmStore.setPosition(n);
};

const resetForm = () => {
  //   selectedPosition.value = "-1";
  // selectTheme.value = "---";
  // defiselected.value=hasdefi.value
  defiOrQuestionChoice.value = "none";
  showResponse.value = false;
};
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
</style>
