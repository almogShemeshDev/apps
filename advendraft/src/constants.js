// Adventure Draft is a card-drafting game: a shared deck of 60 Adventure
// Cards (Enemies, Treasures, Equipment, Traps and Quests). Each card can be
// drafted either as an Upgrade (a guaranteed +1 to one attribute) or as a
// Challenge (attempt it with your current attributes/equipment for a bigger
// reward, risking a penalty on failure).

export const ATTRIBUTES = {
  strength: { id: 'strength', icon: '💪' },
  agility: { id: 'agility', icon: '🤸' },
  intelligence: { id: 'intelligence', icon: '🧠' },
  defense: { id: 'defense', icon: '🛡️' },
}

export const ATTRIBUTE_IDS = Object.keys(ATTRIBUTES)

export const EQUIPMENT = {
  sword: { id: 'sword', icon: '🗡️' },
  bow: { id: 'bow', icon: '🏹' },
  hammer: { id: 'hammer', icon: '🔨' },
  shield: { id: 'shield', icon: '🔰' },
  staff: { id: 'staff', icon: '🪄' },
  key: { id: 'key', icon: '🗝️' },
  rope: { id: 'rope', icon: '🪢' },
  torch: { id: 'torch', icon: '🔥' },
}

export const EQUIPMENT_IDS = Object.keys(EQUIPMENT)

export const CARD_TYPES = {
  enemy: { id: 'enemy', icon: '⚔️' },
  treasure: { id: 'treasure', icon: '💎' },
  equipment: { id: 'equipment', icon: '🎒' },
  trap: { id: 'trap', icon: '🕳️' },
  quest: { id: 'quest', icon: '📜' },
}

export const GOLD_ICON = '🪙'

export const MIN_PLAYERS = 1
export const MAX_PLAYERS = 4
export const TOTAL_ROUNDS = 12
export const STARTING_ATTRIBUTE_VALUE = 1

// Each requirement is { attr, min } or { equip }. A condition is an array of
// requirements (AND). `requirements` is an array of conditions (OR).
function attr(id, min) {
  return { attr: id, min }
}
function equip(id) {
  return { equip: id }
}
function gold(amount) {
  return { kind: 'gold', amount }
}
function equipReward(id) {
  return { kind: 'equipment', equip: id }
}
function lose(attrId) {
  return { kind: 'attribute', attr: attrId }
}
const LOSE_EQUIPMENT = { kind: 'equipment' }
const LOSE_GOLD = { kind: 'gold' }

