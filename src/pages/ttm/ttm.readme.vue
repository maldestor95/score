<template>
  <div>
    <div class="absolute top-0 left-0">
      <QuestionIcon v-if="!showReadme" @click="showReadme = !showReadme" class="iconHover"
        >About</QuestionIcon
      >
    </div>
    <div
      v-if="showReadme"
      class="container bg-white opacity-95 mx-auto rounded-lg border-2 border-black relative min-h-[500px]"
    >
      <CloseIcon
        v-if="showReadme"
        @click="showReadme = !showReadme"
        class="absolute top-0 left-0 iconHover"
      ></CloseIcon>
      <section @click="showdebug = !showdebug" class="absolute right-0 top-0 cursor-help">-</section>

      <h1>Tu te mets combien</h1>
      <h2>Principe</h2>
      <p>
        Jeu qui repose sur l’auto-évaluation : chaque équipe ou joueur annonce une note de
        1 à 10 sur un thème donné avant de découvrir la question, puis avance d’autant de
        cases en cas de bonne réponse
      </p>
      <h2>Notes</h2>
      <p>
        Comme j'ai demandé les questions réponses à mon chat..., celles-ci peuvent être
        erronnées comme les réponses....
      </p>
      <p>
        Il suffira juste de se mettre d'accord si on considère la réponse bonne ou si l'on
        prend une nouvelle question.
      </p>
      <div v-if="showdebug">
        <TtmDebugQuestions></TtmDebugQuestions>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
const showReadme = ref(false);
const showdebug = ref(false);
import CloseIcon from "../../components/icons/closeIcon.vue";
import QuestionIcon from "../../components/icons/questionIcon.vue";
import TtmDebugQuestions from "./ttm.debugQuestions.vue";
</script>

<style scoped>
h2 {
  @apply mt-10  pl-10 text-start;
}
p {
  @apply text-start pl-20;
}
.iconHover {
  @apply hover:scale-125 transition ease-in-out hover:stroke-blue-300;
}
</style>
