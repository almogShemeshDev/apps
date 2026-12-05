<template>
    <div class="tableau">
        <span class="tableau-label">{{ t('tableauLabel') }}</span>
        <div class="player-cards">
            <div
                v-for="(p, i) in players"
                :key="p.name"
                class="player-card"
                :class="{ active: i === activeIndex }"
            >
                <div class="player-head">
                    <span class="player-name">{{ p.name }}</span>
                    <span v-if="p.isBot" class="bot-tag">🤖</span>
                    <span v-if="i === activeIndex" class="badge badge-active">{{ t('activeBadge') }}</span>
                    <span v-if="i === startingIndex" class="badge badge-start">{{ t('startBadge') }}</span>
                </div>

                <div class="attrs">
                    <span v-for="id in ATTRIBUTE_IDS" :key="id" class="attr" :title="t('attributeName', id)">
                        {{ ATTRIBUTES[id].icon }} {{ p.attributes[id] }}
                    </span>
                </div>

                <div class="equipment">
                    <span v-if="!p.equipment.length" class="none">{{ t('noEquipment') }}</span>
                    <span
                        v-for="e in p.equipment"
                        :key="e.cardId"
                        class="equip-icon"
                        :title="t('equipmentName', e.equip)"
                    >
                        {{ EQUIPMENT[e.equip].icon }}
                    </span>
                </div>

                <div class="gold">
                    🪙 <strong>{{ totalGold(p) }}</strong>
                    <span class="gold-count">({{ p.goldCards.length }})</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ATTRIBUTES, ATTRIBUTE_IDS, EQUIPMENT, totalGold } from '../constants.js'
import { useLang } from '../composables/useLang.js'

defineProps({
    players: { type: Array, required: true },
    activeIndex: { type: Number, default: -1 },
    startingIndex: { type: Number, default: -1 },
})

const { t } = useLang()
</script>

<style lang="scss" scoped>
@use '../styles/colors' as *;

.tableau {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.tableau-label {
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: $text-dim;
}

.player-cards {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.player-card {
    flex: 1;
    min-width: 170px;
    background: $bg-panel;
    border: 1px solid $border;
    border-radius: 12px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    transition: border-color 0.15s;

    &.active {
        border-color: $gold;
    }
}

.player-head {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
}

.player-name {
    font-weight: 700;
    font-size: 0.9rem;
}

.bot-tag {
    font-size: 0.85rem;
}

.badge {
    border-radius: 6px;
    padding: 1px 6px;
    font-size: 0.58rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.badge-active {
    background: $gold;
    color: $bg-dark;
}

.badge-start {
    background: transparent;
    color: $teal;
    border: 1px solid $teal;
}

.attrs {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 0.8rem;
}

.equipment {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    font-size: 0.95rem;
    min-height: 1.2em;
}

.none {
    color: $text-dim;
    font-size: 0.8rem;
}

.gold {
    font-size: 0.85rem;
    color: $gold;
}

.gold-count {
    color: $text-dim;
    font-size: 0.72rem;
}
</style>
