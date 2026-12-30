<template>
  <div class="score-track-layout">
    <div class="score-track" role="group" aria-label="Piste de score">
      <img
        class="score-track__map"
        src="/questions/map.jpeg"
        alt="Piste de score Tu te mets combien"
      />

      <div
        v-for="(pion, index) in pions"
        :key="pion.id"
        class="score-track__pion-container "
        :style="pionStyle(pion, index)"
      >
        <button
          type="button"
          class="score-track__pion"
          :class="{ 'hover:scale-150': showName, 'scale-150':activePlayerId == pion.id }""
          :style="pionMarkerStyle(pion.marker)"
          :aria-label="`Déplacer ${pion.name}, case ${pion.position}`"
          @click.stop="handlePionClick(pion)"
          @mouseover="showName=true"
          @mouseleave="showName=false"
        />
        <div :class="{'bg-white':showName|| activePlayerId == pion.id, 'invisible':!(showName|| activePlayerId == pion.id)}" class="mx-auto rounded-lg">
         {{pion.name}}
        </div>
      </div>
    </div>

    <aside class="score-track__players" aria-labelledby="score-track-players-title">
      <h2 id="score-track-players-title">Joueurs</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Nom</th>
            <th scope="col">Pion</th>
            <th scope="col">Position</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="pion in pions"
            :key="pion.id"
            tabindex="0"
            :aria-label="`Déplacer le pion de ${pion.name}`"
            @click="openScoreInput(pion)"
            @keydown.enter="openScoreInput(pion)"
            @keydown.space.prevent="openScoreInput(pion)"
            :class="{'bg-yellow-50 border-2 border-dashed border-blue-500':activePlayerId==pion.id}"
          >
            <th scope="row">{{ pion.name }}</th>
            <td>
              <span
                class="score-track__table-pion"
                :style="pionMarkerStyle(pion.marker)"
                role="img"
                :aria-label="`Pion de ${pion.name}`"
              />
            </td>
            <td>
              {{
                pion.position === 0
                  ? "Départ"
                  : pion.position === ttmConst.trackPositions.length
                    ? "Arrivée"
                    : `${pion.position} / ${ttmConst.trackPositions.length - 1}`
              }}
            </td>
          </tr>
        </tbody>
      </table>
      <div class="grid grid-cols-2 gap-x-20 gap-y-5 w-24 mx-auto mt-10" v-if="selectedPionId!=null">
        <button v-for="item in 10" @click="advancePion(item)">
            {{ item }}
        </button>
        <button  @click="advancePion(-1)">
            {{ -1 }}
        </button>
        <button  @click="advancePion(0)">
            {{ 0}}
        </button>
      </div>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";
import { useScoreStore } from "../wizard/store";

type Pion = {
  id: string;
  name: string;
  position: number;
  marker: number;
};

type PionInput = {
  id: string;
  name?: string;
  position: number;
  marker?: number;
};


import ttmConst from './ttm.const.ts'
import { useTtmStore } from "./ttm.store.ts";
const startPositions = [
  { left: 7.0, top: 87.5 },
  { left: 12.0, top: 87.5 },
  { left: 17.0, top: 87.5 },
  { left: 7.0, top: 93.0 },
  { left: 12.0, top: 93.0 },
  { left: 17.0, top: 93.0 },
] as const;

const scoreStore = useScoreStore();
const ttmStore=useTtmStore()
const emit = defineEmits<{
  (event: "pion-click", payload: { pion: Pion; categorie: string | null }): void;
}>();
const pions = ref<Pion[]>([]);
const selectedPionId = ref<string | null>(null);
const scoreInput = ref<number | null>(1);
const scoreError = ref("");
const showName = ref(false);

const validatePosition = (position: number) => {
  if (!Number.isInteger(position) || position < 0 || position > ttmConst.trackPositions.length) {
    throw new RangeError(`La position doit être comprise entre 0 et ${ttmConst.trackPositions.length}.`);
  }
};

const validateMarker = (marker: number) => {
  if (!Number.isInteger(marker) || marker < 0 || marker > 5) {
    throw new RangeError("Le marqueur doit être compris entre 0 et 5.");
  }
};

const showPions = (items: PionInput[]) => {
  const ids = new Set<string>();
  pions.value = items.map((item, index) => {
    if (!item.id || ids.has(item.id)) {
      throw new Error("Chaque pion doit avoir un identifiant unique.");
    }
    ids.add(item.id);
    validatePosition(item.position);
    const marker = item.marker ?? index % 6;
    validateMarker(marker);
    return { ...item, name: item.name ?? item.id, marker };
  });
};



const positionPion = (id: string, position: number, marker?: number) => {
  if (!id) {
    throw new Error("Le pion doit avoir un identifiant.");
  }
  validatePosition(position);

  const existingPion = pions.value.find((pion) => pion.id === id);
  const nextMarker = marker ?? existingPion?.marker ?? pions.value.length % 6;
  validateMarker(nextMarker);

  if (existingPion) {
    existingPion.position = position;
    existingPion.marker = nextMarker;
  } else {
    pions.value.push({ id, name: id, position, marker: nextMarker });
  }
};

