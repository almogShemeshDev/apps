<template>
    <div class="game-over">
        <h1 class="title">{{ t('gameOverTitle') }}</h1>

        <PlayerTableau :players="state.players" />

        <div class="standings">
            <p class="standings-label">{{ t('finalStandings') }}</p>
            <div v-for="p in sortedPlayers" :key="p.name" class="row" :class="{ winner: totalGold(p) === topScore }">
                <span class="name">{{ p.name }}</span>
                <span class="score">🏆 {{ totalGold(p) }}</span>
            </div>
            <p class="winner-line">
                {{ tiedForFirst ? t('tiedLabel') : t('winnerLabel', sortedPlayers[0].name) }}
            </p>
        </div>

        <button class="btn-again" @click="$emit('play-again')">{{ t('playAgain') }}</button>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import PlayerTableau from './PlayerTableau.vue'
import { useGameState } from '../composables/useGameState.js'
import { useLang } from '../composables/useLang.js'
import { totalGold } from '../constants.js'

defineEmits(['play-again'])

const { state } = useGameState()
const { t } = useLang()

const sortedPlayers = computed(() => [...state.players].sort((a, b) => totalGold(b) - totalGold(a)))
const topScore = computed(() => totalGold(sortedPlayers.value[0]) ?? 0)
const tiedForFirst = computed(() => sortedPlayers.value.filter((p) => totalGold(p) === topScore.value).length > 1)
</script>

<style lang="scss" scoped>
@use '../styles/colors' as *;

.game-over {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding: 24px;
}

.title {
    font-size: 2.2rem;
    font-weight: 700;
    color: $gold;
    letter-spacing: 0.04em;
}

.standings {
    background: $bg-panel;
    border: 1px solid $border;
    border-radius: 16px;
    padding: 24px 32px;
    min-width: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
}

.standings-label {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: $text-dim;
}

.row {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 0.95rem;

    &.winner {
        background: rgba(224, 168, 87, 0.15);
        color: $gold;
        font-weight: 700;
    }
}

.winner-line {
    margin-top: 8px;
    font-size: 1rem;
    font-weight: 700;
    color: $gold;
}

.btn-again {
    background: $gold;
    color: $bg-dark;
    border: none;
    padding: 13px 24px;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    letter-spacing: 0.04em;
    transition: background 0.15s;

    &:hover {
        background: $gold-light;
    }
}
</style>
