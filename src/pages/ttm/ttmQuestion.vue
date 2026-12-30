<template>
  <div>
    <div v-for="item in [
    '',
    'categorie',
    'theme',
    'questionOrDefi',
    'question',
    'reponse',
    'resultat',

]" >
      {{ item }} -- {{ ttmStore.avancement(item)  }}
    </div>
    <section v-if="!['reponse', 'resultat'].includes(ttmStore.step)">
      <div
        class="flex justify-evenly gap-2"
        :class="{
          stepActive: ttmStore.step == 'categorie',
          stepInActive: ttmStore.step != 'categorie',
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
            SelectedTopic: ttmStore.selectedQuestion.categorie == cat,
          }"
        >
          {{ cat }}
        </div>
      </div>
      <div
        :class="{
          stepActive: ttmStore.step == 'theme',
          stepInActive: ttmStore.step != 'theme',
          hidden: ttmStore.avancement('theme'),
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
          :class="{ SelectedTopic: ttmStore.selectedQuestion.theme == theme }"
        >
          {{ theme }}
        </div>
      </div>

      <div
        :class="{
          stepActive: ttmStore.step == 'questionOrDefi',
          stepInActive: ttmStore.step != 'questionOrDefi',
          hidden: ttmStore.avancement('questionOrDefi'),
        }"
      >
        <div
          v-if="ttmStore.hasdefi"
          class="choice"
          :class="{ SelectedTopic: ttmStore.selectedQuestion.DefiOrQuestion == 'defi' }"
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
          :class="{
            SelectedTopic: ttmStore.selectedQuestion.DefiOrQuestion == 'question',
          }"
        >
          question
        </div>
      </div>

      <div
        :class="{
          stepActive: ttmStore.step == 'question',
          stepInActive: ttmStore.step != 'question',
          hidden: ttmStore.avancement('question'),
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
            :class="{ SelectedTopic: ttmStore.selectedQuestion.position == th }"
          >
            {{ th }}
          </div>
        </div>
      </div>
    </section>

    <section v-if="['reponse', 'resultat'].includes(ttmStore.step)">
      <div class="grid grid-cols-2 capitalize">
        <div>Categorie :</div>
        <div>{{ ttmStore.selectedQuestion.categorie }}</div>
        <div>Theme :</div>
        <div>{{ ttmStore.selectedQuestion.theme }}</div>
        <div></div>
        <div>{{ ttmStore.selectedQuestion.DefiOrQuestion ? "Defi" : "Question" }}</div>
        <div>Combien</div>
        <div>{{ ttmStore.selectedQuestion.position }}</div>
      </div>
        <div class="mt-4 text-2xl bg-yellow-200 rounded-lg p-4">{{ ttmStore.getQuestion().Q }}</div>
        <div class="choice" @click="ttmStore.nextStep">Résultat ?</div>

      <div
        :class="{
          hidden: ttmStore.avancement('resultat'),
        }"
        class="mt-4 text-2xl bg-green-200 rounded-lg p-4"
      >
        <div>{{ ttmStore.getQuestion().R }}</div>
        
        <a :href="ttmStore.getQuestion().source" target="_blank">{{ ttmStore.getQuestion().source }}</a>
        
        <div class="flex justify-evenly">
          <div class="!bg-green-400  my-10 !h-20 px-2 py-6 choice" @click="ttmStore.correctAnswer">bonne réponse</div>

          <div class="choice my-10 !h-20 px-2 py-6" @click="ttmStore.wrongAnswer">mauvaise réponse</div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useTtmStore } from "./ttm.store.ts";
const ttmStore = useTtmStore();

const setQuestion = (n: number) => {
  ttmStore.setPosition(n);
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
.stepInActive {
  @apply cursor-not-allowed pointer-events-none bg-slate-200 italic text-slate-600  border-2;
}
.stepActive {
  @apply border-2 border-dashed border-blue-500;
}
.choice {
  @apply bg-blue-300 rounded-md m-2 h-8 cursor-pointer text-xl;
}

.SelectedTopic {
  @apply text-red-700 font-bold text-3xl;
}
</style>