export const CARDS = [
  // Enemies — 18
  { id: '001', name: 'Goblin', type: 'enemy', upgrade: 'agility', requirements: [[attr('strength', 2)], [equip('sword')]], reward: gold(2), penalty: lose('agility') },
  { id: '002', name: 'Giant Rat', type: 'enemy', upgrade: 'intelligence', requirements: [[attr('strength', 2)], [equip('torch')]], reward: gold(2), penalty: lose('defense') },
  { id: '003', name: 'Wolf', type: 'enemy', upgrade: 'defense', requirements: [[attr('strength', 3)], [equip('bow')]], reward: gold(3), penalty: lose('agility') },
  { id: '004', name: 'Skeleton', type: 'enemy', upgrade: 'strength', requirements: [[attr('strength', 3)], [equip('hammer')]], reward: gold(3), penalty: lose('strength') },
  { id: '005', name: 'Bandit', type: 'enemy', upgrade: 'intelligence', requirements: [[attr('strength', 3)], [equip('sword'), attr('strength', 1)]], reward: gold(4), penalty: LOSE_GOLD },
  { id: '006', name: 'Giant Bat', type: 'enemy', upgrade: 'strength', requirements: [[attr('agility', 3)], [equip('bow')]], reward: gold(3), penalty: lose('agility') },
  { id: '007', name: 'Giant Spider', type: 'enemy', upgrade: 'defense', requirements: [[attr('strength', 3)], [equip('torch')]], reward: gold(3), penalty: LOSE_EQUIPMENT },
  { id: '008', name: 'Zombie', type: 'enemy', upgrade: 'agility', requirements: [[attr('strength', 3)], [equip('sword'), attr('strength', 1)]], reward: gold(3), penalty: lose('defense') },
  { id: '009', name: 'Orc', type: 'enemy', upgrade: 'intelligence', requirements: [[attr('strength', 4)], [equip('sword'), attr('strength', 2)]], reward: gold(5), penalty: lose('strength') },
  { id: '010', name: 'Ghost', type: 'enemy', upgrade: 'defense', requirements: [[attr('intelligence', 4)], [equip('staff')]], reward: gold(5), penalty: lose('intelligence') },
  { id: '011', name: 'Witch', type: 'enemy', upgrade: 'strength', requirements: [[attr('intelligence', 4)], [equip('bow'), attr('agility', 2)]], reward: gold(5), penalty: lose('intelligence') },
  { id: '012', name: 'Troll', type: 'enemy', upgrade: 'agility', requirements: [[attr('strength', 5)], [equip('torch'), attr('strength', 2)]], reward: gold(6), penalty: LOSE_EQUIPMENT },
  { id: '013', name: 'Stone Golem', type: 'enemy', upgrade: 'defense', requirements: [[attr('strength', 5)], [equip('hammer'), attr('strength', 2)]], reward: gold(6), penalty: lose('strength') },
  { id: '014', name: 'Harpy', type: 'enemy', upgrade: 'intelligence', requirements: [[attr('agility', 4)], [equip('bow'), attr('agility', 1)]], reward: gold(5), penalty: lose('agility') },
  { id: '015', name: 'Minotaur', type: 'enemy', upgrade: 'agility', requirements: [[attr('strength', 5)], [equip('sword'), attr('strength', 3)]], reward: gold(7), penalty: LOSE_EQUIPMENT },
  { id: '016', name: 'Dark Knight', type: 'enemy', upgrade: 'strength', requirements: [[attr('strength', 4), attr('defense', 3)], [equip('hammer'), attr('strength', 3)]], reward: gold(8), penalty: lose('defense') },
  { id: '017', name: 'Vampire', type: 'enemy', upgrade: 'defense', requirements: [[attr('intelligence', 5)], [equip('staff'), attr('intelligence', 2)]], reward: gold(8), penalty: LOSE_GOLD },
  { id: '018', name: 'Dragon', type: 'enemy', upgrade: 'intelligence', requirements: [[attr('strength', 6)], [equip('bow'), attr('agility', 4)], [equip('staff'), attr('intelligence', 4)]], reward: gold(10), penalty: LOSE_EQUIPMENT },

  // Treasures — 12
  { id: '019', name: 'Lost Purse', type: 'treasure', upgrade: 'strength', requirements: [[attr('agility', 1)]], reward: gold(1), penalty: null },
  { id: '020', name: 'Wooden Chest', type: 'treasure', upgrade: 'intelligence', requirements: [[attr('agility', 2)], [equip('key')]], reward: gold(2), penalty: null },
  { id: '021', name: 'Hidden Coins', type: 'treasure', upgrade: 'defense', requirements: [[attr('intelligence', 2)], [equip('torch')]], reward: gold(2), penalty: null },
  { id: '022', name: 'Silver Chalice', type: 'treasure', upgrade: 'agility', requirements: [[attr('intelligence', 2)]], reward: gold(3), penalty: null },
  { id: '023', name: 'Buried Treasure', type: 'treasure', upgrade: 'strength', requirements: [[attr('strength', 3)]], reward: gold(4), penalty: null },
  { id: '024', name: 'Locked Chest', type: 'treasure', upgrade: 'defense', requirements: [[attr('agility', 3)], [equip('key')]], reward: gold(4), penalty: null },
  { id: '025', name: 'Ancient Statue', type: 'treasure', upgrade: 'agility', requirements: [[attr('strength', 3)], [equip('rope')]], reward: gold(4), penalty: null },
  { id: '026', name: 'Ruby', type: 'treasure', upgrade: 'intelligence', requirements: [[attr('agility', 3)]], reward: gold(4), penalty: null },
  { id: '027', name: 'Enchanted Chest', type: 'treasure', upgrade: 'strength', requirements: [[attr('intelligence', 4)], [equip('staff')]], reward: gold(5), penalty: null },
  { id: '028', name: 'Royal Crown', type: 'treasure', upgrade: 'defense', requirements: [[attr('agility', 4)], [equip('key'), attr('agility', 2)]], reward: gold(6), penalty: null },
  { id: '029', name: 'Forgotten Relic', type: 'treasure', upgrade: 'agility', requirements: [[attr('intelligence', 5)], [equip('torch'), attr('intelligence', 2)]], reward: gold(7), penalty: null },
  { id: '030', name: "King's Treasure", type: 'treasure', upgrade: 'intelligence', requirements: [[attr('agility', 5)], [equip('key'), attr('agility', 3)]], reward: gold(8), penalty: null },

  // Equipment — 16
  { id: '031', name: 'Rusty Sword', type: 'equipment', upgrade: 'agility', requirements: [[attr('strength', 1)]], reward: equipReward('sword'), penalty: null },
  { id: '032', name: "Knight's Sword", type: 'equipment', upgrade: 'intelligence', requirements: [[attr('strength', 2)]], reward: equipReward('sword'), penalty: null },
  { id: '033', name: 'Hunting Bow', type: 'equipment', upgrade: 'strength', requirements: [[attr('agility', 1)]], reward: equipReward('bow'), penalty: null },
  { id: '034', name: 'Elven Bow', type: 'equipment', upgrade: 'defense', requirements: [[attr('agility', 2)]], reward: equipReward('bow'), penalty: null },
  { id: '035', name: 'Iron Hammer', type: 'equipment', upgrade: 'intelligence', requirements: [[attr('strength', 1)]], reward: equipReward('hammer'), penalty: null },
  { id: '036', name: 'War Hammer', type: 'equipment', upgrade: 'agility', requirements: [[attr('strength', 2)]], reward: equipReward('hammer'), penalty: null },
  { id: '037', name: 'Wooden Shield', type: 'equipment', upgrade: 'strength', requirements: [[attr('defense', 1)]], reward: equipReward('shield'), penalty: null },
  { id: '038', name: 'Steel Shield', type: 'equipment', upgrade: 'intelligence', requirements: [[attr('defense', 2)]], reward: equipReward('shield'), penalty: null },
  { id: '039', name: 'Apprentice Staff', type: 'equipment', upgrade: 'defense', requirements: [[attr('intelligence', 1)]], reward: equipReward('staff'), penalty: null },
  { id: '040', name: "Wizard's Staff", type: 'equipment', upgrade: 'strength', requirements: [[attr('intelligence', 2)]], reward: equipReward('staff'), penalty: null },
  { id: '041', name: 'Old Key', type: 'equipment', upgrade: 'agility', requirements: [[attr('intelligence', 1)]], reward: equipReward('key'), penalty: null },
  { id: '042', name: 'Master Key', type: 'equipment', upgrade: 'defense', requirements: [[attr('intelligence', 2)]], reward: equipReward('key'), penalty: null },
  { id: '043', name: "Traveler's Rope", type: 'equipment', upgrade: 'strength', requirements: [[attr('agility', 1)]], reward: equipReward('rope'), penalty: null },
  { id: '044', name: 'Climbing Rope', type: 'equipment', upgrade: 'intelligence', requirements: [[attr('agility', 2)]], reward: equipReward('rope'), penalty: null },
  { id: '045', name: 'Wooden Torch', type: 'equipment', upgrade: 'defense', requirements: [[attr('strength', 1)]], reward: equipReward('torch'), penalty: null },
  { id: '046', name: "Explorer's Torch", type: 'equipment', upgrade: 'agility', requirements: [[attr('intelligence', 2)]], reward: equipReward('torch'), penalty: null },

  // Traps and Obstacles — 8
  { id: '047', name: 'Pit Trap', type: 'trap', upgrade: 'strength', requirements: [[attr('agility', 2)], [equip('rope')]], reward: gold(2), penalty: lose('agility') },
  { id: '048', name: 'Falling Rocks', type: 'trap', upgrade: 'intelligence', requirements: [[attr('defense', 2)], [equip('shield')]], reward: gold(2), penalty: lose('defense') },
  { id: '049', name: 'Arrow Trap', type: 'trap', upgrade: 'agility', requirements: [[attr('agility', 3)], [equip('shield')]], reward: gold(3), penalty: LOSE_EQUIPMENT },
  { id: '050', name: 'Poison Gas', type: 'trap', upgrade: 'defense', requirements: [[attr('defense', 3)], [attr('intelligence', 3)]], reward: gold(3), penalty: lose('strength') },
  { id: '051', name: 'Broken Bridge', type: 'trap', upgrade: 'strength', requirements: [[attr('agility', 3)], [equip('rope')]], reward: gold(3), penalty: LOSE_EQUIPMENT },
  { id: '052', name: 'Dark Tunnel', type: 'trap', upgrade: 'agility', requirements: [[attr('intelligence', 3)], [equip('torch')]], reward: gold(3), penalty: LOSE_GOLD },
  { id: '053', name: 'Cursed Altar', type: 'trap', upgrade: 'defense', requirements: [[attr('intelligence', 4)], [equip('staff')]], reward: gold(4), penalty: lose('intelligence') },
  { id: '054', name: 'Collapsing Dungeon', type: 'trap', upgrade: 'intelligence', requirements: [[attr('agility', 4)], [equip('shield'), attr('defense', 2)]], reward: gold(5), penalty: LOSE_EQUIPMENT },

  // Quests — 6
  { id: '055', name: 'Rescue the Cat', type: 'quest', upgrade: 'defense', requirements: [[attr('agility', 2)], [equip('rope')]], reward: gold(2), penalty: null },
  { id: '056', name: 'Ancient Riddle', type: 'quest', upgrade: 'strength', requirements: [[attr('intelligence', 3)]], reward: gold(4), penalty: null },
  { id: '057', name: 'Save the Merchant', type: 'quest', upgrade: 'agility', requirements: [[attr('strength', 3)], [equip('sword')]], reward: gold(4), penalty: null },
  { id: '058', name: 'Clear the Road', type: 'quest', upgrade: 'strength', requirements: [[attr('strength', 4)], [equip('hammer')]], reward: gold(5), penalty: null },
  { id: '059', name: 'Explore the Ruins', type: 'quest', upgrade: 'strength', requirements: [[attr('intelligence', 4)], [equip('torch'), equip('rope')]], reward: gold(6), penalty: null },
  { id: '060', name: 'Rescue the Princess', type: 'quest', upgrade: 'agility', requirements: [[attr('strength', 4), attr('agility', 3)], [equip('sword'), equip('rope')]], reward: gold(8), penalty: null },
]

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function buildDeck(playerCount) {
  const count = (playerCount + 1) * TOTAL_ROUNDS
  return shuffle(CARDS).slice(0, count)
}