const pionStyle = (pion: Pion, index: number) => {
  if (pion.position === 0) {
    const position = startPositions[pion.marker];
    return {
      left: `${position.left}%`,
      top: `${position.top}%`,
      zIndex: selectedPionId.value === pion.id ? 100 : index + 1,
    };
  }

  const position = ttmConst.trackPositions[pion.position - 1];
  const pionsOnPosition = pions.value.filter((item) => item.position === pion.position);
  const positionIndex = pionsOnPosition.findIndex((item) => item.id === pion.id);
  const angle = (2 * Math.PI * positionIndex) / pionsOnPosition.length;
  const spread = pionsOnPosition.length > 1 ? 1.8 : 0;

  return {
    left: `${position.left + Math.cos(angle) * spread}%`,
    top: `${position.top + Math.sin(angle) * spread}%`,
    zIndex: selectedPionId.value === pion.id ? 100 : index + 1,
  };
};

const pionMarkerStyle = (marker: number) => ({
  backgroundPosition: `${(marker % 3) * 50}% ${Math.floor(marker / 3) * 100}%`,
});

const openScoreInput = (pion: Pion) => {
  ttmStore.setActivePlayer(pion.id);
  scoreInput.value = 1;
  scoreError.value = "";
};

const handlePionClick = (pion: Pion) => {
  const categorie =
    pion.position === 0 ? '---' : ttmConst.trackPositions[pion.position - 1]?.categorie ?? '---';
  emit("pion-click", { pion, categorie });
  ttmStore.setCategorie(categorie);
  scoreStore.setActivePlayer(pion.id)
  openScoreInput(pion);
};

const closeScoreInput = () => {
  selectedPionId.value = null;
  scoreError.value = "";
};

const advancePion = (score:number) => {
  const pion = pions.value.find((item) => item.id === selectedPionId.value);
//   const score = scoreInput.value;

  if (score === null || !Number.isInteger(score) || score < -1 || score > 10 || !pion) {
    scoreError.value = "Saisis un nombre entier entre 1 et 10.";
    return;
    }
    const seleectedName= pions.value.find(p=>p.id==selectedPionId.value)||{name:""}
  const selecteduser= scoreStore.getUsers.findIndex(u=>u.name==seleectedName.name)
  scoreStore.editCurrentRound(selecteduser, score)
  scoreStore.newRound()
    pion.position = Math.min(ttmConst.trackPositions.length, pion.position + score);
  if (score!=-1) closeScoreInput();
};

const syncPionsWithPlayers = () => {
  const currentPions = new Map(pions.value.map((pion) => [pion.id, pion]));
  showPions(
    scoreStore.getUsers.map((player, index) => {
      const currentPion = currentPions.get(player.userId);
      return {
        id: player.userId,
        name: player.name,
          position: scoreStore.getScore(index),
          //. currentPion?.position ?? 0,
        marker: currentPion?.marker ?? index % 6,
      };
    })
  );
};

const activePlayerId = computed(() => {
  return ttmStore.activePlayerId
})
watch(
  () => scoreStore.getUsers.map((player) => ({ id: player.userId, name: player.name })),
  syncPionsWithPlayers
);
watch(scoreStore.cumulativeScore, syncPionsWithPlayers)

onMounted(() => {
  syncPionsWithPlayers();
});

defineExpose({ showPions, positionPion });
</script>

<style scoped>
.score-track-layout {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  max-width: 1500px;
  margin-inline: auto;
}

.score-track {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
  max-width: 1152px;
}

.score-track__map {
  display: block;
  width: 100%;
  height: auto;
}

.score-track__pion-container {
  position: absolute;
  transform: translate(-50%, -50%);
}

.score-track__pion {
  display: block;
  width: clamp(24px, 4.5vw, 52px);
  aspect-ratio: 8 / 9;
  background-image: url("/questions/pions.png");
  background-repeat: no-repeat;
  background-size: 300% 200%;
  mix-blend-mode: multiply;
  border: 0;
  padding: 0;
  cursor: pointer;
  @apply transition delay-150 duration-300 ease-in-out
}

.score-track__players {
  flex: 0 0 270px;
  overflow-x: auto;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 12px;
  background: white;
  color: #111827;
}

.score-track__players h2 {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 600;
}

.score-track__players table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  text-align: left;
}

.score-track__players th,
.score-track__players td {
  border-bottom: 1px solid #e5e7eb;
  padding: 6px 4px;
}

.score-track__players tbody tr {
  cursor: pointer;
}

.score-track__players tbody tr:hover,
.score-track__players tbody tr:focus-visible {
  background: #f3f4f6;
  outline: 2px solid #3b82f6;
  outline-offset: -2px;
}

.score-track__table-pion {
  display: block;
  width: 28px;
  aspect-ratio: 8 / 9;
  background-image: url("/questions/pions.png");
  background-repeat: no-repeat;
  background-size: 300% 200%;
  mix-blend-mode: multiply;
}

.score-track__score-form {
  position: absolute;
  z-index: 20;
  top: 50%;
  left: 50%;
  display: grid;
  gap: 8px;
  width: 210px;
  padding: 12px;
  transform: translate(-50%, -50%);
  border: 1px solid #9ca3af;
  border-radius: 8px;
  background: white;
  box-shadow: 0 4px 14px rgb(0 0 0 / 25%);
  color: #111827;
  font-size: 14px;
}

.score-track__score-form input {
  width: 100%;
  border: 1px solid #9ca3af;
  border-radius: 4px;
  padding: 4px 8px;
}

.score-track__form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.score-track__form-actions button {
  border: 1px solid #9ca3af;
  border-radius: 4px;
  padding: 4px 8px;
  background: #f3f4f6;
  cursor: pointer;
}

.score-track__error {
  margin: 0;
  color: #b91c1c;
}

@media (max-width: 760px) {
  .score-track-layout {
    flex-direction: column;
  }

  .score-track__players {
    width: 100%;
    flex-basis: auto;
  }
}
</style>