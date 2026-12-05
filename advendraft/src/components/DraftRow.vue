<template>
    <div class="draft-row">
        <span class="draft-label">{{ t('draftRowLabel') }}</span>
        <div class="draft-cards">
            <div v-for="(card, i) in row" :key="card.id" class="draft-slot">
                <CardView :card="card" :player="player" />
                <div v-if="clickable" class="actions">
                    <button class="btn-action btn-upgrade" @click="$emit('pick', i, 'upgrade')">
                        {{ t('btnUpgrade', `${ATTRIBUTES[card.upgrade].icon}`) }}
                    </button>
                    <button class="btn-action btn-challenge" @click="$emit('pick', i, 'challenge')">
                        {{ t('btnChallenge') }}
                    </button>
                </div>
            </div>
            <span v-if="!row.length" class="none">—</span>
        </div>
    </div>
</template>

<script setup>
import CardView from './CardView.vue'
import { ATTRIBUTES } from '../constants.js'
import { useLang } from '../composables/useLang.js'

defineProps({
    row: { type: Array, required: true },
    player: { type: Object, default: null },
    clickable: { type: Boolean, default: false },
})
defineEmits(['pick'])

const { t } = useLang()
</script>

<style lang="scss" scoped>
@use '../styles/colors' as *;

.draft-row {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.draft-label {
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: $text-dim;
}

.draft-cards {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.draft-slot {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.actions {
    display: flex;
    gap: 6px;
}

.btn-action {
    flex: 1;
    border: 1px solid $border;
    border-radius: 8px;
    padding: 6px 8px;
    font-size: 0.72rem;
    font-weight: 700;
    cursor: pointer;
    background: transparent;
    color: $text;
    transition:
        background 0.15s,
        border-color 0.15s,
        transform 0.1s;

    &:hover {
        transform: translateY(-1px);
    }
}

.btn-upgrade {
    border-color: $gold;
    color: $gold;

    &:hover {
        background: rgba(224, 168, 87, 0.15);
    }
}

.btn-challenge {
    border-color: $teal;
    color: $teal;

    &:hover {
        background: rgba(45, 212, 191, 0.15);
    }
}

.none {
    color: $text-dim;
    font-size: 0.85rem;
}
</style>
