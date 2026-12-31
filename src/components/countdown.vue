<template>
  <div class="flex items-center gap-3" role="timer" aria-live="polite">
    <span class="min-w-16 text-2xl tabular-nums transition duration-1000 ease-in-out"
    :class="{'text-red-400 scale-150':remainingSeconds<10}"
    >{{ formattedTime }}</span>

    <div type="button" @click="toggleTimer" class="cursor-pointer">
      <!-- {{ running ? "Stop" : remainingSeconds === 0 ? "Go" : "Go" }} -->
      <!-- <play-icon ></play-icon> -->
      <play-icon v-if="!running"></play-icon>
      <play-pause-icon v-if="running"></play-pause-icon>
      <!-- <play-pause-icon ></play-pause-icon> -->
    </div>

    <div type="button" @click="resetTimer" class="cursor-pointer">
      <play-reset-icon></play-reset-icon>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";
import PlayIcon from "./icons/playIcon.vue";
import PlayPauseIcon from "./icons/playPauseIcon.vue";
import PlayResetIcon from "./icons/PlayResetIcon.vue";
const props = withDefaults(
  defineProps<{
    duration?: number;
  }>(),
  {
    duration: 30,
  }
);

const remainingSeconds = ref(props.duration);
const running = ref(false);
let intervalId: number | undefined;
let endTime = 0;

const formattedTime = computed(() => {
  const minutes = Math.floor(remainingSeconds.value / 60);
  const seconds = remainingSeconds.value % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
});

const stopTimer = () => {
  running.value = false;
  if (intervalId !== undefined) {
    window.clearInterval(intervalId);
    intervalId = undefined;
  }
};

const resetTimer = () => {
  stopTimer();
  remainingSeconds.value = props.duration;
};

const updateRemainingTime = () => {
  remainingSeconds.value = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  if (remainingSeconds.value === 0) {
    stopTimer();
  }
};

const toggleTimer = () => {
  if (running.value) {
    stopTimer();
    return;
  }

  if (remainingSeconds.value === 0) {
    remainingSeconds.value = props.duration;
  }

  endTime = Date.now() + remainingSeconds.value * 1000;
  running.value = true;
  intervalId = window.setInterval(updateRemainingTime, 100);
};

watch(
  () => props.duration,
  () => {
    resetTimer();
  }
);

onBeforeUnmount(stopTimer);
</script>

<style scoped>
.tabular-nums {
  font-variant-numeric: tabular-nums;
}
</style>
