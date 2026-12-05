import { reactive, computed } from 'vue'
import {
  buildDeck,
  startingAttributes,
  meetsRequirements,
  eligibleDiscardOptions,
  totalGold,
  TOTAL_ROUNDS,
} from '../constants.js'

let nextLogId = 1
let afterDiscardDone = null

const state = reactive({
  phase: 'setup', // 'setup' | 'playing' | 'game-over'
  players: [],
  deck: [],
  row: [], // face-up cards revealed this round, waiting to be drafted
  activePlayerIndex: 0,
  startingPlayerIndex: 0, // who starts the current round (rotates clockwise each round)
  pickedThisRound: 0,
  round: 1,
  totalRounds: TOTAL_ROUNDS,
  discardQueue: [], // [{ playerIndex, kind, attr? }] penalties waiting to be resolved
  pendingDiscard: null, // { playerIndex, kind, attr?, options } — needs a human choice right now
  log: [], // [{ id, type, round, ...typeSpecificData }], oldest first
})

const activePlayer = computed(() => state.players[state.activePlayerIndex])

function pushLog(type, data) {
  state.log.push({ id: nextLogId++, type, round: state.round, ...data })
}

function createPlayer(input) {
  const name = typeof input === 'string' ? input : input.name
  const isBot = typeof input === 'string' ? false : !!input.isBot
  return {
    name,
    isBot,
    attributes: startingAttributes(),
    upgradeCards: [], // [{ cardId, name, attr, type }]
    equipment: [], // [{ cardId, name, equip }]
    goldCards: [], // [{ cardId, name, amount }]
  }
}

function dealRow() {
  const count = Math.min(state.players.length + 1, state.deck.length)
  state.row = state.deck.splice(0, count)
}

function startGame(playerInputs) {
  state.players = playerInputs.map((input) => createPlayer(input))
  state.deck = buildDeck(state.players.length)
  state.round = 1
  state.pickedThisRound = 0
  state.discardQueue = []
  state.pendingDiscard = null
  state.log = []
  state.startingPlayerIndex = Math.floor(Math.random() * state.players.length)
  state.activePlayerIndex = state.startingPlayerIndex
  dealRow()
  state.phase = 'playing'
  pushLog('round-start', { round: state.round, playerName: activePlayer.value.name })
}

function applyUpgrade(player, card) {
  player.attributes[card.upgrade]++
  player.upgradeCards.push({ cardId: card.id, name: card.name, attr: card.upgrade, type: card.type })
}

function applyReward(player, card) {
  if (!card.reward) return
  if (card.reward.kind === 'gold') {
    player.goldCards.push({ cardId: card.id, name: card.name, amount: card.reward.amount })
  } else if (card.reward.kind === 'equipment') {
    player.equipment.push({ cardId: card.id, name: card.name, equip: card.reward.equip })
  }
}

function discardChosenCard(player, kind, attrId, cardId) {
  if (kind === 'attribute') {
    const idx = player.upgradeCards.findIndex((c) => c.cardId === cardId)
    if (idx === -1) return
    const [removed] = player.upgradeCards.splice(idx, 1)
    player.attributes[removed.attr]--
    pushLog('penalty-discard', { playerName: player.name, cardName: removed.name, kind: 'attribute' })
  } else if (kind === 'equipment') {
    const idx = player.equipment.findIndex((c) => c.cardId === cardId)
    if (idx === -1) return
    const [removed] = player.equipment.splice(idx, 1)
    pushLog('penalty-discard', { playerName: player.name, cardName: removed.name, kind: 'equipment' })
  } else if (kind === 'gold') {
    const idx = player.goldCards.findIndex((c) => c.cardId === cardId)
    if (idx === -1) return
    const [removed] = player.goldCards.splice(idx, 1)
    pushLog('penalty-discard', { playerName: player.name, cardName: removed.name, kind: 'gold' })
  }
}

function botChooseDiscard(kind, options) {
  if (kind === 'gold') {
    return options.reduce((min, c) => (c.amount < min.amount ? c : min), options[0]).cardId
  }
  return options[0].cardId
}

