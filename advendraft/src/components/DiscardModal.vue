<template>
    <div class="overlay">
        <div class="modal">
            <h3 class="modal-title">{{ t('discardTitle') }}</h3>
            <p class="modal-prompt">{{ promptText }}</p>
            <div class="options">
                <button v-for="opt in pending.options" :key="opt.cardId" class="option" @click="choose(opt.cardId)">
                    <span v-if="pending.kind === 'equipment'" class="opt-icon">{{ EQUIPMENT[opt.equip].icon }}</span>
                    <span v-else-if="pending.kind === 'gold'" class="opt-icon">🪙 {{ opt.amount }}</span>
                    <span class="opt-name">{{ opt.name }}</span>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { EQUIPMENT } from '../constants.js'
import { useGameState } from '../composables/useGameState.js'
import { useLang } from '../composables/useLang.js'

const { state, resolveDiscardChoice } = useGameState()
const { t } = useLang()

const pending = computed(() => state.pendingDiscard)

const promptText = computed(() => {
    const p = pending.value
    if (!p) return ''
    if (p.kind === 'attribute') return t('discardAttr', t('attributeName', p.attr))
    if (p.kind === 'equipment') return t('discardEquip')
    return t('discardGold')
})

function choose(cardId) {
    resolveDiscardChoice(cardId)
}
</script>

<style lang="scss" scoped>
@use '../styles/colors' as *;

.overlay {
    position: fixed;
    inset: 0;
    background: $overlay-bg;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    z-index: 50;
}

.modal {
    background: $bg-modal;
    border: 1px solid $border;
    border-radius: 16px;
    padding: 24px 28px;
    max-width: 420px;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.modal-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: $gold;
}

.modal-prompt {
    font-size: 0.85rem;
    color: $text-dim;
}

.options {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.option {
    display: flex;
    align-items: center;
    gap: 10px;
    background: $bg-panel;
    border: 1px solid $border;
    border-radius: 10px;
    padding: 10px 14px;
    cursor: pointer;
    color: $text;
    font-size: 0.9rem;
    text-align: start;
    transition:
        border-color 0.15s,
        background 0.15s;

    &:hover {
        border-color: $danger;
        background: rgba(192, 57, 43, 0.12);
    }
}

.opt-icon {
    font-size: 1.1rem;
    flex-shrink: 0;
}
</style>
