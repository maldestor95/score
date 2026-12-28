<template>
  <div>
    <div class="flex gap-2 flex-wrap pb-4">
      <button @click="resetForm">Nouveau</button>

      <select name="themes" id="themes-select" @change="changeTheme" class="grow">
        <option value="-1">Veuillez choisir un thème</option>
        <template v-for="th in themes">
          <option :value="th">{{ th }}</option>
        </template>
      </select>
    </div>

    <div class="grid grid-cols-[30%,1fr]">
      <div
        v-if="selectTheme != '---'"
        class="border-2 border-dashed border-black rounded-lg p-2 flex gap-2 "
      >
        <button
          @click="
            ttmStore.setDefiOrQuestion('question');
            defiOrQuestionChoice = 'question';
          "
          :class="{ 'bg-green-300': defiOrQuestionChoice == 'question' }"
        >
          Question
        </button>
        <button
          @click="
            ttmStore.setDefiOrQuestion('defi');
            defiOrQuestionChoice = 'defi';
          "
          :class="{ 'bg-green-300': defiOrQuestionChoice == 'defi', hidden: !hasdefi }"
        >
          Defi
        </button>
      </div>

    <div class="grid grid-cols-5 justify-evenly">
        <div v-for="th in 10" @click="setQuestion(th)" class="selectNumber"
        :class="{'selectedQuestion':selectedPosition==th}">{{ th }}</div>
    </div>


    </div>

    <div class="w-full texte">
      <div v-if="selectedPosition != -1 && defiOrQuestionChoice != 'none'">
        <div>{{ ttmStore.selectedQuestion.theme }}</div>
        <div class="question ">{{ activeQuestion.Q }}</div>
        <button @click="showResponse=true">Réponse</button>
        <template v-if="showResponse">
          <div class="reponse ">{{ activeQuestion.R }}</div>
          <div class="source " >{{ activeQuestion.source }}</div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useTtmStore } from "./ttm.store.ts";

const ttmStore = useTtmStore();
const showResponse = ref(false);
const defiOrQuestionChoice = ref<"defi" | "question" | "none">("none");
const themes = computed(() => {
  return ttmStore.getListThemes;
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
  
}

const resetForm = () => {
  //   selectedPosition.value = "-1";
  // selectTheme.value = "---";
  // defiselected.value=hasdefi.value
  defiOrQuestionChoice.value = "none";
  showResponse.value=false
};
</script>

<style scoped>
.question {
@apply bg-red-300
}
.reponse {
  @apply bg-red-500 my-10
  
}
.source {
  @apply bg-red-800 border-t-2 border-solid border-black pt-6

}

.texte {
  @apply text-lg mx-auto
}
.selectNumber {
  @apply rounded-full bg-blue-300 text-white text-xl w-16 h-16 my-4 py-4 hover:cursor-pointer
}

.selectedQuestion {
  @apply bg-green-300
}
</style>
