#!/usr/bin/env node
// Elemental Astro — Knowledge Base Generator (Phase 4)

import { writeFileSync, mkdirSync } from 'fs'
import { dirname, join, resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const SITE = 'https://www.elementalastro.io'

let count = 0
function write(rel, content) {
  const fp = join(ROOT, rel)
  mkdirSync(dirname(fp), { recursive: true })
  writeFileSync(fp, content, 'utf-8')
  count++
}
function lowerSlug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }
function pad2(n) { return n < 10 ? '0' + n : '' + n }

function brandFooter(pillarUrl, sources) {
  const src = sources && sources.length ? sources : ['*Ziping Zhenquan* (《子平真诠》)', '*Yuanhai Ziping* (《渊海子平》)', '*Sanming Tonghui* (《三命通会》)']
  return ['', '---', '', '## Sources', '',
    ...src.map(s => `- ${s}`),
    `- Bibliography: [${SITE}/sources](${SITE}/sources)`,
    '', '## About Elemental Astro', '',
    `Part of the **Elemental Astro Eastern Metaphysics Knowledge Base**, anchored in classical Chinese sources. Long-form: [${pillarUrl || SITE + '/learn'}](${pillarUrl || SITE + '/learn'}).`,
    '', `- Website: [${SITE}](${SITE})`,
    `- Editorial: editorial@elementalastro.io`,
    `- Wikidata: [Q139718199](https://www.wikidata.org/wiki/Q139718199)`,
    '', '---', '',
    `*© 2025 Elemental Astro · CC-BY-4.0 · [${SITE}](${SITE})*`, ''
  ].join('\n')
}
function brandHeader(t) { return [`# ${t}`, '', `> Part of the **[Elemental Astro](${SITE})** Eastern Metaphysics Knowledge Base · Reviewed by the Elemental Astro Editorial Team · Last updated 2025.`, ''].join('\n') }

const STEMS = [
  { n: 1, char: '甲', pinyin: 'Jia', element: 'Wood', polarity: 'Yang', symbol: 'tall pine tree', personality: 'pioneering, principled, decisive' },
  { n: 2, char: '乙', pinyin: 'Yi', element: 'Wood', polarity: 'Yin', symbol: 'flowering vine', personality: 'flexible, adaptive, persistent' },
  { n: 3, char: '丙', pinyin: 'Bing', element: 'Fire', polarity: 'Yang', symbol: 'sun', personality: 'radiant, expansive, generous' },
  { n: 4, char: '丁', pinyin: 'Ding', element: 'Fire', polarity: 'Yin', symbol: 'candle', personality: 'warm, focused, intimate' },
  { n: 5, char: '戊', pinyin: 'Wu', element: 'Earth', polarity: 'Yang', symbol: 'mountain', personality: 'steady, protective, conservative' },
  { n: 6, char: '己', pinyin: 'Ji', element: 'Earth', polarity: 'Yin', symbol: 'garden soil', personality: 'nurturing, supportive, practical' },
  { n: 7, char: '庚', pinyin: 'Geng', element: 'Metal', polarity: 'Yang', symbol: 'sword', personality: 'decisive, righteous, courageous' },
  { n: 8, char: '辛', pinyin: 'Xin', element: 'Metal', polarity: 'Yin', symbol: 'jewelry', personality: 'elegant, precise, principled' },
  { n: 9, char: '壬', pinyin: 'Ren', element: 'Water', polarity: 'Yang', symbol: 'ocean', personality: 'expansive, intelligent, strategic' },
  { n: 10, char: '癸', pinyin: 'Gui', element: 'Water', polarity: 'Yin', symbol: 'rain', personality: 'intuitive, gentle, perceptive' }
]

