import { ref, computed } from 'vue'

const ATTRIBUTE_NAMES = {
  en: { strength: 'Strength', agility: 'Agility', intelligence: 'Intelligence', defense: 'Defense' },
  he: { strength: 'כוח', agility: 'זריזות', intelligence: 'תבונה', defense: 'הגנה' },
}

const EQUIPMENT_NAMES = {
  en: { sword: 'Sword', bow: 'Bow', hammer: 'Hammer', shield: 'Shield', staff: 'Magic Staff', key: 'Key', rope: 'Rope', torch: 'Torch' },
  he: { sword: 'חרב', bow: 'קשת', hammer: 'פטיש', shield: 'מגן', staff: 'מטה קסם', key: 'מפתח', rope: 'חבל', torch: 'לפיד' },
}

const TYPE_NAMES = {
  en: { enemy: 'Enemy', treasure: 'Treasure', equipment: 'Equipment', trap: 'Trap', quest: 'Quest' },
  he: { enemy: 'אויב', treasure: 'אוצר', equipment: 'ציוד', trap: 'מלכודת', quest: 'משימה' },
}

const lang = ref('en')

const strings = {
  en: {
    subtitle: 'A card-drafting adventure — upgrade your hero or risk a challenge for treasure',
    playerLabel: (i) => `Player ${i}`,
    playersLabel: 'Players',
    human: 'Human',
    bot: 'Bot',
    startGame: 'Start Game',
    newGame: 'New Game',
    confirmNewGame: 'Start a new game? Current progress will be lost.',

    roundLabel: (n, total) => `Round ${n} / ${total}`,
    deckLabel: (n) => `Deck: ${n} card${n !== 1 ? 's' : ''} left`,
    yourTurn: (name) => `${name}'s turn`,
    activeBadge: 'Active',
    startBadge: '🚩 Starts Round',
    botThinking: (name) => `🤖 ${name} is thinking...`,

    attributeName: (id) => ATTRIBUTE_NAMES.en[id] ?? id,
    equipmentName: (id) => EQUIPMENT_NAMES.en[id] ?? id,
    typeName: (id) => TYPE_NAMES.en[id] ?? id,

    draftRowLabel: 'Draft Row',
    requirementsLabel: 'Requires',
    rewardLabel: 'Reward',
    penaltyLabel: 'On failure',
    noReq: 'No requirement',
    noPenalty: 'No penalty',
    goldReward: (n) => `${n} Gold`,
    equipReward: (name) => `Gain ${name}`,
    loseAttr: (name) => `Lose ${name} upgrade`,
    loseEquip: 'Lose equipment',
    loseGold: 'Lose a gold card',
    canSucceed: 'You qualify',
    cantSucceed: "You don't qualify yet",
    btnUpgrade: (attr) => `Upgrade +1 ${attr}`,
    btnChallenge: 'Challenge',

    tableauLabel: 'Heroes',
    attributesLabel: 'Attributes',
    equipmentLabel: 'Equipment',
    goldLabel: 'Gold',
    noEquipment: '—',

    discardTitle: 'Choose a card to discard',
    discardAttr: (name) => `Lose one ${name} upgrade card — choose which:`,
    discardEquip: 'Lose one equipment card — choose which:',
    discardGold: 'Lose one gold card — choose which:',

    logRoundStart: (round, name) => `Round ${round} — ${name}'s turn`,
    logUpgrade: (name, card, attr) => `${name} took ${card} as an Upgrade (+1 ${attr})`,
    logChallengeSuccess: (name, card) => `${name} succeeded the ${card} challenge and kept the reward`,
    logChallengeFail: (name, card) => `${name} failed the ${card} challenge`,
    logSharedSuccess: (name, card) => `${name} was first to succeed the shared challenge ${card} and claimed the reward`,
    logSharedAvoid: (name, card) => `${name} succeeded the shared challenge ${card} but got no reward`,
    logSharedFail: (name, card) => `${name} failed the shared challenge ${card}`,
    logPenaltyDiscard: (name, card) => `${name} discarded ${card} as a penalty`,
    logPenaltyIgnored: (name) => `${name} had no eligible card — penalty ignored`,
    logGameOver: 'Game over',
    logTitle: 'Game Log',
    logEmpty: 'No actions yet',

    gameOverTitle: 'Game Over',
    finalStandings: 'Final Standings',
    winnerLabel: (name) => `🏆 ${name} wins!`,
    tiedLabel: 'Tied!',
    playAgain: 'Play Again',

    credits: '© 2026 Almog Shemesh · Game Design & Concept · All rights reserved',
  },
  he: {
    subtitle: 'משחק דראפט קלפים הרפתקני — שדרגו את הגיבור שלכם או סכנו באתגר בשביל אוצר',
    playerLabel: (i) => `שחקן ${i}`,
    playersLabel: 'שחקנים',
    human: 'אנושי',
    bot: 'בוט',
    startGame: 'התחל משחק',
    newGame: 'משחק חדש',
    confirmNewGame: 'להתחיל משחק חדש? ההתקדמות הנוכחית תאבד.',

    roundLabel: (n, total) => `סיבוב ${n} / ${total}`,
    deckLabel: (n) => `נותרו ${n} קלפים בחפיסה`,
    yourTurn: (name) => `תור ${name}`,
    activeBadge: 'פעיל',
    startBadge: '🚩 פותח את הסיבוב',
    botThinking: (name) => `🤖 ${name} חושב...`,

    attributeName: (id) => ATTRIBUTE_NAMES.he[id] ?? id,
    equipmentName: (id) => EQUIPMENT_NAMES.he[id] ?? id,
    typeName: (id) => TYPE_NAMES.he[id] ?? id,

    draftRowLabel: 'שורת הקלפים',
    requirementsLabel: 'דורש',
    rewardLabel: 'תגמול',
    penaltyLabel: 'בכישלון',
    noReq: 'אין דרישה',
    noPenalty: 'אין עונש',
    goldReward: (n) => `${n} זהב`,
    equipReward: (name) => `קבל ${name}`,
    loseAttr: (name) => `הפסד קלף שדרוג ${name}`,
    loseEquip: 'הפסד ציוד',
    loseGold: 'הפסד קלף זהב',
    canSucceed: 'אתם עומדים בדרישות',
    cantSucceed: 'עדיין לא עומדים בדרישות',
    btnUpgrade: (attr) => `שדרוג +1 ${attr}`,
    btnChallenge: 'אתגר',

    tableauLabel: 'גיבורים',
    attributesLabel: 'תכונות',
    equipmentLabel: 'ציוד',
    goldLabel: 'זהב',
    noEquipment: '—',

    discardTitle: 'בחרו קלף להשליך',
    discardAttr: (name) => `הפסד קלף שדרוג ${name} אחד — בחרו איזה:`,
    discardEquip: 'הפסד קלף ציוד אחד — בחרו איזה:',
    discardGold: 'הפסד קלף זהב אחד — בחרו איזה:',

    logRoundStart: (round, name) => `סיבוב ${round} — תור ${name}`,
    logUpgrade: (name, card, attr) => `${name} לקח את ${card} כשדרוג (+1 ${attr})`,
    logChallengeSuccess: (name, card) => `${name} הצליח באתגר ${card} ושמר על התגמול`,
    logChallengeFail: (name, card) => `${name} נכשל באתגר ${card}`,
    logSharedSuccess: (name, card) => `${name} היה הראשון להצליח באתגר המשותף ${card} וזכה בתגמול`,
    logSharedAvoid: (name, card) => `${name} הצליח באתגר המשותף ${card} אך לא קיבל תגמול`,
    logSharedFail: (name, card) => `${name} נכשל באתגר המשותף ${card}`,
    logPenaltyDiscard: (name, card) => `${name} השליך את ${card} כעונש`,
    logPenaltyIgnored: (name) => `ל${name} לא היה קלף מתאים — העונש בוטל`,
    logGameOver: 'המשחק הסתיים',
    logTitle: 'יומן משחק',
    logEmpty: 'אין פעולות עדיין',

    gameOverTitle: 'סוף המשחק',
    finalStandings: 'תוצאות סופיות',
    winnerLabel: (name) => `🏆 ${name} ניצח!`,
    tiedLabel: 'תיקו!',
    playAgain: 'שחק שוב',

    credits: '© 2026 אלמוג שמש · עיצוב ורעיון המשחק · כל הזכויות שמורות',
  },
}

export function useLang() {
  function t(key, ...args) {
    const val = strings[lang.value]?.[key] ?? strings.en[key] ?? key
    return typeof val === 'function' ? val(...args) : val
  }
  const dir = computed(() => (lang.value === 'he' ? 'rtl' : 'ltr'))
  function toggleLang() {
    lang.value = lang.value === 'en' ? 'he' : 'en'
  }
  return { lang, t, dir, toggleLang }
}
