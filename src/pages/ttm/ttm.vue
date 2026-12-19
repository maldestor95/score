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
  questions: {
    Q: string;
    R: string;
    source: string;
    position: number;
  }[];
  defis?: {
    Q: string;
    R: string;
    source: string;
    position: number;
  }[];
}[];
const questions = ref<questionsT>();
const showResponse = ref(false)
onMounted(async () => {
  const baseUrl= "http://192.168.1.133:3000"
  const index = await (await fetch(`${baseUrl}/fr/index.json`)).json() as { theme: string; file: string }[];
  // const index = await (await fetch(`${baseUrl}/fr/index.json`)).json() as { theme: string; file: string }[];
  questions.value = await Promise.all(index.map(async (entry) => {
    const theme = await (await fetch(`${baseUrl}/fr/${entry.file}`)).json();
    const themeQuestions = theme.questions ?? theme.defis ?? [];
    return { theme: entry.theme, questions: themeQuestions };
  }));
});

const themes = computed(() => {
  return questions.value?.map((q) => q.theme);
});
const selectTheme = ref("---");
const selectedPosition = ref("-1");
const targetQuestion = computed(() => {
  if (selectedPosition.value=="-1") return {}
  return questions.value
    ?.filter((Qs) => Qs.theme == selectTheme.value)
    .map((q) => q.questions.filter((t) => String(t.position) == selectedPosition.value))[0][0];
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
