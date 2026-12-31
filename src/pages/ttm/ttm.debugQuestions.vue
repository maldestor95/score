<template>
  <div>
    <div class="flex justify-evenly flex-wrap">
      <template v-for="qsss in ttmStore.getQuestionsStats">
        <button @click="fil=qsss.categorie"
        :class="{'bg-gray-400':qsss.categorie!=fil}"
        >{{ qsss.categorie }}/{{ qsss.count }}</button>
      </template>
    </div>

    <div v-for="questions in ttmStore.questions.filter(qs=>qs.categorie==fil)">
      <div class="grid grid-cols-2 text-left py-2">
        <div>{{ questions.theme }}</div>
        <div>{{ questions.categorie }}</div>
        <div
          class="col-span-2 grid grid-cols-[20px,1fr,1fr,1fr] border border-black bg-orange-100"
        >
          <template v-for="Qs in questions.questions">
            <div>{{ Qs.position }}</div>
            <div>{{ Qs.Q }}</div>
            <div>{{ Qs.R }}</div>
            <div>{{ Qs.source }}</div>
          </template>
        </div>
        <div
          class="col-span-2 grid grid-cols-[20px, 1fr,1fr,1fr] border border-black bg-yellow-100"
        >
          <template v-for="Qs in questions.defis">
            <div>{{ Qs.position }}</div>
            <div>{{ Qs.Q }}</div>
            <div>{{ Qs.R }}</div>
            <div>{{ Qs.source }}</div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useTtmStore } from "./ttm.store";
const ttmStore = useTtmStore();
const fil = ref('---')

</script>

<style scoped></style>
