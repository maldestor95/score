<template>
  <div class="">
    <ttmMap >
      <TtmQuestion ></TtmQuestion>
    </ttmMap>

  </div>
    <Countdown
        class="border-2 border-dashed border-black rounded-lg p-2 "
      ></Countdown>
      <!-- <div>{{ ttmStore.getActiveThemeQuestions }}</div> -->
</template>

<script setup lang="ts">
import ttmMap from "./ttmMap.vue";
import TtmQuestion from "./ttmQuestion.vue";
import {onMounted } from "vue";
import { useTtmStore } from "./ttm.store.ts";
import Countdown from "../../components/countdown.vue";
const ttmStore = useTtmStore();

onMounted(async () => {
  ttmStore.loadQuestions()
});

</script>

<style scoped></style>