export function startingAttributes() {
  return Object.fromEntries(ATTRIBUTE_IDS.map((id) => [id, STARTING_ATTRIBUTE_VALUE]))
}

export function hasEquipment(player, equipId) {
  return player.equipment.some((e) => e.equip === equipId)
}

function meetsCondition(player, condition) {
  return condition.every((req) => {
    if (req.attr) return player.attributes[req.attr] >= req.min
    if (req.equip) return hasEquipment(player, req.equip)
    return false
  })
}

export function meetsRequirements(player, requirements) {
  return requirements.some((condition) => meetsCondition(player, condition))
}

export function totalGold(player) {
  return player.goldCards.reduce((sum, c) => sum + c.amount, 0)
}

export function eligibleDiscardOptions(player, penaltyKind, attrId) {
  if (penaltyKind === 'attribute') return player.upgradeCards.filter((c) => c.attr === attrId)
  if (penaltyKind === 'equipment') return player.equipment
  if (penaltyKind === 'gold') return player.goldCards
  return []
}

// Describes a single alternative condition as a short label, e.g.
// "Strength 2" or "Sword + Strength 1".
export function describeCondition(condition) {
  return condition
    .map((req) => (req.attr ? `${ATTRIBUTES[req.attr].icon} ${req.min}` : `${EQUIPMENT[req.equip].icon}`))
    .join(' + ')
}

export function describeRequirements(requirements) {
  return requirements.map(describeCondition).join('  or  ')
}