function processDiscardQueue() {
  while (state.discardQueue.length) {
    const item = state.discardQueue[0]
    const player = state.players[item.playerIndex]
    const options = eligibleDiscardOptions(player, item.kind, item.attr)

    if (!options.length) {
      pushLog('penalty-ignored', { playerName: player.name })
      state.discardQueue.shift()
      continue
    }

    if (player.isBot) {
      const cardId = botChooseDiscard(item.kind, options)
      discardChosenCard(player, item.kind, item.attr, cardId)
      state.discardQueue.shift()
      continue
    }

    state.pendingDiscard = { ...item, options }
    return
  }

  state.pendingDiscard = null
  const cb = afterDiscardDone
  afterDiscardDone = null
  if (cb) cb()
}

function resolveDiscardChoice(cardId) {
  const item = state.pendingDiscard
  if (!item) return
  const player = state.players[item.playerIndex]
  discardChosenCard(player, item.kind, item.attr, cardId)
  state.discardQueue.shift()
  state.pendingDiscard = null
  processDiscardQueue()
}

function pickCard(rowIndex, mode) {
  if (state.phase !== 'playing' || state.pendingDiscard) return
  const card = state.row[rowIndex]
  if (!card) return

  const player = state.players[state.activePlayerIndex]
  state.row.splice(rowIndex, 1)

  if (mode === 'upgrade') {
    applyUpgrade(player, card)
    pushLog('upgrade', { playerName: player.name, cardName: card.name, attr: card.upgrade })
  } else {
    const success = meetsRequirements(player, card.requirements)
    if (success) {
      applyReward(player, card)
      pushLog('challenge-success', { playerName: player.name, cardName: card.name, reward: card.reward })
    } else {
      if (card.penalty) state.discardQueue.push({ playerIndex: state.activePlayerIndex, kind: card.penalty.kind, attr: card.penalty.attr })
      pushLog('challenge-fail', { playerName: player.name, cardName: card.name })
    }
  }

  state.pickedThisRound++
  afterDiscardDone = advanceAfterPick
  processDiscardQueue()
}

function advanceAfterPick() {
  if (state.pickedThisRound < state.players.length) {
    state.activePlayerIndex = (state.activePlayerIndex + 1) % state.players.length
    return
  }
  resolveSharedChallenge()
}

function resolveSharedChallenge() {
  const card = state.row[0]
  state.row = []

  if (card) {
    const order = state.players.map((_, i) => (state.startingPlayerIndex + i) % state.players.length)
    const results = order.map((idx) => ({ idx, success: meetsRequirements(state.players[idx], card.requirements) }))
    const firstSuccess = results.find((r) => r.success)

    for (const r of results) {
      const player = state.players[r.idx]
      if (r.success) {
        if (firstSuccess && r.idx === firstSuccess.idx && card.reward) {
          applyReward(player, card)
          pushLog('shared-success', { playerName: player.name, cardName: card.name, reward: card.reward })
        } else {
          pushLog('shared-avoid', { playerName: player.name, cardName: card.name })
        }
      } else {
        if (card.penalty) state.discardQueue.push({ playerIndex: r.idx, kind: card.penalty.kind, attr: card.penalty.attr })
        pushLog('shared-fail', { playerName: player.name, cardName: card.name })
      }
    }
  }

  afterDiscardDone = afterSharedResolved
  processDiscardQueue()
}

function afterSharedResolved() {
  if (state.round >= state.totalRounds || state.deck.length === 0) {
    endGame()
    return
  }

  state.round++
  state.startingPlayerIndex = (state.startingPlayerIndex + 1) % state.players.length
  state.activePlayerIndex = state.startingPlayerIndex
  state.pickedThisRound = 0
  dealRow()
  pushLog('round-start', { round: state.round, playerName: activePlayer.value.name })
}

function endGame() {
  state.phase = 'game-over'
  pushLog('game-over', {})
}

function resetGame() {
  state.phase = 'setup'
  state.players = []
  state.deck = []
  state.row = []
  state.activePlayerIndex = 0
  state.startingPlayerIndex = 0
  state.pickedThisRound = 0
  state.round = 1
  state.discardQueue = []
  state.pendingDiscard = null
  state.log = []
}

export function useGameState() {
  return {
    state,
    activePlayer,
    startGame,
    pickCard,
    resolveDiscardChoice,
    resetGame,
    totalGold,
  }
}
