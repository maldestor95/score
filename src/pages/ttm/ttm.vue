<template>
  <div class="grid grid-cols-[400px,1fr] bg-red-300">
    <div>
      <div class="flex gap-2 flex-wrap">
        <button @click="resetForm">Nouveau</button>

        <div>
          <select name="themes" id="themes-select" @change="changeTheme">
            <option value="-1">Veuillez choisir un thème</option>
            <template v-for="th in themes">
              <option :value="th">{{ th }}</option>
            </template>
          </select>
        </div>

        <template v-if="selectTheme != '---'">
          <button
            @click="defiselected = false"
            :class="{ 'bg-green-300': !defiselected }"
          >
            Question
          </button>
          <button
            @click="defiselected = true"
            v-if="hasdefi && selectTheme != '---'"
            :class="{ 'bg-green-300': defiselected }"
          >
            Defi
          </button>
        </template>

        <div v-if="selectTheme != '---'">
          <select name="question" id="question-select" @change="changeQuestion">
            <option value="-1">--</option>
            <template v-for="th in 10">
              <option :value="th">{{ th.toString() }}</option>
            </template>
          </select>
        </div>
        <div class="grow"></div>
        <Countdown v-if="selectedPosition > 0"></Countdown>
      </div>
      <div>
        <div v-if="defiselected">
          <div class="w-full py-4">
            {{ targetDefi?.Q }}
          </div>
          <div class="container bg-gray-200" v-if="showResponse">
            <div>{{ targetDefi?.R }}</div>
            <div>{{ targetDefi?.source }}</div>
          </div>
          <div class="container bg-gray-200" v-if="!showResponse">
            <button @click="showResponse = true">Show Response</button>
          </div>
        </div>
        <div v-else>
          <div class="w-full py-4">
            {{ targetQuestion?.Q }}
          </div>
          <div class="container bg-gray-200" v-if="showResponse">
            <div>{{ targetQuestion?.R }}</div>
            <div>{{ targetQuestion?.source }}</div>
          </div>
          <div class="container bg-gray-200" v-if="!showResponse">
            <button @click="showResponse = true">Show Response</button>
          </div>
        </div>
      </div>
    </div>
    <ttmMap @pion-click="console.log"></ttmMap>
  </div>
</template>

<script setup lang="ts">
import ttmMap from "./ttmMap.vue";
import { computed, onMounted, ref } from "vue";
import Countdown from "../../components/countdown.vue";
type questionT = {
  Q: string;
  R: string;
  source: string;
  position: number;
  defi: boolean;
};
type questionsT = {
  theme: string;
  questions: questionT[];
  defis?: questionT[];
}[];
const questions = ref<questionsT>();
const showResponse = ref(false);

onMounted(async () => {
  // const baseUrl = "http://192.168.1.133:3000";
  const baseUrl =
    "https://raw.githubusercontent.com/maldestor95/score/master/public/questions";
  const index = (await (await fetch(`${baseUrl}/fr/index.json`)).json()) as {
    theme: string;
    file: string;
  }[];
  questions.value = await Promise.all(
    index.map(async (entry) => {
      const theme = await (await fetch(`${baseUrl}/fr/${entry.file}`)).json();
      return {
        theme: entry.theme,
        questions: theme.questions ?? [],
        defis: theme.defis ?? [],
      };
    })
  );
});

const themes = computed(() => {
  return questions.value?.map((q) => q.theme);
});

const selectTheme = ref("---");
const selectedPosition = ref("-1");
const defiselected = ref(false);

const targetQuestion = computed<questionT | undefined>(() => {
  const selectedTheme = questions.value?.find((q) => q.theme == selectTheme.value);

  return selectedTheme?.questions.find(
    (q) => String(q.position) == selectedPosition.value
  ) as questionT;
});

const targetDefi = computed<questionT | undefined>(() => {
  const selectedTheme = questions.value?.find((q) => q.theme == selectTheme.value);

  return selectedTheme?.defis?.find(
    (q) => String(q.position) == selectedPosition.value
  ) as questionT;
});

const hasdefi = computed(() => {
  const selectedTheme = questions.value?.find((q) => q.theme == selectTheme.value);
  return selectedTheme?.defis?.length != 0;
});
const changeTheme = (event: Event) => {
  showResponse.value = false;
  selectedPosition.value = "-1";
  selectTheme.value = (event.currentTarget as HTMLSelectElement).value;
};

const changeQuestion = (event: Event) => {
  showResponse.value = false;
  selectedPosition.value = (event.currentTarget as HTMLSelectElement).value;
};

const resetForm = () => {
  selectedPosition.value = "-1";
  selectTheme.value = "---";
  // defiselected.value=hasdefi.value
};
</script>

<style scoped></style>
