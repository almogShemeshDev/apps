<template>
    <div class="card-view" :class="card.type">
        <div class="card-head">
            <span class="type-icon">{{ CARD_TYPES[card.type].icon }}</span>
            <span class="card-name">{{ card.name }}</span>
        </div>

        <div class="card-line upgrade-line">
            <span class="line-label">↑</span>
            <span>{{ ATTRIBUTES[card.upgrade].icon }} {{ t('attributeName', card.upgrade) }}</span>
        </div>

        <div class="card-line">
            <span class="line-label">{{ t('requirementsLabel') }}</span>
            <span>{{ reqText }}</span>
        </div>

        <div class="card-line">
            <span class="line-label">{{ t('rewardLabel') }}</span>
            <span>{{ rewardText }}</span>
        </div>

        <div class="card-line">
            <span class="line-label">{{ t('penaltyLabel') }}</span>
            <span>{{ penaltyText }}</span>
        </div>

        <div v-if="player" class="qualify" :class="{ ok: qualifies, no: !qualifies }">
            {{ qualifies ? t('canSucceed') : t('cantSucceed') }}
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { ATTRIBUTES, EQUIPMENT, CARD_TYPES, meetsRequirements } from '../constants.js'
import { useLang } from '../composables/useLang.js'

const props = defineProps({
    card: { type: Object, required: true },
    player: { type: Object, default: null },
})

const { t } = useLang()

function describeCondition(condition) {
    return condition
        .map((req) => (req.attr ? `${ATTRIBUTES[req.attr].icon}${req.min}` : `${EQUIPMENT[req.equip].icon}`))
        .join(' + ')
}

const reqText = computed(() => props.card.requirements.map(describeCondition).join('  or  '))

const rewardText = computed(() => {
    const r = props.card.reward
    if (!r) return t('noReq')
    if (r.kind === 'gold') return `🪙 ${t('goldReward', r.amount)}`
    return `${EQUIPMENT[r.equip].icon} ${t('equipReward', t('equipmentName', r.equip))}`
})

const penaltyText = computed(() => {
    const p = props.card.penalty
    if (!p) return t('noPenalty')
    if (p.kind === 'attribute') return t('loseAttr', t('attributeName', p.attr))
    if (p.kind === 'equipment') return t('loseEquip')
    return t('loseGold')
})

const qualifies = computed(() => (props.player ? meetsRequirements(props.player, props.card.requirements) : false))
</script>

<style lang="scss" scoped>
@use '../styles/colors' as *;

.card-view {
    display: flex;
    flex-direction: column;
    gap: 4px;
    background: $bg-panel;
    border: 1px solid $border;
    border-radius: 10px;
    padding: 10px 12px;
    font-size: 0.78rem;
    min-width: 190px;

    &.enemy {
        box-shadow: inset 3px 0 0 $danger;
    }
    &.treasure {
        box-shadow: inset 3px 0 0 $gold;
    }
    &.equipment {
        box-shadow: inset 3px 0 0 $teal;
    }
    &.trap {
        box-shadow: inset 3px 0 0 #8a5fd6;
    }
    &.quest {
        box-shadow: inset 3px 0 0 $success;
    }
}

.card-head {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
}

.type-icon {
    font-size: 1.1rem;
}

.card-name {
    font-weight: 700;
    font-size: 0.9rem;
    color: $text;
}

.card-line {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    color: $text-dim;

    span:last-child {
        color: $text;
        text-align: end;
    }
}

.upgrade-line .line-label {
    color: $gold;
    font-weight: 700;
}

.line-label {
    flex-shrink: 0;
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.qualify {
    margin-top: 4px;
    text-align: center;
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    border-radius: 6px;
    padding: 3px 0;

    &.ok {
        background: rgba(76, 175, 111, 0.18);
        color: $success;
    }
    &.no {
        background: rgba(192, 57, 43, 0.15);
        color: $danger;
    }
}
</style>
