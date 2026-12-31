<template>
  <div class="relative">
    <ttmMap>
      <TtmQuestion></TtmQuestion>
    </ttmMap>
    <Countdown class="absolute top-0 right-0"></Countdown>
    <TtmReadme class="absolute top-0 w-full"></TtmReadme>
  </div>
  <div>
<showQuestion></showQuestion>

  </div>
</template>

<script setup lang="ts">
import ttmMap from "./ttmMap.vue";
import TtmQuestion from "./ttmQuestion.vue";
import Countdown from "../../components/countdown.vue";
import { useTtmStore } from "./ttm.store.ts";
import { onMounted } from "vue";
import TtmReadme from "./ttm.readme.vue";
import showQuestion from "./ttm.debugQuestions.vue"
const ttmStore = useTtmStore();
onMounted(() => {
  ttmStore.loadQuestions();
});
</script>

<style scoped></style>