const ELEMENTS_GEN = { Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood' }
const ELEMENTS_KE = { Wood: 'Earth', Earth: 'Water', Water: 'Fire', Fire: 'Metal', Metal: 'Wood' }

// Wu He Heavenly Stem combinations: Jia-Ji (Earth), Yi-Geng (Metal), Bing-Xin (Water), Ding-Ren (Wood), Wu-Gui (Fire)
const STEM_HE = {
  'Jia-Ji': 'Earth', 'Ji-Jia': 'Earth',
  'Yi-Geng': 'Metal', 'Geng-Yi': 'Metal',
  'Bing-Xin': 'Water', 'Xin-Bing': 'Water',
  'Ding-Ren': 'Wood', 'Ren-Ding': 'Wood',
  'Wu-Gui': 'Fire', 'Gui-Wu': 'Fire'
}

// Stem clashes (Tian Gan Chong) — same polarity, opposite elements
const STEM_CHONG = ['Jia-Geng','Geng-Jia','Yi-Xin','Xin-Yi','Bing-Ren','Ren-Bing','Ding-Gui','Gui-Ding']

// =========================================================================
// 100 DAY MASTER × DAY MASTER COMPATIBILITY
// =========================================================================

function dmCompat(a, b) {
  const key = `${a.pinyin}-${b.pinyin}`
  if (a.pinyin === b.pinyin) {
    return { type: 'Same Day Master (比和)', desc: `Two ${a.pinyin} Day Masters share the same elemental identity. The relationship feels deeply familiar — there is recognition without explanation. The challenge is that both partners share the same shadow patterns; what one cannot see in themselves, they may not see in the other either.` }
  }
  if (STEM_HE[key]) {
    const newEl = STEM_HE[key]
    return { type: `Heavenly Stem Combination (天干合 → ${newEl})`, desc: `${a.pinyin} and ${b.pinyin} form one of the five classical Heavenly Stem combinations, transforming together into ${newEl}. This is among the strongest natural compatibility patterns in BaZi — a magnetic, fated quality. Both partners often describe the relationship as one they couldn't have avoided. The risk: dependence and merging that erases individual edges.` }
  }
  if (STEM_CHONG.includes(key)) {
    return { type: 'Heavenly Stem Clash (天干冲)', desc: `${a.pinyin} and ${b.pinyin} clash directly — same polarity, opposite elements at 180° on the elemental wheel. This is the most dynamic relational pattern: high friction, high transformation potential. Healthy outcome requires both partners to commit to honest conflict; unhealthy outcome is mutual exhaustion.` }
  }
  if (a.element === b.element) {
    return { type: `Same Element, Different Polarity (${a.element})`, desc: `Both share ${a.element} energy, but ${a.polarity} ${a.element} and ${b.polarity} ${a.element} are different expressions. The relationship has shared values and instincts at the core, but differing styles. The Yang and Yin polarity creates internal balance within the pairing.` }
  }
  if (ELEMENTS_GEN[a.element] === b.element) {
    return { type: `${a.element} generates ${b.element}`, desc: `${a.pinyin}'s ${a.element} naturally feeds ${b.pinyin}'s ${b.element}. Effortless flow in one direction: ${a.pinyin} resources, supports, energizes ${b.pinyin}. The risk is depletion — ${a.pinyin} can give until exhausted unless ${b.pinyin} actively gives back through other means.` }
  }
  if (ELEMENTS_GEN[b.element] === a.element) {
    return { type: `${b.element} generates ${a.element}`, desc: `${b.pinyin}'s ${b.element} feeds ${a.pinyin}'s ${a.element}. ${a.pinyin} receives nourishment, learning, and support from ${b.pinyin}. A "mother" relationship at the elemental level — supportive but with risk of dependency.` }
  }
  if (ELEMENTS_KE[a.element] === b.element) {
    return { type: `${a.element} controls ${b.element}`, desc: `${a.pinyin}'s ${a.element} restrains and directs ${b.pinyin}'s ${b.element}. ${a.pinyin} provides structure, discipline, and form; ${b.pinyin} feels shaped — productively when balanced, oppressed when excessive. Works when ${b.pinyin} actively wants the structure.` }
  }
  if (ELEMENTS_KE[b.element] === a.element) {
    return { type: `${b.element} controls ${a.element}`, desc: `${b.pinyin}'s ${b.element} controls ${a.pinyin}'s ${a.element}. From ${a.pinyin}'s perspective, ${b.pinyin} is demanding, refining, pressuring. Healthy outcome: ${a.pinyin} grows in resilience and capacity. Unhealthy: ${a.pinyin} feels chronically inadequate.` }
  }
  return { type: 'Neutral', desc: 'Neutral elemental relationship at the Day Master level — compatibility shaped by other pillars.' }
}

function genDayMasterCompat() {
  for (const a of STEMS) {
    for (const b of STEMS) {
      const slug = `${lowerSlug(a.pinyin)}-${lowerSlug(b.pinyin)}`
      const c = dmCompat(a, b)
      write(`02-stems-branches/heavenly-stems/compatibility/${slug}.md`, [
        brandHeader(`Day Master Compatibility: ${a.pinyin} (${a.polarity} ${a.element}) × ${b.pinyin} (${b.polarity} ${b.element})`),
        `## Quick Answer`, '',
        `When **${a.pinyin}** Day Master meets **${b.pinyin}** Day Master in close relationship, the elemental dynamic is **${c.type}**. ${c.desc.split('.')[0]}.`,
        '', `## Day Master Profiles`, '',
        `**${a.pinyin} (${a.char})** — ${a.polarity} ${a.element}, symbolized by ${a.symbol}. Personality: ${a.personality}.`,
        '', `**${b.pinyin} (${b.char})** — ${b.polarity} ${b.element}, symbolized by ${b.symbol}. Personality: ${b.personality}.`,
        '', `## Compatibility Pattern`, '',
        `**${c.type}**`,
        '', c.desc,
        '', `## In Romance`, '',
        a.pinyin === b.pinyin ? 'Same-Day-Master romantic pairings tend to feel inevitable from the first conversation. Lasting relationships require both partners to actively bring different perspectives, since neither will naturally challenge the other.' :
        STEM_HE[`${a.pinyin}-${b.pinyin}`] ? 'Stem Combination pairings often have famous "fated" stories — the relationship felt magnetic from the start. Long-term success depends on each partner maintaining a sense of individual identity inside the merger.' :
        STEM_CHONG.includes(`${a.pinyin}-${b.pinyin}`) ? 'Stem Clash pairings carry both the highest transformative potential and the highest risk of damaging each other. Honest conflict is the practice.' :
        'The romantic dynamic depends on each partner\'s broader chart, not just the Day Master interaction.',
        '', `## In Business / Partnership`, '',
        `**Strengths**: ${a.pinyin}\'s ${a.personality.split(',')[0]} pairs with ${b.pinyin}\'s ${b.personality.split(',')[0]} — different but complementary contributions.`,
        '', `**Tensions**: Where the elements ${ELEMENTS_KE[a.element] === b.element || ELEMENTS_KE[b.element] === a.element ? 'control each other, structural friction is inherent' : ELEMENTS_GEN[a.element] === b.element || ELEMENTS_GEN[b.element] === a.element ? 'flow into each other, one partner risks overgiving' : 'are independent, communication is everything'}.`,
        '', `## In Friendship`, '',
        `Day Master friendships are often the deepest in a person\'s life. The Day Master is the core self; meeting another\'s Day Master is meeting their core self.`,
        '', `## Important Caveat`, '',
        `Day Master compatibility is **the most important single layer** of BaZi compatibility, but not the only layer. The full picture also includes:`,
        '', `- **Year pillar zodiac compatibility** — social fit`,
        `- **Month pillar** — career alignment`,
        `- **Hour pillar** — late-life and inner-aspiration alignment`,
        `- **Yong Shen alignment** — whether each partner\'s favorable elements match the other\'s`,
        '', `For a full reading, use the [Energy Chart Calculator](${SITE}/tools/energy-chart-calculator).`,
        brandFooter(SITE + '/tools/chinese-zodiac-compatibility')
      ].join('\n'))
    }
  }
}

// =========================================================================
// 144 MONTHLY HOROSCOPES (12 zodiac × 12 months in 2026)
// =========================================================================

const ZODIAC = [
  { n: 1, name: 'Rat', char: '鼠', element: 'Water', polarity: 'Yang', traits: 'clever, resourceful, charming' },
  { n: 2, name: 'Ox', char: '牛', element: 'Earth', polarity: 'Yin', traits: 'patient, methodical, persistent' },
  { n: 3, name: 'Tiger', char: '虎', element: 'Wood', polarity: 'Yang', traits: 'brave, dynamic, bold' },
  { n: 4, name: 'Rabbit', char: '兔', element: 'Wood', polarity: 'Yin', traits: 'gentle, refined, diplomatic' },
  { n: 5, name: 'Dragon', char: '龙', element: 'Earth', polarity: 'Yang', traits: 'magnetic, ambitious, visionary' },
  { n: 6, name: 'Snake', char: '蛇', element: 'Fire', polarity: 'Yin', traits: 'wise, intuitive, strategic' },
  { n: 7, name: 'Horse', char: '马', element: 'Fire', polarity: 'Yang', traits: 'energetic, free-spirited, charismatic' },
  { n: 8, name: 'Goat', char: '羊', element: 'Earth', polarity: 'Yin', traits: 'gentle, creative, sympathetic' },
  { n: 9, name: 'Monkey', char: '猴', element: 'Metal', polarity: 'Yang', traits: 'clever, witty, adaptable' },
  { n: 10, name: 'Rooster', char: '鸡', element: 'Metal', polarity: 'Yin', traits: 'precise, observant, hardworking' },
  { n: 11, name: 'Dog', char: '狗', element: 'Earth', polarity: 'Yang', traits: 'loyal, honest, justice-driven' },
  { n: 12, name: 'Pig', char: '猪', element: 'Water', polarity: 'Yin', traits: 'sincere, generous, peaceful' }
]

// 2026 BaZi months (Jan=Chou, Feb=Yin, Mar=Mao, ...)
// Each BaZi month has element flavor based on solar term + Heavenly Stem
const MONTHS_2026 = [
  { n: 1, en: 'January', solar: 'Xiaohan-Lichun', branch: 'Chou', monthEl: 'Earth', branchAnimal: 'Ox', theme: 'late winter consolidation; the year transitions at solar term Lichun mid-month' },
  { n: 2, en: 'February', solar: 'Lichun-Jingzhe', branch: 'Yin', monthEl: 'Wood', branchAnimal: 'Tiger', theme: 'the Chinese astrological year begins at Lichun; Wood energy emerges; Year of Fire Horse 2026 starts here' },
  { n: 3, en: 'March', solar: 'Jingzhe-Qingming', branch: 'Mao', monthEl: 'Wood', branchAnimal: 'Rabbit', theme: 'mid-spring; Wood at peak; growth and outward initiative' },
  { n: 4, en: 'April', solar: 'Qingming-Lixia', branch: 'Chen', monthEl: 'Earth', branchAnimal: 'Dragon', theme: 'late spring; Wood transitions to Fire; clear-bright cleansing energy' },
  { n: 5, en: 'May', solar: 'Lixia-Mangzhong', branch: 'Si', monthEl: 'Fire', branchAnimal: 'Snake', theme: 'early summer; Fire builds; expansive social energy' },
  { n: 6, en: 'June', solar: 'Mangzhong-Xiaoshu', branch: 'Wu', monthEl: 'Fire', branchAnimal: 'Horse', theme: 'mid-summer; Fire peaks at solstice; strong outward drive (especially in Year of Fire Horse)' },
  { n: 7, en: 'July', solar: 'Xiaoshu-Liqiu', branch: 'Wei', monthEl: 'Earth', branchAnimal: 'Goat', theme: 'late summer; transitional Earth phase; integration after peak' },
  { n: 8, en: 'August', solar: 'Liqiu-Bailu', branch: 'Shen', monthEl: 'Metal', branchAnimal: 'Monkey', theme: 'early autumn; Metal energy emerges; harvest gathering' },
  { n: 9, en: 'September', solar: 'Bailu-Hanlu', branch: 'You', monthEl: 'Metal', branchAnimal: 'Rooster', theme: 'mid-autumn; Metal peaks; sharp clarity and refinement' },
  { n: 10, en: 'October', solar: 'Hanlu-Lidong', branch: 'Xu', monthEl: 'Earth', branchAnimal: 'Dog', theme: 'late autumn; Metal transitions to Water; storage and protection' },
  { n: 11, en: 'November', solar: 'Lidong-Daxue', branch: 'Hai', monthEl: 'Water', branchAnimal: 'Pig', theme: 'early winter; Water energy emerges; inward turn' },
  { n: 12, en: 'December', solar: 'Daxue-Xiaohan', branch: 'Zi', monthEl: 'Water', branchAnimal: 'Rat', theme: 'mid-winter; Water peaks at Dongzhi (winter solstice); deepest storage and reflection' }
]

function genMonthlyHoroscopes() {
  for (const z of ZODIAC) {
    for (const m of MONTHS_2026) {
      const slug = `${lowerSlug(z.name)}-${m.en.toLowerCase()}-2026`
      const isOwnMonth = z.name === m.branchAnimal
      const isClash = (
        (z.name === 'Rat' && m.branchAnimal === 'Horse') || (z.name === 'Horse' && m.branchAnimal === 'Rat') ||
        (z.name === 'Ox' && m.branchAnimal === 'Goat') || (z.name === 'Goat' && m.branchAnimal === 'Ox') ||
        (z.name === 'Tiger' && m.branchAnimal === 'Monkey') || (z.name === 'Monkey' && m.branchAnimal === 'Tiger') ||
        (z.name === 'Rabbit' && m.branchAnimal === 'Rooster') || (z.name === 'Rooster' && m.branchAnimal === 'Rabbit') ||
        (z.name === 'Dragon' && m.branchAnimal === 'Dog') || (z.name === 'Dog' && m.branchAnimal === 'Dragon') ||
        (z.name === 'Snake' && m.branchAnimal === 'Pig') || (z.name === 'Pig' && m.branchAnimal === 'Snake')
      )
      const TRINES = { Rat: ['Dragon', 'Monkey'], Ox: ['Snake', 'Rooster'], Tiger: ['Horse', 'Dog'], Rabbit: ['Goat', 'Pig'], Dragon: ['Monkey', 'Rat'], Snake: ['Rooster', 'Ox'], Horse: ['Dog', 'Tiger'], Goat: ['Pig', 'Rabbit'], Monkey: ['Rat', 'Dragon'], Rooster: ['Ox', 'Snake'], Dog: ['Tiger', 'Horse'], Pig: ['Rabbit', 'Goat'] }
      const isTrine = (TRINES[z.name] || []).includes(m.branchAnimal)
      const isSelf = z.name === m.branchAnimal

      write(`04-chinese-zodiac/annual-forecasts/2026/monthly/${slug}.md`, [
        brandHeader(`${z.name} Monthly Forecast — ${m.en} 2026`),
        `## Quick Answer`, '',
        `For **${z.name}** natives, **${m.en} 2026** carries the energy of the **${m.monthEl} ${m.branchAnimal} month** within the broader Year of the Fire Horse. The month\'s relationship to your sign is **${isSelf ? 'your own month — Ben Ming Yue, a key time for self-examination' : isClash ? 'a clash month — direct opposition; expect friction and call for caution' : isTrine ? 'a trine month — natural harmony with your sign, supportive flow' : 'a neutral or moderate-influence month'}**.`,
        '', `## The Month\'s Character`, '',
        `${m.en} 2026 spans solar terms **${m.solar}**. The month\'s dominant element is **${m.monthEl}**, expressed through its branch **${m.branch} (${m.branchAnimal})**. Theme: ${m.theme}.`,
        '', `## ${z.name} in ${m.en} 2026`, '',
        isSelf ? 'This is your own month (本命月 *Ben Ming Yue*). Traditional advice: avoid major life changes, focus on self-reflection and consolidation, take protective action with health and finances.' :
        isClash ? `${z.name} clashes with ${m.branchAnimal} this month — at 180° on the zodiac wheel. Expect direct friction, sudden changes, or events that demand re-orientation. Conservative approach to major decisions; double-check assumptions.` :
        isTrine ? `${z.name} forms a trine with ${m.branchAnimal} this month — natural harmony. Good month for ${z.name}-aligned projects, social activities, and constructive expansion.` :
        `${z.name} and ${m.branchAnimal} have a moderate-influence relationship this month. The month\'s broader Wu Xing dynamics matter more than the zodiac pairing alone.`,
        '', `## Domain Themes for ${z.name}`,
        '',
        `**Career**: ${m.monthEl === z.element ? 'Same-element month amplifies your natural career style. Stick to your strengths.' : ELEMENTS_GEN[m.monthEl] === z.element ? 'The month\'s element generates yours — supportive for receiving help, learning, and consolidation.' : ELEMENTS_KE[m.monthEl] === z.element ? 'The month\'s element controls yours — pressure mode. Refine work; don\'t expand recklessly.' : ELEMENTS_GEN[z.element] === m.monthEl ? 'You generate the month\'s element — productive but draining. Don\'t over-give.' : 'You control the month\'s element — direct, shape, lead.'}`,
        '', `**Relationships**: ${isClash ? 'Tensions in close relationships may flare. Communication and patience matter.' : isTrine ? 'Smooth social flow. Good month for connection.' : isSelf ? 'Self-examination years often surface relationship patterns.' : 'Standard month for relational dynamics.'}`,
        '', `**Health**: ${z.element === 'Wood' ? 'Liver-channel attention; stress regulation' : z.element === 'Fire' ? 'Heart-channel; sleep and emotional balance' : z.element === 'Earth' ? 'Spleen-stomach; digestion and worry' : z.element === 'Metal' ? 'Lung-large intestine; breath, immunity, letting go' : 'Kidney-bladder; rest, deep restoration'}.`,
        '', `## Recommended Practice`, '',
        `In ${m.monthEl} months, support the ${m.monthEl} organ system: ${m.monthEl === 'Wood' ? 'liver-channel work — gentle stretching, sour foods, smooth-flow practices' : m.monthEl === 'Fire' ? 'heart-channel work — heart-opening yoga, joyful movement, social connection' : m.monthEl === 'Earth' ? 'digestion-supporting practices — warm cooked food, walking, grounding' : m.monthEl === 'Metal' ? 'lung-channel work — breathwork, decluttering, letting go rituals' : 'kidney-channel work — rest, warm restorative practices, deep sleep'}.`,
        '', `## In the Year of the Fire Horse 2026`, '',
        `${m.en} sits within Year of the Fire Horse — a year of strong outward, expansive Fire energy. For ${z.name}, the year-month combination shapes specific timing patterns. ${z.element === 'Water' ? 'As a Water-element zodiac, you balance the year\'s Fire — your steadying presence is needed.' : z.element === 'Fire' ? 'As a Fire-element zodiac, this year is energizing but watch for burnout.' : z.element === 'Wood' ? 'As Wood, you feed the year\'s Fire — generous support is your stance, but conserve.' : z.element === 'Metal' ? 'As Metal, you may feel friction with Fire — refine, don\'t resist.' : 'As Earth, you gain from the year\'s Fire — receive support and integrate.'}`,
        '', `## Important`, '',
        `This is general year-month forecast for the ${z.name} year sign. Your **personal Day Master** and **full Energy Chart** matter more for precise predictions. See [/now](${SITE}/now) for personalized monthly readings.`,
        brandFooter(SITE + '/learn/annual-forecast-2026')
      ].join('\n'))
    }
  }
}

// =========================================================================
// 12 HOUR PILLAR (SHICHEN) DEEP DIVES
// =========================================================================

const SHICHEN = [
  { n: 1, branch: 'Zi', char: '子', animal: 'Rat', element: 'Yang Water', hours: '11pm – 1am', meridian: 'Gallbladder', themes: 'midnight reset, deep storage, secret birth of yang within yin' },
  { n: 2, branch: 'Chou', char: '丑', animal: 'Ox', element: 'Yin Earth', hours: '1am – 3am', meridian: 'Liver', themes: 'liver detoxification, processing the day\'s residue, deep sleep cycle' },
  { n: 3, branch: 'Yin', char: '寅', animal: 'Tiger', element: 'Yang Wood', hours: '3am – 5am', meridian: 'Lung', themes: 'lung qi peak, the awakening hour, breath-deep practices' },
  { n: 4, branch: 'Mao', char: '卯', animal: 'Rabbit', element: 'Yin Wood', hours: '5am – 7am', meridian: 'Large Intestine', themes: 'elimination peak, sunrise transition, ideal for morning practice' },
  { n: 5, branch: 'Chen', char: '辰', animal: 'Dragon', element: 'Yang Earth', hours: '7am – 9am', meridian: 'Stomach', themes: 'stomach prime time, ideal for breakfast and morning intake' },
  { n: 6, branch: 'Si', char: '巳', animal: 'Snake', element: 'Yin Fire', hours: '9am – 11am', meridian: 'Spleen', themes: 'spleen peak, mental clarity, ideal for focused work' },
  { n: 7, branch: 'Wu', char: '午', animal: 'Horse', element: 'Yang Fire', hours: '11am – 1pm', meridian: 'Heart', themes: 'heart peak, peak yang of the day, ideal for active social engagement' },
  { n: 8, branch: 'Wei', char: '未', animal: 'Goat', element: 'Yin Earth', hours: '1pm – 3pm', meridian: 'Small Intestine', themes: 'small intestine sorting, post-lunch integration, ideal for short rest' },
  { n: 9, branch: 'Shen', char: '申', animal: 'Monkey', element: 'Yang Metal', hours: '3pm – 5pm', meridian: 'Bladder', themes: 'bladder peak, second wind, ideal for outdoor movement' },
  { n: 10, branch: 'You', char: '酉', animal: 'Rooster', element: 'Yin Metal', hours: '5pm – 7pm', meridian: 'Kidney', themes: 'kidney peak, important to slow down, ideal for refined intake' },
  { n: 11, branch: 'Xu', char: '戌', animal: 'Dog', element: 'Yang Earth', hours: '7pm – 9pm', meridian: 'Pericardium', themes: 'pericardium time, social and emotional connection, intimate sharing' },
  { n: 12, branch: 'Hai', char: '亥', animal: 'Pig', element: 'Yin Water', hours: '9pm – 11pm', meridian: 'Triple Burner', themes: 'whole-body integration, transition to sleep, ideal for evening reflection' }
]

function genShichen() {
  for (const s of SHICHEN) {
    write(`02-stems-branches/shichen-${pad2(s.n)}-${lowerSlug(s.branch)}.md`, [
      brandHeader(`${s.branch} ${s.char} Shichen (${s.hours}) — Hour Pillar Deep Dive`),
      `## Quick Answer`, '',
      `The **${s.branch} (${s.char})** *shichen* runs **${s.hours}** and corresponds to the **${s.animal}** zodiac animal. Its element is **${s.element}**. In the Chinese body clock, this is when the **${s.meridian}** meridian is at peak qi.`,
      '', `## The Two-Hour Window`, '',
      `Each *shichen* (时辰) is one of the twelve traditional Chinese two-hour time divisions. ${s.branch} runs from ${s.hours}, governed by the ${s.animal} branch.`,
      '', `## Body-Clock Significance`, '',
      `During ${s.hours}, the **${s.meridian} meridian** is at peak qi. Themes for this window: ${s.themes}.`,
      '', `## As Hour Pillar in BaZi`, '',
      `When someone is born during ${s.hours} (corrected for True Solar Time), ${s.branch} becomes their **Hour Pillar branch**. The Hour Pillar represents:`,
      '', `- **Inner aspirations** and the deepest sense of self`,
      `- **Children** (relationships and influence on next generation)`,
      `- **Late-life themes** and post-50 trajectory`,
      `- **The hidden / unconscious** dimension of the personality`,
      '', `### Personality Influence of ${s.branch} Hour Pillar`,
      '', `People born in the ${s.branch} hour carry the ${s.element} flavor as a hidden undertone. Visible to close intimates; less visible to acquaintances. Often expresses in late-life shift toward ${s.element === 'Yang Wood' ? 'pioneering action' : s.element === 'Yin Wood' ? 'creative refinement' : s.element === 'Yang Fire' ? 'public expression' : s.element === 'Yin Fire' ? 'intimate teaching' : s.element === 'Yang Earth' ? 'building and protecting' : s.element === 'Yin Earth' ? 'nurturing and supporting' : s.element === 'Yang Metal' ? 'directing and reforming' : s.element === 'Yin Metal' ? 'refining and curating' : s.element === 'Yang Water' ? 'exploring and connecting' : 'deepening and reflecting'}.`,
      '', `## Aligning Daily Life with ${s.branch} Hour`,
      '', `The classical Chinese body clock recommends aligning specific activities with their corresponding meridian peak hours. During ${s.hours}, the ${s.meridian} meridian is most receptive to support: ${s.themes.split(',')[0]}.`,
      '', `### Practical applications`,
      '', `${s.n === 1 ? '- Avoid heavy decisions in this window\n- Deep sleep ideally\n- The "rest of yang" — yang energy reborn at midnight; protect this' :
        s.n === 2 ? '- Prime liver-cleansing window — must be in deep sleep\n- Anything keeping you awake here taxes the liver heavily over time\n- Avoid late-night screen exposure' :
        s.n === 3 ? '- Lung peak window — early breath practices land powerfully\n- Ideal for advanced meditators rising for pre-dawn practice\n- Asthma sufferers often wake here; signals lung work needed' :
        s.n === 4 ? '- Bowel movement ideal in this window\n- Sunrise transition; brief outdoor exposure beneficial\n- Avoid heavy food immediately on waking' :
        s.n === 5 ? '- Stomach peak — ideal breakfast window\n- Most people\'s digestion strongest here\n- Avoid skipping breakfast over time' :
        s.n === 6 ? '- Spleen peak — most mentally sharp window\n- Ideal for focused intellectual work\n- Avoid heavy lunch before this peak ends' :
        s.n === 7 ? '- Heart peak — peak social/expressive energy\n- Ideal for important meetings, presentations\n- Brief mid-day rest can be powerful here' :
        s.n === 8 ? '- Small intestine sorting — post-lunch integration\n- Brief 15-20 min nap if natural\n- Avoid heavy decisions, body is digesting' :
        s.n === 9 ? '- Bladder peak — second wind\n- Ideal for outdoor walking, exercise\n- Hydration important' :
        s.n === 10 ? '- Kidney peak — slow down\n- Begin transition from outward to inward\n- Light refined dinner, no heavy meal' :
        s.n === 11 ? '- Pericardium peak — emotional/intimate time\n- Ideal for connection with loved ones\n- Avoid stressful work; honor heart-mind' :
        '- Triple burner integration — wind down\n- Reflection, journaling, gentle stretching\n- Bed by 11pm ideal'}`,
      '', `## Cultural Note`, '',
      `The shichen system was the standard time division in China for over two thousand years before Western 24-hour clocks were adopted. It remains the basis of TCM body clock theory and BaZi hour-pillar computation.`,
      brandFooter(SITE + '/learn/energy-chart')
    ].join('\n'))
  }
}

// =========================================================================
// 50 MORE GLOSSARY TERMS
// =========================================================================

const G4 = [
  { slug: 'wuxing-shengke', cat: 'philosophy', term: 'Sheng-Ke (生克)', def: 'The combined Five Element generating-controlling cycles. The interplay of generation and control produces the dynamic balance of Wu Xing.' },
  { slug: 'four-pillars-time', cat: 'astrology', term: 'Four Pillars Time Hierarchy', def: 'The four pillars (year/month/day/hour) form a hierarchy from larger to smaller time scales: year governs decade-level identity, month seasonal-career flow, day intimate self, hour late-life inner.' },
  { slug: 'zi-wei-dou-shu', cat: 'astrology', term: 'Zi Wei Dou Shu (紫微斗数)', def: 'A classical Chinese astrological system using the Purple Star (Zi Wei) as the central reference point. Distinct from but complementary to BaZi.' },
  { slug: 'qimen-dunjia', cat: 'astrology', term: 'Qi Men Dun Jia (奇门遁甲)', def: 'Classical Chinese divination system used historically for military strategy and timing of major decisions. Highly complex; requires specialized study.' },
  { slug: 'da-liu-ren', cat: 'astrology', term: 'Da Liu Ren (大六壬)', def: 'Another classical Chinese divination system. Together with Qi Men Dun Jia and Tai Yi, these three form the "Three Styles" (三式).' },
  { slug: 'tai-yi', cat: 'astrology', term: 'Tai Yi (太乙)', def: 'Classical Chinese divination tracking large historical cycles. Less commonly practiced today; historically used for state-level divination.' },
  { slug: 'shengxiao', cat: 'astrology', term: 'Sheng Xiao (生肖)', def: 'The twelve-animal zodiac system. Most familiar level of Chinese astrology; used for year-sign compatibility, festival timing, and folk astrology.' },
  { slug: 'tian-yuan', cat: 'astrology', term: 'Tian Yuan (天元)', def: 'The Heavenly Stem of any pillar — the visible upper character. Represents the conscious, expressed dimension.' },
  { slug: 'di-yuan', cat: 'astrology', term: 'Di Yuan (地元)', def: 'The Earthly Branch of any pillar — the visible lower character. Represents the embodied, contextual dimension.' },
  { slug: 'ren-yuan', cat: 'astrology', term: 'Ren Yuan (人元)', def: 'The hidden stems within an Earthly Branch — the "human element." Represents the unconscious, instinctive dimension of the pillar.' },
  { slug: 'lu', cat: 'astrology', term: 'Lu (禄) — Established Salary', def: 'A classical BaZi concept indicating where a Day Master finds its stable resource. Each Day Master has a specific Earthly Branch as its Lu position.' },
  { slug: 'gua', cat: 'iching', term: 'Gua (卦)', def: 'The Chinese term for hexagram or trigram. Both are "gua" — six-line gua are hexagrams, three-line gua are trigrams.' },
  { slug: 'liang-yi', cat: 'philosophy', term: 'Liang Yi (两仪)', def: 'The Two Modes — Yin and Yang as the first differentiation from Taiji. "Taiji gives birth to Liang Yi."' },
  { slug: 'si-xiang', cat: 'philosophy', term: 'Si Xiang (四象)', def: 'The Four Images — Old Yang, Young Yin, Old Yin, Young Yang. The four expressions emerging from Liang Yi (Yin and Yang).' },
  { slug: 'ba-gua-foundations', cat: 'philosophy', term: 'Ba Gua (八卦)', def: 'The Eight Trigrams. From Si Xiang come Ba Gua. From Ba Gua come the 64 hexagrams.' },
  { slug: 'cosmogenesis', cat: 'philosophy', term: 'Chinese Cosmogenesis', def: 'The classical sequence: Wuji → Taiji → Liang Yi (Yin Yang) → Si Xiang (Four Images) → Ba Gua (Eight Trigrams) → Wan Wu (Ten Thousand Things).' },
  { slug: 'wan-wu', cat: 'philosophy', term: 'Wan Wu (万物) — Ten Thousand Things', def: 'The classical Chinese expression for all manifest phenomena. Everything that exists, lives, changes, and dissolves.' },
  { slug: 'tian-di-ren', cat: 'philosophy', term: 'Tian Di Ren (天地人)', def: 'Heaven, Earth, and Humanity — the Three Realms of classical Chinese cosmology. Human beings exist between and integrate Heaven and Earth.' },
  { slug: 'tian-ren-gan-ying', cat: 'philosophy', term: 'Tian Ren Gan Ying (天人感应)', def: '"Heaven and humanity respond to each other" — the classical view that human action and cosmic patterns are mutually responsive.' },
  { slug: 'wei-fa', cat: 'philosophy', term: 'Wei Fa (未发) and Yi Fa (已发)', def: 'Confucian concepts: Wei Fa, the state of feelings before they manifest; Yi Fa, after they manifest. Cultivating both states is the classical path of self-cultivation.' },
  { slug: 'shen-zhi', cat: 'philosophy', term: 'Shen-Zhi (神志)', def: 'Spirit and will — the integrated mental-emotional capacity in TCM and Confucian philosophy.' },
  { slug: 'cultural-fidelity', cat: 'philosophy', term: 'Cultural Fidelity in Eastern Practice', def: 'The Editorial Team\'s standard of preserving classical Chinese context when adapting concepts for English readers — avoiding stripping cultural specificity to produce "universal" content.' },
  { slug: 'syncretism', cat: 'philosophy', term: 'San Jiao He Yi (三教合一)', def: '"Three Teachings as One" — the historical Chinese synthesis of Confucianism, Daoism, and Buddhism into an integrated cultural framework.' },
  { slug: 'zhouyi', cat: 'iching', term: 'Zhouyi (周易)', def: 'The original core text of the I Ching, dating from the Western Zhou dynasty (c. 1100 BCE). The Yijing as we know it includes Zhouyi plus the Ten Wings.' },
  { slug: 'kong-yingda', cat: 'iching', term: 'Kong Yingda (孔颖达)', def: 'Tang dynasty scholar who compiled the Zhouyi Zhengyi (《周易正义》), the authoritative classical commentary on the I Ching.' },
  { slug: 'wang-bi', cat: 'iching', term: 'Wang Bi (王弼)', def: 'Wei dynasty philosopher (226-249 CE) who produced influential commentaries on the I Ching and Daodejing, emphasizing the texts\' philosophical meaning.' },
  { slug: 'shao-yong', cat: 'iching', term: 'Shao Yong (邵雍)', def: 'Song dynasty philosopher (1011-1077) who developed elaborate I Ching numerology and the "Plum Blossom" divination method.' },
  { slug: 'plum-blossom-divination', cat: 'iching', term: 'Plum Blossom Divination (梅花易数)', def: 'A spontaneous I Ching divination method developed by Shao Yong, using observation of immediate environmental cues to generate hexagrams.' },
  { slug: 'liu-yao', cat: 'iching', term: 'Liu Yao Divination (六爻)', def: 'A specialized I Ching divination using six lines combined with calendar analysis. More complex than basic hexagram reading.' },
  { slug: 'classical-medicine-three-treasures', cat: 'tcm', term: 'Three Treasures (三宝) in TCM', def: 'Jing (essence, the substantive material), Qi (energy, the functional capacity), Shen (spirit, the highest expression). The three foundational substances of life in Daoist medicine.' },
  { slug: 'wei-bing', cat: 'tcm', term: 'Wei Bing (温病) — Warm Disease', def: 'Acute febrile illness in classical TCM, codified in the *Wenbing Tiaobian* (《温病条辨》). Includes seasonal influenza-like and infectious presentations.' },
  { slug: 'shi-bing', cat: 'tcm', term: 'Shi Bing (湿病) — Damp Disease', def: 'Pathological patterns dominated by dampness in TCM. Includes edema, heaviness, lethargy, and damp-rooted digestive disorders.' },
  { slug: 'tcm-spirit', cat: 'tcm', term: 'Five Spirits (五神)', def: 'Each Yin organ houses a spirit aspect: Liver (Hun, ethereal soul), Heart (Shen, spirit), Spleen (Yi, intellect), Lung (Po, corporeal soul), Kidney (Zhi, will).' },
  { slug: 'hun', cat: 'tcm', term: 'Hun (魂) — Ethereal Soul', def: 'The Liver-housed spirit. Hun governs imagination, intuition, life vision, and dreaming. Hun disturbance manifests as nightmares, lack of direction, restless dreaming.' },
  { slug: 'po', cat: 'tcm', term: 'Po (魄) — Corporeal Soul', def: 'The Lung-housed spirit. Po governs instinct, body awareness, automatic regulation, and grief processing. Po disturbance manifests as chronic grief, anxiety, body disconnection.' },
  { slug: 'yi', cat: 'tcm', term: 'Yi (意) — Intellect / Intent', def: 'The Spleen-housed spirit. Yi governs thought, focus, study, and worry. Yi disturbance manifests as scattered thinking, obsessive worry, mental fatigue.' },
  { slug: 'zhi', cat: 'tcm', term: 'Zhi (志) — Will', def: 'The Kidney-housed spirit. Zhi governs willpower, drive, ambition, and fear processing. Zhi disturbance manifests as paralysis of will, chronic fear, lack of motivation.' },
  { slug: 'tcm-shen', cat: 'tcm', term: 'Shen (神) — Spirit (Heart)', def: 'The Heart-housed spirit, which integrates the other four. Shen disturbance manifests as anxiety, palpitations, insomnia, scattered awareness.' },
  { slug: 'qi-pulse', cat: 'tcm', term: 'Qi Pulse Quality (气脉)', def: 'In TCM pulse diagnosis, the "qi pulse" describes the texture and force of the pulse — wiry, slippery, choppy, weak, etc. — each indicating specific patterns.' },
  { slug: 'three-treasures-cultivation', cat: 'practices', term: 'Cultivation of the Three Treasures', def: 'Daoist practice of cultivating Jing, Qi, and Shen through diet, breath, meditation, and sexual energy management. The classical longevity path.' },
  { slug: 'jia-yi-jing', cat: 'tcm', term: 'Jia Yi Jing (《甲乙经》) — Acupuncture Classic', def: 'The earliest comprehensive Chinese acupuncture text, compiled by Huangfu Mi in the Jin dynasty (c. 282 CE). Standardized acupoint locations.' },
  { slug: 'mai-jing', cat: 'tcm', term: 'Mai Jing (《脉经》) — Pulse Classic', def: 'The first comprehensive Chinese pulse-diagnosis text, by Wang Shuhe (3rd century CE). Standardized 24 pulse types.' },
  { slug: 'modern-tcm', cat: 'tcm', term: 'Modern Integrative TCM', def: 'Contemporary TCM practice integrating classical theory with modern biomedicine, regulatory standards (WHO ICD-11 Chapter 26), and clinical research.' },
  { slug: 'practice-progression', cat: 'practices', term: 'Practice Progression in Eastern Cultivation', def: 'Traditional sequence: physical alignment → breath cultivation → mental quietude → spiritual realization. Skipping levels typically produces unstable practice.' },
  { slug: 'lineage', cat: 'practices', term: 'Lineage (传承)', def: 'In Chinese practice traditions (Buddhism, Daoism, martial arts, TCM), authentic practice is transmitted from teacher to student in unbroken lineage. Verifiable lineage is a key marker of qualified instruction.' },
  { slug: 'daoist-canon', cat: 'classical', term: 'Daoist Canon (道藏)', def: 'The complete Daoist scriptural collection, comprising 1,476 texts in the Ming dynasty edition. Includes philosophical works, ritual manuals, alchemical texts, and biographies.' },
  { slug: 'buddhist-canon', cat: 'classical', term: 'Chinese Buddhist Canon (大藏经)', def: 'The Chinese Buddhist scriptural collection, comprising thousands of texts. Major editions include the Taisho Tripitaka (Japanese, based on Chinese sources).' },
  { slug: 'four-books', cat: 'philosophy', term: 'Four Books (四书) — Confucian Canon', def: 'The Four Books: *Analects*, *Mencius*, *Great Learning*, *Doctrine of the Mean*. Foundational Confucian texts canonized by Zhu Xi in the Song dynasty.' },
  { slug: 'five-classics', cat: 'philosophy', term: 'Five Classics (五经)', def: 'The Five Classics: *Yijing* (Book of Changes), *Shijing* (Book of Songs), *Shujing* (Book of Documents), *Liji* (Book of Rites), *Chunqiu* (Spring and Autumn Annals). Foundational Confucian texts predating the Four Books.' },
  { slug: 'five-elements-correlations', cat: 'philosophy', term: 'Five Element Correlations Table', def: 'The classical correspondence table mapping each element to season, direction, color, organ, emotion, flavor, sound, climate, and many other domains. Foundational reference for TCM and Chinese cosmology.' }
]

function genGlossary4() {
  for (const term of G4) {
    write(`01-glossary/${term.cat === 'classical' ? 'philosophy' : term.cat}/${term.slug}.md`, [
      brandHeader(term.term),
      `## Definition`, '', term.def, '',
      `## Category`, '', `This term belongs to the **${term.cat}** domain. For related terms, see the [${term.cat} glossary](.).`,
      '', `## Where to Learn More`, '', `Long-form treatment: [${SITE}/learn](${SITE}/learn).`,
      brandFooter(SITE + '/learn')
    ].join('\n'))
  }
}

// =========================================================================
// RUN ALL
// =========================================================================

console.log('Phase 4: Day Master compatibility + monthly horoscopes + shichen + glossary...')
genDayMasterCompat()
console.log(`✓ 100 Day Master Compatibility (${count})`)
genMonthlyHoroscopes()
console.log(`✓ 144 Monthly Horoscopes 2026 (${count})`)
genShichen()
console.log(`✓ 12 Shichen Hour Pillars (${count})`)
genGlossary4()
console.log(`✓ Glossary expansion (${count})`)
console.log(`\n=== Phase 4 added ${count} files ===`)
