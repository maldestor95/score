<template>
  <div>
  <div>
    <select name="themes" id="themes-select"
    @change="changeTheme"
     >
        <option value="-1">Veuillez choisir un thème</option>
    <template v-for="th in themes" >
        <option :value="th">{{th}}</option>
    </template>
    </select>
</div><div>
    <select name="question" id="question-select"
    @change="changeQuestion">
        <option value="-1">--</option>
    <template v-for="th in 10" >
        <option :value="th">{{th.toString()}}</option>
    </template>
    </select>
  </div>


    <h1>{{selectTheme}}</h1>
      <div class="w-full py-4">
        {{ targetQuestion?.Q }}
      </div>
      <div class="container bg-gray-200" v-if="showResponse">
        <div>{{ targetQuestion?.R }}</div>
        <div>{{ targetQuestion?.source }}</div>
      </div>
      <div class="container bg-gray-200" v-if="!showResponse">
        <button @click="showResponse=true"> Show Response</button>
      </div>

    reponse
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
type questionsT = {
  theme: string;
  questions: [
    {
      Q: string;
      R: string;
      source: string;
      position: string;
    }
  ];
}[];
const questions = ref<questionsT>();
const showResponse = ref(false)
onMounted(async () => {
  questions.value = await (await fetch("http://192.168.1.133:3000/fr/questions.json")).json();
});

const themes = computed(() => {
  return questions.value?.map((q) => q.theme);
});
const selectTheme = ref("Le vocabulaire anglais");
const selectedPosition = ref("-1");
const targetQuestion = computed(() => {
  return questions.value
    ?.filter((Qs) => Qs.theme == selectTheme.value)
    .map((q) => q.questions.filter((t) => t.position == selectedPosition.value))[0][0];
});


const changeTheme = (event: Event) => {
    showResponse.value=false
    selectedPosition.value='-1'
    selectTheme.value = (event.currentTarget as HTMLSelectElement).value;
}
const changeQuestion = (event: Event) => {
    showResponse.value=false
  selectedPosition.value = (event.currentTarget as HTMLSelectElement).value;
}
</script>

<style scoped></style>
