<template>
  <div class="flex flex-wrap md:flex-nowrap">
  
    
    <TtmQuestion class="w-[50%]"></TtmQuestion>

    <ttmMap @pion-click="console.log" class="basis-3/4" ></ttmMap>

  </div>
    <Countdown
        class="border-2 border-dashed border-black rounded-lg p-2 "
      ></Countdown>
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
