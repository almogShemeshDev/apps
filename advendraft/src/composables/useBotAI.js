import { ref, watch } from 'vue'
import { useGameState } from './useGameState.js'
import { meetsRequirements } from '../constants.js'

const DELAY = 650

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export function useBotAI() {
  const { state, pickCard, resolveDiscardChoice } = useGameState()

  const botBusy = ref(false)

  watch(
    () => [state.phase, state.activePlayerIndex, state.round, state.pendingDiscard],
    () => maybeAct(),
    { immediate: true, deep: true }
  )

  async function maybeAct() {
    if (botBusy.value) return
    if (state.phase !== 'playing') return

    // A bot may need to resolve its own pending penalty choice even when it
    // is not the active drafter (e.g. after a failed shared challenge).
    if (state.pendingDiscard) {
      const player = state.players[state.pendingDiscard.playerIndex]
      if (player?.isBot) {
        botBusy.value = true
        await sleep(DELAY)
        resolveDiscardChoice(chooseDiscard(state.pendingDiscard))
        botBusy.value = false
      }
      return
    }

    const player = state.players[state.activePlayerIndex]
    if (!player?.isBot) return

    botBusy.value = true
    await sleep(DELAY)
    const choice = chooseCard(player)
    if (choice) pickCard(choice.rowIndex, choice.mode)
    botBusy.value = false
  }

  function chooseDiscard(pending) {
    if (pending.kind === 'gold') {
      return pending.options.reduce((min, c) => (c.amount < min.amount ? c : min), pending.options[0]).cardId
    }
    return pending.options[0].cardId
  }

  // A guaranteed upgrade is worth a flat baseline; a challenge is worth its
  // reward if it would succeed right now, and heavily penalized if it would
  // fail (losing the card for nothing, plus risking a penalty).
  function scoreOption(player, card, mode) {
    if (mode === 'upgrade') return 2
    if (!meetsRequirements(player, card.requirements)) return -10
    if (card.reward?.kind === 'gold') return 3 + card.reward.amount
    if (card.reward?.kind === 'equipment') return 5
    return 3
  }

  function chooseCard(player) {
    if (!state.row.length) return null
    let best = null
    let bestScore = -Infinity
    state.row.forEach((card, rowIndex) => {
      for (const mode of ['upgrade', 'challenge']) {
        const score = scoreOption(player, card, mode)
        if (score > bestScore) {
          bestScore = score
          best = { rowIndex, mode }
        }
      }
    })
    return best
  }
}
