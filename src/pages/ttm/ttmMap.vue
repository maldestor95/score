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
        class="score-track__pion-container"
        :style="pionStyle(pion, index)"
      >
        <button
          type="button"
          class="score-track__pion"
          :style="pionMarkerStyle(pion.marker)"
          :aria-label="`Déplacer ${pion.name}, case ${pion.position}`"
          @click.stop="openScoreInput(pion)"
        />
        <form
          v-if="selectedPionId === pion.id"
          class="score-track__score-form"
          role="dialog"
          :aria-label="`Déplacer ${pion.name}`"
          @submit.prevent="advancePion"
        >
          <label :for="`score-${pion.id}`">Cases à avancer (1 à 10)</label>
          <input
            :id="`score-${pion.id}`"
            v-model.number="scoreInput"
            type="number"
            min="1"
            max="10"
            step="1"
            required
          />
          <p v-if="scoreError" class="score-track__error" role="alert">{{ scoreError }}</p>
          <div class="score-track__form-actions">
            <button type="submit">Avancer</button>
            <button type="button" @click.stop="closeScoreInput">Annuler</button>
          </div>
        </form>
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
                  : pion.position === trackPositions.length
                    ? "Arrivée"
                    : `${pion.position} / ${trackPositions.length - 1}`
              }}
            </td>
          </tr>
        </tbody>
      </table>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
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

const trackPositions = [
  { categorie: "plaisir", left: 22.1, top: 88.9 },
  { categorie: "mature", left: 30.2, top: 88.9 },
  { categorie: "improbable", left: 38.1, top: 88.9 },
  { categorie: "scolaire", left: 46.5, top: 88.9 },
  { categorie: "plaisir", left: 54.8, top: 88.7 },
  { categorie: "challenge", left: 62.8, top: 88.4 },
  { categorie: "mature", left: 70.6, top: 88.2 },
  { categorie: "improbable", left: 78.1, top: 88.0 },
  { categorie: "scolaire", left: 85.2, top: 81.8 },
  { categorie: "plaisir", left: 88.9, top: 76 },
  { categorie: "mature", left: 88.9, top: 66.3 },
  { categorie: "improbable", left: 90.3, top: 56.4 },
  { categorie: "scolaire", left: 84, top: 50 },
  { categorie: "challenge", left: 77.3, top: 50.8 },
  { categorie: "mature", left: 70.2, top: 53.6 },
  { categorie: "improbable", left: 63, top: 55.2 },
  { categorie: "plaisir", left: 57, top: 57.9 },
  { categorie: "scolaire", left: 54.0, top: 60.0 },
  { categorie: "mature", left: 47.3, top: 62.2 },
  { categorie: "challenge", left: 40.2, top: 64.7 },
  { categorie: "improbable", left: 31.9, top: 67.1 },
  { categorie: "scolaire", left: 23.9, top: 69.6 },
  { categorie: "plaisir", left: 15.7, top: 66.9 },
  { categorie: "mature", left: 9.8, top: 56.8 },
  { categorie: "improbable", left: 8.9, top: 46.5 },
  { categorie: "plaisir", left: 13.1, top: 35.0 },
  { categorie: "mature", left: 20.8, top: 30.6 },
  { categorie: "improbable", left: 28.9, top: 30.6 },
  { categorie: "scolaire", left: 37.4, top: 30.6 },
  { categorie: "plaisir", left: 45.7, top: 30.6 },
  { categorie: "challenge", left: 54.0, top: 30.6 },
  { categorie: "plaisir", left: 62.5, top: 30.6 },
  { categorie: "plaisir", left: 70.3, top: 30.6 },
  { categorie: "challenge", left: 86.0, top: 27.0 },
] as const;

const startPositions = [
  { left: 7.0, top: 87.5 },
  { left: 12.0, top: 87.5 },
  { left: 17.0, top: 87.5 },
  { left: 7.0, top: 93.0 },
  { left: 12.0, top: 93.0 },
  { left: 17.0, top: 93.0 },
] as const;

const scoreStore = useScoreStore();
const pions = ref<Pion[]>([]);
const selectedPionId = ref<string | null>(null);
const scoreInput = ref<number | null>(1);
const scoreError = ref("");

const validatePosition = (position: number) => {
  if (!Number.isInteger(position) || position < 0 || position > trackPositions.length) {
    throw new RangeError(`La position doit être comprise entre 0 et ${trackPositions.length}.`);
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

  const position = trackPositions[pion.position - 1];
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
  selectedPionId.value = pion.id;
  scoreInput.value = 1;
  scoreError.value = "";
};

const closeScoreInput = () => {
  selectedPionId.value = null;
  scoreError.value = "";
};

const advancePion = () => {
  const pion = pions.value.find((item) => item.id === selectedPionId.value);
  const score = scoreInput.value;

  if (score === null || !Number.isInteger(score) || score < 1 || score > 10 || !pion) {
    scoreError.value = "Saisis un nombre entier entre 1 et 10.";
    return;
  }

  pion.position = Math.min(trackPositions.length, pion.position + score);
  closeScoreInput();
};

const syncPionsWithPlayers = () => {
  const currentPions = new Map(pions.value.map((pion) => [pion.id, pion]));
  showPions(
    scoreStore.getUsers.map((player, index) => {
      const currentPion = currentPions.get(player.userId);
      return {
        id: player.userId,
        name: player.name,
        position: currentPion?.position ?? 0,
        marker: currentPion?.marker ?? index % 6,
      };
    })
  );
};

watch(
  () => scoreStore.getUsers.map((player) => ({ id: player.userId, name: player.name })),
  syncPionsWithPlayers
);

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