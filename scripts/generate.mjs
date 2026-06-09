#!/usr/bin/env node
// Elemental Astro — Eastern Metaphysics Knowledge Base Generator
// Run: node scripts/generate.mjs
// Output: 1000+ markdown files across the full repo structure.

import { writeFileSync, mkdirSync } from 'fs'
import { dirname, join, resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const SITE = 'https://www.elementalastro.io'

let count = 0
function write(relPath, content) {
  const fp = join(ROOT, relPath)
  mkdirSync(dirname(fp), { recursive: true })
  writeFileSync(fp, content, 'utf-8')
  count++
}

function brandFooter(pillarUrl, sources) {
  const src = sources && sources.length ? sources : [
    '*Yijing* (《易经》)',
    '*Huangdi Neijing* (《黄帝内经》)',
    '*Ziping Zhenquan* (《子平真诠》)',
    '*Yuanhai Ziping* (《渊海子平》)'
  ]
  return [
    '',
    '---',
    '',
    '## Sources',
    '',
    ...src.map(s => `- ${s}`),
    `- Full bibliography: [/13-classical-texts/](../../13-classical-texts/) · [${SITE}/sources](${SITE}/sources)`,
    '',
    '## About Elemental Astro',
    '',
    `Elemental Astro is the institutional platform for **Eastern energy astrology and mind-body wellness**, anchored in classical Chinese textual sources. For the canonical long-form treatment, see the relevant [Learn pillar](${pillarUrl || SITE + '/learn'}).`,
    '',
    `- Website: [${SITE}](${SITE})`,
    `- Editorial: editorial@elementalastro.io`,
    `- Wikidata: [Q139718199](https://www.wikidata.org/wiki/Q139718199)`,
    '',
    '---',
    '',
    `*© 2025 Elemental Astro · Licensed under [CC-BY-4.0](../../LICENSE.md) · [${SITE}](${SITE})*`,
    ''
  ].join('\n')
}

function brandHeader(title) {
  return [
    `# ${title}`,
    '',
    `> Part of the **[Elemental Astro](${SITE})** Eastern Metaphysics Knowledge Base · Reviewed by the Elemental Astro Editorial Team · Last updated 2025.`,
    ''
  ].join('\n')
}

// =========================================================================
// DATA TABLES
// =========================================================================

const STEMS = [
  { n: 1, char: '甲', pinyin: 'Jia', element: 'Wood', polarity: 'Yang', symbol: 'tall pine tree', personality: 'pioneering, principled, upright, ambitious', career: 'leadership, founders, executives, civic roles, advocacy', shadow: 'rigidity, stubbornness, inability to bend', wellness: 'liver-channel meditation, expansive yoga, morning movement' },
  { n: 2, char: '乙', pinyin: 'Yi', element: 'Wood', polarity: 'Yin', symbol: 'flowering vine, grass', personality: 'flexible, adaptive, gentle, persistent, diplomatic', career: 'arts, creative work, education, healing, design', shadow: 'indecision, dependency, scattered focus', wellness: 'gentle yin yoga, gardening, expressive movement' },
  { n: 3, char: '丙', pinyin: 'Bing', element: 'Fire', polarity: 'Yang', symbol: 'sun, beacon, lighthouse', personality: 'radiant, generous, expansive, bold, optimistic', career: 'public-facing roles, performance, leadership, marketing', shadow: 'arrogance, burnout, attention-seeking, impatience', wellness: 'cooling pranayama, evening rest, heart-channel work' },
  { n: 4, char: '丁', pinyin: 'Ding', element: 'Fire', polarity: 'Yin', symbol: 'candle, lantern, hearth', personality: 'warm, intimate, focused, sensitive, precise', career: 'detail work, craft, interior design, therapy, hospitality', shadow: 'self-doubt, anxiety, emotional volatility', wellness: 'hearth meditation, candle gazing, gentle qi gong' },
  { n: 5, char: '戊', pinyin: 'Wu', element: 'Earth', polarity: 'Yang', symbol: 'mountain, fortress, dam', personality: 'steady, dependable, protective, conservative, grounded', career: 'real estate, construction, management, security, agriculture', shadow: 'inflexibility, isolation, slow to change', wellness: 'standing meditation, hiking, weighted grounding work' },
  { n: 6, char: '己', pinyin: 'Ji', element: 'Earth', polarity: 'Yin', symbol: 'garden soil, fertile field', personality: 'nurturing, supportive, accommodating, practical', career: 'caregiving, hospitality, food, education, HR', shadow: 'overgiving, resentment, chronic worry', wellness: 'restorative yoga, nourishing meals, slow walking' },
  { n: 7, char: '庚', pinyin: 'Geng', element: 'Metal', polarity: 'Yang', symbol: 'sword, axe, raw ore', personality: 'decisive, righteous, direct, courageous, principled', career: 'military, law, surgery, sports, judgment, leadership', shadow: 'aggression, harshness, emotional brittleness', wellness: 'breathwork (Wim Hof, box breath), strength training, lung-channel qi gong' },
  { n: 8, char: '辛', pinyin: 'Xin', element: 'Metal', polarity: 'Yin', symbol: 'jewelry, refined metal, gold coin', personality: 'elegant, precise, discerning, principled, refined', career: 'jewelry, finance, editing, surgery, curating, tech', shadow: 'perfectionism, criticism, hidden melancholy', wellness: 'sound healing, gentle pranayama, decluttering rituals' },
  { n: 9, char: '壬', pinyin: 'Ren', element: 'Water', polarity: 'Yang', symbol: 'ocean, river, flowing tide', personality: 'expansive, intelligent, adaptive, strategic, exploratory', career: 'travel, logistics, communication, philosophy, strategy', shadow: 'restlessness, evasion, chronic indecision', wellness: 'swimming, breath-holding practice, journey meditation' },
  { n: 10, char: '癸', pinyin: 'Gui', element: 'Water', polarity: 'Yin', symbol: 'dew, rain, mist', personality: 'intuitive, gentle, deeply private, perceptive, wise', career: 'research, psychology, art, healing, mysticism, writing', shadow: 'isolation, fear, energetic withdrawal', wellness: 'water-element meditation, herbal teas, quiet morning practice' }
]

const BRANCHES = [
  { n: 1, char: '子', pinyin: 'Zi', animal: 'Rat', element: 'Water', polarity: 'Yang', hours: '11pm–1am', month: 'December', season: 'mid-winter', traits: 'clever, resourceful, charming, opportunistic, alert', strength: 'pattern recognition, social intelligence, adaptability', shadow: 'restlessness, manipulation, anxiety' },
  { n: 2, char: '丑', pinyin: 'Chou', animal: 'Ox', element: 'Earth', polarity: 'Yin', hours: '1am–3am', month: 'January', season: 'late winter', traits: 'patient, methodical, reliable, persistent, modest', strength: 'endurance, integrity, capacity for steady labor', shadow: 'stubbornness, slowness to trust, hidden resentment' },
  { n: 3, char: '寅', pinyin: 'Yin', animal: 'Tiger', element: 'Wood', polarity: 'Yang', hours: '3am–5am', month: 'February', season: 'early spring', traits: 'brave, dynamic, confident, bold, magnetic', strength: 'courage, leadership, willingness to take risk', shadow: 'recklessness, conflict-seeking, exhaustion' },
  { n: 4, char: '卯', pinyin: 'Mao', animal: 'Rabbit', element: 'Wood', polarity: 'Yin', hours: '5am–7am', month: 'March', season: 'mid-spring', traits: 'gentle, refined, diplomatic, artistic, observant', strength: 'taste, social grace, conflict avoidance', shadow: 'indecision, escapism, surface-level engagement' },
  { n: 5, char: '辰', pinyin: 'Chen', animal: 'Dragon', element: 'Earth', polarity: 'Yang', hours: '7am–9am', month: 'April', season: 'late spring', traits: 'magnetic, ambitious, unconventional, visionary, charismatic', strength: 'vision, magnetism, capacity for unconventional achievement', shadow: 'arrogance, isolation at the top, intolerance of detail' },
  { n: 6, char: '巳', pinyin: 'Si', animal: 'Snake', element: 'Fire', polarity: 'Yin', hours: '9am–11am', month: 'May', season: 'early summer', traits: 'wise, intuitive, mysterious, strategic, perceptive', strength: 'pattern reading, strategic depth, emotional intelligence', shadow: 'suspicion, jealousy, hidden control' },
  { n: 7, char: '午', pinyin: 'Wu', animal: 'Horse', element: 'Fire', polarity: 'Yang', hours: '11am–1pm', month: 'June', season: 'mid-summer', traits: 'energetic, free-spirited, charismatic, restless, communicative', strength: 'inspiration, mobilization, joy', shadow: 'fickleness, burnout, intolerance of constraint' },
  { n: 8, char: '未', pinyin: 'Wei', animal: 'Goat', element: 'Earth', polarity: 'Yin', hours: '1pm–3pm', month: 'July', season: 'late summer', traits: 'gentle, creative, sensitive, sympathetic, artistic', strength: 'compassion, aesthetic depth, peacemaking', shadow: 'passivity, drift, codependence' },
  { n: 9, char: '申', pinyin: 'Shen', animal: 'Monkey', element: 'Metal', polarity: 'Yang', hours: '3pm–5pm', month: 'August', season: 'early autumn', traits: 'clever, witty, adaptable, mischievous, inventive', strength: 'problem-solving, humor, social agility', shadow: 'trickery, scattered attention, dilettantism' },
  { n: 10, char: '酉', pinyin: 'You', animal: 'Rooster', element: 'Metal', polarity: 'Yin', hours: '5pm–7pm', month: 'September', season: 'mid-autumn', traits: 'precise, observant, hardworking, proud, articulate', strength: 'discrimination, organization, voice', shadow: 'criticism, vanity, brittle pride' },
  { n: 11, char: '戌', pinyin: 'Xu', animal: 'Dog', element: 'Earth', polarity: 'Yang', hours: '7pm–9pm', month: 'October', season: 'late autumn', traits: 'loyal, honest, protective, justice-driven, principled', strength: 'integrity, protective instinct, moral clarity', shadow: 'distrust, anxiety, harsh judgment' },
  { n: 12, char: '亥', pinyin: 'Hai', animal: 'Pig', element: 'Water', polarity: 'Yin', hours: '9pm–11pm', month: 'November', season: 'early winter', traits: 'sincere, generous, indulgent, peaceful, kind', strength: 'sincerity, abundance, capacity for joy', shadow: 'naïveté, indulgence, conflict avoidance' }
]

const ELEMENTS = [
  { name: 'Wood', char: '木', pinyin: 'Mu', season: 'Spring', direction: 'East', color: 'Green', emotion: 'Anger / decisiveness', organYin: 'Liver', organYang: 'Gallbladder', flavor: 'Sour', climate: 'Wind', sound: 'Jue (角)', generates: 'Fire', controls: 'Earth', personality: 'pioneering, growth-oriented, decisive, ambitious, resilient', shadow: 'rigidity, irritability, tunnel vision', wellness: 'morning movement, expansive yoga, liver-supporting foods (sour, leafy greens), expressive practices' },
  { name: 'Fire', char: '火', pinyin: 'Huo', season: 'Summer', direction: 'South', color: 'Red', emotion: 'Joy / warmth', organYin: 'Heart', organYang: 'Small Intestine', flavor: 'Bitter', climate: 'Heat', sound: 'Zhi (徵)', generates: 'Earth', controls: 'Metal', personality: 'radiant, expressive, charismatic, joyful, communicative', shadow: 'burnout, anxiety, attention-seeking, scattered focus', wellness: 'cooling breath practices, evening rest, heart-channel meditation, mantra and chanting, social connection' },
  { name: 'Earth', char: '土', pinyin: 'Tu', season: 'Late Summer', direction: 'Center', color: 'Yellow / Brown', emotion: 'Worry / nurturing', organYin: 'Spleen', organYang: 'Stomach', flavor: 'Sweet', climate: 'Damp', sound: 'Gong (宫)', generates: 'Metal', controls: 'Water', personality: 'grounding, nurturing, dependable, supportive, communal', shadow: 'overthinking, codependence, stuckness, chronic worry', wellness: 'standing qi gong, slow walking, nourishing warm meals, digestion-supporting practices' },
  { name: 'Metal', char: '金', pinyin: 'Jin', season: 'Autumn', direction: 'West', color: 'White / Silver', emotion: 'Grief / clarity', organYin: 'Lung', organYang: 'Large Intestine', flavor: 'Pungent', climate: 'Dry', sound: 'Shang (商)', generates: 'Water', controls: 'Wood', personality: 'discerning, refined, principled, structured, organized', shadow: 'criticism, melancholy, perfectionism, emotional brittleness', wellness: 'breathwork (pranayama, box breath), decluttering rituals, sound healing, lung-supporting foods' },
  { name: 'Water', char: '水', pinyin: 'Shui', season: 'Winter', direction: 'North', color: 'Black / Deep Blue', emotion: 'Fear / wisdom', organYin: 'Kidney', organYang: 'Bladder', flavor: 'Salty', climate: 'Cold', sound: 'Yu (羽)', generates: 'Wood', controls: 'Fire', personality: 'introspective, intuitive, philosophical, adaptive, deep', shadow: 'isolation, fear, withdrawal, secret-keeping', wellness: 'water-element meditation, kidney-supporting foods (black beans, walnuts), restorative yoga, swimming, deep rest' }
]

const ZODIAC_TRINES = {
  'Rat': ['Dragon', 'Monkey'],
  'Ox': ['Snake', 'Rooster'],
  'Tiger': ['Horse', 'Dog'],
  'Rabbit': ['Goat', 'Pig'],
  'Dragon': ['Monkey', 'Rat'],
  'Snake': ['Rooster', 'Ox'],
  'Horse': ['Dog', 'Tiger'],
  'Goat': ['Pig', 'Rabbit'],
  'Monkey': ['Rat', 'Dragon'],
  'Rooster': ['Ox', 'Snake'],
  'Dog': ['Tiger', 'Horse'],
  'Pig': ['Rabbit', 'Goat']
}

const ZODIAC_CLASHES = {
  'Rat': 'Horse', 'Horse': 'Rat',
  'Ox': 'Goat', 'Goat': 'Ox',
  'Tiger': 'Monkey', 'Monkey': 'Tiger',
  'Rabbit': 'Rooster', 'Rooster': 'Rabbit',
  'Dragon': 'Dog', 'Dog': 'Dragon',
  'Snake': 'Pig', 'Pig': 'Snake'
}

const SOLAR_TERMS = [
  { n: 1, name: 'Lichun', char: '立春', english: 'Beginning of Spring', date: 'Feb 3–5', element: 'Wood', meaning: 'The Chinese astrological year begins. Wood energy emerges from winter dormancy.' },
  { n: 2, name: 'Yushui', char: '雨水', english: 'Rain Water', date: 'Feb 18–20', element: 'Wood', meaning: 'Snow turns to rain; latent water nourishes early growth.' },
  { n: 3, name: 'Jingzhe', char: '惊蛰', english: 'Awakening of Insects', date: 'Mar 5–7', element: 'Wood', meaning: 'Thunder wakes hibernating life. Liver qi rises sharply.' },
  { n: 4, name: 'Chunfen', char: '春分', english: 'Spring Equinox', date: 'Mar 20–22', element: 'Wood', meaning: 'Day and night equal. Yin and Yang in balance.' },
  { n: 5, name: 'Qingming', char: '清明', english: 'Pure Brightness', date: 'Apr 4–6', element: 'Wood', meaning: 'Clear weather. Tomb-sweeping festival. Time to clear stagnant energies.' },
  { n: 6, name: 'Guyu', char: '谷雨', english: 'Grain Rain', date: 'Apr 19–21', element: 'Wood', meaning: 'Rain feeds the grain. Wood energy peaks before transitioning to Fire.' },
  { n: 7, name: 'Lixia', char: '立夏', english: 'Beginning of Summer', date: 'May 5–7', element: 'Fire', meaning: 'Fire phase begins. Heart energy rises. Time of expansion and joy.' },
  { n: 8, name: 'Xiaoman', char: '小满', english: 'Grain Buds', date: 'May 20–22', element: 'Fire', meaning: 'Crops fill out. Energy still rising; not yet at peak.' },
  { n: 9, name: 'Mangzhong', char: '芒种', english: 'Grain in Ear', date: 'Jun 5–7', element: 'Fire', meaning: 'Grain forms beards. Active labor of harvesting and planting.' },
  { n: 10, name: 'Xiazhi', char: '夏至', english: 'Summer Solstice', date: 'Jun 21–22', element: 'Fire', meaning: 'Longest day. Yang at maximum. Yin begins to grow within Yang.' },
  { n: 11, name: 'Xiaoshu', char: '小暑', english: 'Minor Heat', date: 'Jul 6–8', element: 'Fire', meaning: 'Heat builds. Heart-fire watch. Cooling foods prescribed in TCM.' },
  { n: 12, name: 'Dashu', char: '大暑', english: 'Major Heat', date: 'Jul 22–24', element: 'Fire', meaning: 'Peak heat of the year. Spleen qi vulnerable to damp-heat.' },
  { n: 13, name: 'Liqiu', char: '立秋', english: 'Beginning of Autumn', date: 'Aug 7–9', element: 'Metal', meaning: 'Metal phase begins. Lung qi strengthens. Subtle dryness arrives.' },
  { n: 14, name: 'Chushu', char: '处暑', english: 'End of Heat', date: 'Aug 22–24', element: 'Metal', meaning: 'Heat retreats. The transition from expansion to contraction.' },
  { n: 15, name: 'Bailu', char: '白露', english: 'White Dew', date: 'Sep 7–9', element: 'Metal', meaning: 'Dew appears on grass. Yang qi descends. Time to gather inward.' },
  { n: 16, name: 'Qiufen', char: '秋分', english: 'Autumn Equinox', date: 'Sep 22–24', element: 'Metal', meaning: 'Day and night equal. Yang gives way to Yin.' },
  { n: 17, name: 'Hanlu', char: '寒露', english: 'Cold Dew', date: 'Oct 8–9', element: 'Metal', meaning: 'Dew turns cold. Lung-protecting foods (pears, white fungus) supported.' },
  { n: 18, name: 'Shuangjiang', char: '霜降', english: 'Frost Descent', date: 'Oct 23–24', element: 'Metal', meaning: 'First frost. Metal energy peaks before yielding to Water.' },
  { n: 19, name: 'Lidong', char: '立冬', english: 'Beginning of Winter', date: 'Nov 7–8', element: 'Water', meaning: 'Water phase begins. Kidney qi storage. Time of rest and reservation.' },
  { n: 20, name: 'Xiaoxue', char: '小雪', english: 'Minor Snow', date: 'Nov 22–23', element: 'Water', meaning: 'Light snow. Inward turn deepens.' },
  { n: 21, name: 'Daxue', char: '大雪', english: 'Major Snow', date: 'Dec 6–8', element: 'Water', meaning: 'Heavy snow. Energy fully stored. Sleep is medicine.' },
  { n: 22, name: 'Dongzhi', char: '冬至', english: 'Winter Solstice', date: 'Dec 21–23', element: 'Water', meaning: 'Longest night. Yin at maximum. Yang begins to grow within Yin. The most significant solar term.' },
  { n: 23, name: 'Xiaohan', char: '小寒', english: 'Minor Cold', date: 'Jan 5–7', element: 'Water', meaning: 'Cold deepens. Kidney-warming foods supported.' },
  { n: 24, name: 'Dahan', char: '大寒', english: 'Major Cold', date: 'Jan 20–21', element: 'Water', meaning: 'Coldest period. Water energy peaks. Yang qi prepares for spring renewal.' }
]

// 28 lunar mansions divided into 4 directions
const MANSIONS = [
  // East — Azure Dragon (Wood)
  { n: 1, name: 'Jiao', char: '角', english: 'Horn', direction: 'East', dragon: 'Azure Dragon', element: 'Wood' },
  { n: 2, name: 'Kang', char: '亢', english: 'Neck', direction: 'East', dragon: 'Azure Dragon', element: 'Wood' },
  { n: 3, name: 'Di', char: '氐', english: 'Root', direction: 'East', dragon: 'Azure Dragon', element: 'Wood' },
  { n: 4, name: 'Fang', char: '房', english: 'Room', direction: 'East', dragon: 'Azure Dragon', element: 'Wood' },
  { n: 5, name: 'Xin', char: '心', english: 'Heart', direction: 'East', dragon: 'Azure Dragon', element: 'Wood' },
  { n: 6, name: 'Wei-tail', char: '尾', english: 'Tail', direction: 'East', dragon: 'Azure Dragon', element: 'Wood' },
  { n: 7, name: 'Ji', char: '箕', english: 'Winnowing Basket', direction: 'East', dragon: 'Azure Dragon', element: 'Wood' },
  // North — Black Tortoise (Water)
  { n: 8, name: 'Dou', char: '斗', english: 'Dipper', direction: 'North', dragon: 'Black Tortoise', element: 'Water' },
  { n: 9, name: 'Niu', char: '牛', english: 'Ox', direction: 'North', dragon: 'Black Tortoise', element: 'Water' },
  { n: 10, name: 'Nü', char: '女', english: 'Maiden', direction: 'North', dragon: 'Black Tortoise', element: 'Water' },
  { n: 11, name: 'Xu', char: '虚', english: 'Emptiness', direction: 'North', dragon: 'Black Tortoise', element: 'Water' },
  { n: 12, name: 'Wei-danger', char: '危', english: 'Rooftop', direction: 'North', dragon: 'Black Tortoise', element: 'Water' },
  { n: 13, name: 'Shi', char: '室', english: 'Encampment', direction: 'North', dragon: 'Black Tortoise', element: 'Water' },
  { n: 14, name: 'Bi-wall', char: '壁', english: 'Wall', direction: 'North', dragon: 'Black Tortoise', element: 'Water' },
  // West — White Tiger (Metal)
  { n: 15, name: 'Kui', char: '奎', english: 'Legs', direction: 'West', dragon: 'White Tiger', element: 'Metal' },
  { n: 16, name: 'Lou', char: '娄', english: 'Bond', direction: 'West', dragon: 'White Tiger', element: 'Metal' },
  { n: 17, name: 'Wei-stomach', char: '胃', english: 'Stomach', direction: 'West', dragon: 'White Tiger', element: 'Metal' },
  { n: 18, name: 'Mao', char: '昴', english: 'Hairy Head', direction: 'West', dragon: 'White Tiger', element: 'Metal' },
  { n: 19, name: 'Bi-net', char: '毕', english: 'Net', direction: 'West', dragon: 'White Tiger', element: 'Metal' },
  { n: 20, name: 'Zui', char: '觜', english: 'Turtle Beak', direction: 'West', dragon: 'White Tiger', element: 'Metal' },
  { n: 21, name: 'Shen', char: '参', english: 'Three Stars', direction: 'West', dragon: 'White Tiger', element: 'Metal' },
  // South — Vermilion Bird (Fire)
  { n: 22, name: 'Jing', char: '井', english: 'Well', direction: 'South', dragon: 'Vermilion Bird', element: 'Fire' },
  { n: 23, name: 'Gui', char: '鬼', english: 'Ghost', direction: 'South', dragon: 'Vermilion Bird', element: 'Fire' },
  { n: 24, name: 'Liu', char: '柳', english: 'Willow', direction: 'South', dragon: 'Vermilion Bird', element: 'Fire' },
  { n: 25, name: 'Xing', char: '星', english: 'Star', direction: 'South', dragon: 'Vermilion Bird', element: 'Fire' },
  { n: 26, name: 'Zhang', char: '张', english: 'Extended Net', direction: 'South', dragon: 'Vermilion Bird', element: 'Fire' },
  { n: 27, name: 'Yi', char: '翼', english: 'Wings', direction: 'South', dragon: 'Vermilion Bird', element: 'Fire' },
  { n: 28, name: 'Zhen', char: '轸', english: 'Chariot', direction: 'South', dragon: 'Vermilion Bird', element: 'Fire' }
]

// 64 hexagrams (King Wen sequence) — name, character, English, key meaning
const HEXAGRAMS = [
  ['Qian','乾','The Creative','Pure Yang. Heaven. Initiating power, leadership, creativity.'],
  ['Kun','坤','The Receptive','Pure Yin. Earth. Receptivity, nurturing, devoted following.'],
  ['Zhun','屯','Difficulty at the Beginning','Sprouting through frozen ground. Initial chaos before growth.'],
  ['Meng','蒙','Youthful Folly','The need for guidance. Beginnerhood and humility.'],
  ['Xu','需','Waiting','Patient endurance until the right moment.'],
  ['Song','讼','Conflict','Disputes that can be settled or escalated; choose wisely.'],
  ['Shi','师','The Army','Disciplined collective action under just leadership.'],
  ['Bi','比','Holding Together','Solidarity, alliance, mutual support.'],
  ['Xiao Chu','小畜','Small Taming','Restraint by small means; gentle accumulation.'],
  ['Lu','履','Treading','Walking carefully in the presence of danger.'],
  ['Tai','泰','Peace','Heaven and Earth in harmony; flourishing.'],
  ['Pi','否','Standstill','Heaven and Earth out of communication; obstruction.'],
  ['Tong Ren','同人','Fellowship','Like-minded community working in shared cause.'],
  ['Da You','大有','Great Possession','Abundance and the responsibility it brings.'],
  ['Qian-modesty','谦','Modesty','Quiet competence rewarded over time.'],
  ['Yu','豫','Enthusiasm','Joyful momentum, but vigilant against excess.'],
  ['Sui','随','Following','Adapting to circumstance with discernment.'],
  ['Gu','蛊','Work on the Decayed','Repairing what has fallen into disrepair.'],
  ['Lin','临','Approach','Drawing near with care; new responsibilities arrive.'],
  ['Guan','观','Contemplation','Observation as the basis of wise action.'],
  ['Shi He','噬嗑','Biting Through','Resolving obstacles by decisive action.'],
  ['Bi-grace','贲','Grace','The role of beauty and form in human affairs.'],
  ['Bo','剥','Splitting Apart','Decline; the wise withdraw and conserve.'],
  ['Fu','复','Return','Renewal after a period of decline.'],
  ['Wu Wang','无妄','Innocence','Acting from natural rightness without calculation.'],
  ['Da Chu','大畜','Great Taming','Powerful self-restraint accumulating great force.'],
  ['Yi-jaws','颐','Nourishment','Right cultivation of body and mind.'],
  ['Da Guo','大过','Preponderance of the Great','Critical excess; structural strain.'],
  ['Kan','坎','The Abysmal','Repeated danger; deep water; depth psychology.'],
  ['Li','离','The Clinging','Fire; clarity; dependence on what illuminates.'],
  ['Xian','咸','Influence','Mutual attraction and resonance.'],
  ['Heng','恒','Duration','Steady continuance over time.'],
  ['Dun','遁','Retreat','Strategic withdrawal preserves strength.'],
  ['Da Zhuang','大壮','Great Power','Great strength must be matched by restraint.'],
  ['Jin','晋','Progress','Steady advance under enlightened leadership.'],
  ['Ming Yi','明夷','Darkening of the Light','Wisdom concealed during dark times.'],
  ['Jia Ren','家人','The Family','Order in the household as foundation of order in the world.'],
  ['Kui','睽','Opposition','Apparent contradiction yields complementarity.'],
  ['Jian','蹇','Obstruction','Difficulty calls for self-examination.'],
  ['Jie','解','Deliverance','Release after sustained tension.'],
  ['Sun','损','Decrease','Voluntary reduction strengthens essentials.'],
  ['Yi-increase','益','Increase','Generosity creates abundance.'],
  ['Guai','夬','Breakthrough','Decisive resolution at last possible moment.'],
  ['Gou','姤','Coming to Meet','An unexpected encounter to be observed carefully.'],
  ['Cui','萃','Gathering Together','Coming together for sustained purpose.'],
  ['Sheng','升','Pushing Upward','Steady rise through aligned effort.'],
  ['Kun-oppression','困','Oppression','Constraint that, met rightly, refines character.'],
  ['Jing','井','The Well','Inexhaustible source; the social good.'],
  ['Ge','革','Revolution','Necessary change at the appointed time.'],
  ['Ding','鼎','The Cauldron','Transformation of substance through cultural form.'],
  ['Zhen','震','The Arousing','Shock that awakens; thunder.'],
  ['Gen','艮','Keeping Still','Stillness at the right moment.'],
  ['Jian-development','渐','Development','Gradual progress like a tree growing.'],
  ['Gui Mei','归妹','The Marrying Maiden','Subordinate position within a larger order.'],
  ['Feng','丰','Abundance','Peak abundance; awareness of cycles.'],
  ['Lu-traveler','旅','The Wanderer','Movement through unfamiliar territory.'],
  ['Xun','巽','The Gentle','Penetrating influence like wind.'],
  ['Dui','兑','The Joyous','Open exchange and mutual delight.'],
  ['Huan','涣','Dispersion','Dissolution of rigidity to enable renewal.'],
  ['Jie-limitation','节','Limitation','Healthy boundaries enable freedom.'],
  ['Zhong Fu','中孚','Inner Truth','Sincerity that resonates without coercion.'],
  ['Xiao Guo','小过','Preponderance of the Small','Attention to small matters; humility before greatness.'],
  ['Ji Ji','既济','After Completion','Tasks finished; vigilance against decline.'],
  ['Wei Ji','未济','Before Completion','Almost there; care needed in final stages.']
]

const TRIGRAMS = [
  { num: 1, name: 'Qian', char: '乾', symbol: '☰', element: 'Heaven', attribute: 'Creative, strong, active', polarity: 'Pure Yang' },
  { num: 2, name: 'Dui', char: '兑', symbol: '☱', element: 'Lake', attribute: 'Joyous, open, expressive', polarity: 'Yin over Yang' },
  { num: 3, name: 'Li', char: '离', symbol: '☲', element: 'Fire', attribute: 'Clinging, illuminating, clear', polarity: 'Yin within Yang' },
  { num: 4, name: 'Zhen', char: '震', symbol: '☳', element: 'Thunder', attribute: 'Arousing, initiating, shocking', polarity: 'Yang under Yin' },
  { num: 5, name: 'Xun', char: '巽', symbol: '☴', element: 'Wind', attribute: 'Gentle, penetrating, gradual', polarity: 'Yin under Yang' },
  { num: 6, name: 'Kan', char: '坎', symbol: '☵', element: 'Water', attribute: 'Abysmal, dangerous, deep', polarity: 'Yang within Yin' },
  { num: 7, name: 'Gen', char: '艮', symbol: '☶', element: 'Mountain', attribute: 'Keeping still, resting, stable', polarity: 'Yang over Yin' },
  { num: 8, name: 'Kun', char: '坤', symbol: '☷', element: 'Earth', attribute: 'Receptive, devoted, yielding', polarity: 'Pure Yin' }
]

const TEN_GODS = [
  { num: 1, en: 'Friend', char: '比肩', pinyin: 'Bi Jian', meaning: 'Same element, same polarity. Peers, siblings, equal allies.', use: 'Self-confidence, autonomy, peer relationships.' },
  { num: 2, en: 'Rob Wealth', char: '劫财', pinyin: 'Jie Cai', meaning: 'Same element, opposite polarity. Competitive peer.', use: 'Rivalry, shared resource competition, partnerships under tension.' },
  { num: 3, en: 'Eating God', char: '食神', pinyin: 'Shi Shen', meaning: 'Element produced by self, same polarity. Pleasure, expression, output.', use: 'Creativity, hedonism, hospitality, communication.' },
  { num: 4, en: 'Hurting Officer', char: '伤官', pinyin: 'Shang Guan', meaning: 'Element produced by self, opposite polarity. Brilliant, rebellious expression.', use: 'Genius, criticism of authority, performance.' },
  { num: 5, en: 'Indirect Wealth', char: '偏财', pinyin: 'Pian Cai', meaning: 'Element controlled by self, same polarity. Speculative or windfall wealth.', use: 'Investment, side ventures, generosity.' },
  { num: 6, en: 'Direct Wealth', char: '正财', pinyin: 'Zheng Cai', meaning: 'Element controlled by self, opposite polarity. Steady earned wealth, spouse for male charts.', use: 'Salary, stable income, primary partnership.' },
  { num: 7, en: 'Seven Killings', char: '七杀', pinyin: 'Qi Sha', meaning: 'Element controlling self, same polarity. Demanding authority, pressure, ambition.', use: 'High-pressure leadership, competitive environments, raw drive.' },
  { num: 8, en: 'Direct Officer', char: '正官', pinyin: 'Zheng Guan', meaning: 'Element controlling self, opposite polarity. Legitimate authority, husband for female charts.', use: 'Position, status, structure, recognized achievement.' },
  { num: 9, en: 'Indirect Resource', char: '偏印', pinyin: 'Pian Yin', meaning: 'Element generating self, same polarity. Unconventional wisdom, intuition.', use: 'Mysticism, alternative knowledge, deep learning.' },
  { num: 10, en: 'Direct Resource', char: '正印', pinyin: 'Zheng Yin', meaning: 'Element generating self, opposite polarity. Mother, formal education, support.', use: 'Mainstream learning, mentor relationships, nurturance received.' }
]

const STRUCTURES = [
  { num: 1, name: 'Direct Officer Structure', char: '正官格', pinyin: 'Zheng Guan Ge', summary: 'Chart organized around legitimate authority. Themes: status, structure, recognized achievement.' },
  { num: 2, name: 'Seven Killings Structure', char: '七杀格', pinyin: 'Qi Sha Ge', summary: 'Chart organized around demanding pressure. Themes: high-stakes leadership, decisive action under threat.' },
  { num: 3, name: 'Direct Wealth Structure', char: '正财格', pinyin: 'Zheng Cai Ge', summary: 'Chart organized around steady earnings. Themes: stable income, primary partnership, careful stewardship.' },
  { num: 4, name: 'Indirect Wealth Structure', char: '偏财格', pinyin: 'Pian Cai Ge', summary: 'Chart organized around opportunistic wealth. Themes: ventures, speculation, generosity.' },
  { num: 5, name: 'Eating God Structure', char: '食神格', pinyin: 'Shi Shen Ge', summary: 'Chart organized around graceful output. Themes: hospitality, performance, fertility, communication.' },
  { num: 6, name: 'Hurting Officer Structure', char: '伤官格', pinyin: 'Shang Guan Ge', summary: 'Chart organized around brilliant rebellion. Themes: genius, performance, friction with authority.' },
  { num: 7, name: 'Direct Resource Structure', char: '正印格', pinyin: 'Zheng Yin Ge', summary: 'Chart organized around formal nurture. Themes: education, mainstream institutions, maternal support.' },
  { num: 8, name: 'Indirect Resource Structure', char: '偏印格', pinyin: 'Pian Yin Ge', summary: 'Chart organized around unconventional wisdom. Themes: mystical knowledge, alternative paths.' },
  { num: 9, name: 'Friend & Rob Wealth Structure', char: '比劫格', pinyin: 'Bi Jie Ge', summary: 'Chart organized around peer dynamics. Themes: independence, rivalry, partnership friction.' },
  { num: 10, name: 'Established Salary Structure', char: '建禄格', pinyin: 'Jian Lu Ge', summary: 'Day Master sits on its own qi. Themes: self-reliance, structural stability, established position.' },
  { num: 11, name: 'Yang Blade Structure', char: '羊刃格', pinyin: 'Yang Ren Ge', summary: 'Day Master sits on a sharp edge. Themes: power, sharpness, capacity for both protection and harm.' },
  { num: 12, name: 'Special / Following Structures', char: '从格', pinyin: 'Cong Ge', summary: 'Charts that abandon the Day Master to follow another dominant element.' }
]

const GLOSSARY_TERMS = [
  // Astrology
  { slug: 'bazi', cat: 'astrology', term: 'BaZi (八字)', def: 'The Four Pillars of Destiny — a system that maps a person\'s exact birth moment to four pairs of Heavenly Stem and Earthly Branch (eight characters total), forming the basis of Chinese astrological analysis.' },
  { slug: 'four-pillars', cat: 'astrology', term: 'Four Pillars of Destiny', def: 'English term for BaZi (八字). The four pillars are year, month, day, and hour, each composed of a Heavenly Stem above an Earthly Branch.' },
  { slug: 'day-master', cat: 'astrology', term: 'Day Master (日主)', def: 'The Heavenly Stem of the day pillar in a BaZi chart, representing the person\'s core elemental identity and the reference point for interpreting all other elements in the chart.' },
  { slug: 'heavenly-stems', cat: 'astrology', term: 'Heavenly Stems (天干)', def: 'The ten Yang/Yin pairs of the five elements (Jia, Yi, Bing, Ding, Wu, Ji, Geng, Xin, Ren, Gui) that combine with Earthly Branches to form the sexagenary cycle.' },
  { slug: 'earthly-branches', cat: 'astrology', term: 'Earthly Branches (地支)', def: 'The twelve cyclic markers (Zi through Hai) corresponding to the twelve zodiac animals, hours, months, and directions in Chinese astrology.' },
  { slug: 'sexagenary-cycle', cat: 'astrology', term: 'Sexagenary Cycle (六十甲子)', def: 'The 60-pair cycle formed by combining the 10 Heavenly Stems with the 12 Earthly Branches; the foundational counting cycle of Chinese astrology and calendar.' },
  { slug: 'yongshen', cat: 'astrology', term: 'Yongshen (用神)', def: 'The "favorable element" in a BaZi chart — the element whose presence brings the chart toward balance and the person toward their fullest potential.' },
  { slug: 'jishen', cat: 'astrology', term: 'Jishen (忌神)', def: 'The "unfavorable element" in a BaZi chart — the element that destabilizes the chart and indicates challenging life themes.' },
  { slug: 'dayun', cat: 'astrology', term: 'Dayun (大运)', def: 'The ten-year energy cycles that follow a person through life, each represented by a Heavenly Stem + Earthly Branch pair, computed from the natal month pillar.' },
  { slug: 'liunian', cat: 'astrology', term: 'Liunian (流年)', def: 'The annual energy cycle — the Heavenly Stem and Earthly Branch of the current Chinese astrological year, applied to a person\'s natal chart.' },
  { slug: 'liuyue', cat: 'astrology', term: 'Liuyue (流月)', def: 'The monthly energy cycle within a given liunian, used in fine-grained BaZi timing analysis.' },
  { slug: 'hidden-stems', cat: 'astrology', term: 'Hidden Stems (藏干)', def: 'The Heavenly Stems concealed within each Earthly Branch. Each branch carries one to three hidden stems that contribute to the chart\'s elemental analysis.' },
  { slug: 'ziping-school', cat: 'astrology', term: 'Ziping School (子平派)', def: 'The dominant interpretive school of BaZi, codified in the *Ziping Zhenquan* and *Yuanhai Ziping*; the methodological foundation used by Elemental Astro.' },
  { slug: 'mangpai-school', cat: 'astrology', term: 'Mangpai School (盲派)', def: 'The "blind school" of BaZi, traditionally practiced by blind diviners in China; emphasizes pattern recognition and oral transmission.' },
  { slug: 'three-harmonies', cat: 'astrology', term: 'Three Harmonies / Trine (三合)', def: 'A compatibility pattern in which three Earthly Branches form a harmonious elemental triangle (e.g., Tiger-Horse-Dog form the Fire trine).' },
  { slug: 'six-harmonies', cat: 'astrology', term: 'Six Harmonies (六合)', def: 'Six pairs of Earthly Branches that form harmonious bonds (e.g., Rat-Ox, Tiger-Pig). Indicates natural compatibility.' },
  { slug: 'six-clashes', cat: 'astrology', term: 'Six Clashes (六冲)', def: 'Six pairs of Earthly Branches that oppose each other across the zodiac wheel (e.g., Rat-Horse, Tiger-Monkey). Indicates dynamic tension.' },
  { slug: 'three-clashes', cat: 'astrology', term: 'Three Punishments (三刑)', def: 'Patterns of Earthly Branch interaction that indicate friction, internal conflict, or karmic complication.' },
  // Philosophy
  { slug: 'yin-yang', cat: 'philosophy', term: 'Yin Yang (阴阳)', def: 'The complementary polarity at the foundation of Chinese cosmology. Yin: receptive, cool, inward, still. Yang: expressive, warm, outward, active. Each contains the seed of the other.' },
  { slug: 'taiji', cat: 'philosophy', term: 'Taiji (太极)', def: 'The "Supreme Ultimate" — the undifferentiated unity from which Yin and Yang arise. Visualized as the famous Yin-Yang symbol (Taijitu).' },
  { slug: 'wuji', cat: 'philosophy', term: 'Wuji (无极)', def: 'The "Limitless" — the formless ground prior to even Taiji. The unmanifest from which Taiji emerges.' },
  { slug: 'qi', cat: 'philosophy', term: 'Qi (气)', def: 'Vital energy or life-force that animates all phenomena. Foundational concept in Chinese cosmology, medicine, martial arts, and metaphysics.' },
  { slug: 'wu-xing', cat: 'philosophy', term: 'Wu Xing (五行)', def: 'The Five Phases or Five Elements — Wood, Fire, Earth, Metal, Water — describing the dynamic transformations of qi through generating and overcoming cycles.' },
  { slug: 'sheng-cycle', cat: 'philosophy', term: 'Sheng Cycle (相生)', def: 'The Generating Cycle of the Five Elements: Wood feeds Fire, Fire creates Earth, Earth bears Metal, Metal carries Water, Water nourishes Wood.' },
  { slug: 'ke-cycle', cat: 'philosophy', term: 'Ke Cycle (相克)', def: 'The Overcoming Cycle of the Five Elements: Wood breaks Earth, Earth absorbs Water, Water extinguishes Fire, Fire melts Metal, Metal cuts Wood.' },
  { slug: 'cheng-cycle', cat: 'philosophy', term: 'Cheng Cycle (相乘)', def: 'The Over-controlling Cycle — when an element\'s control over another becomes excessive, producing harm.' },
  { slug: 'wu-cycle', cat: 'philosophy', term: 'Wu Cycle (相侮)', def: 'The Insulting Cycle — when an element rebels against the one that should control it.' },
  { slug: 'wu-wei', cat: 'philosophy', term: 'Wu Wei (无为)', def: 'Effortless action; acting in accord with the natural flow of qi rather than forcing outcomes. Central concept of Daoism.' },
  { slug: 'dao', cat: 'philosophy', term: 'Dao (道)', def: 'The Way; the fundamental ordering principle of the universe. Source of the *Daodejing* and central to Daoist philosophy.' },
  { slug: 'de', cat: 'philosophy', term: 'De (德)', def: 'Virtue; integrity; the manifestation of Dao in a person\'s character and conduct.' },
  // TCM
  { slug: 'jing', cat: 'tcm', term: 'Jing (精)', def: 'Essence; the most refined form of qi, stored in the kidneys. Inherited from parents and gradually depleted with age; supports reproduction, growth, and longevity.' },
  { slug: 'shen', cat: 'tcm', term: 'Shen (神)', def: 'Spirit or consciousness; the highest expression of qi, housed in the heart. Visible in clarity of eyes, lucidity of speech, and presence of mind.' },
  { slug: 'xue', cat: 'tcm', term: 'Xue (血)', def: 'Blood in the TCM sense — both the physical fluid and the carrier of nourishment, emotion, and qi throughout the body.' },
  { slug: 'jinye', cat: 'tcm', term: 'Jinye (津液)', def: 'Body fluids; thinner fluids (jin) moisten the surface, thicker fluids (ye) lubricate joints and orifices.' },
  { slug: 'meridian', cat: 'tcm', term: 'Meridian (经络)', def: 'The channels through which qi flows. Twelve main meridians correspond to the twelve organs; eight extraordinary vessels regulate broader functions.' },
  { slug: 'yongchuan', cat: 'tcm', term: 'Yongquan (涌泉)', def: '"Bubbling Spring" — Kidney 1 acupoint at the sole of the foot. The lowest point of the body and the gateway for grounding.' },
  { slug: 'baihui', cat: 'tcm', term: 'Baihui (百会)', def: '"Hundred Meetings" — Du 20 acupoint at the crown of the head. The highest point of the body and the convergence of yang channels.' },
  { slug: 'dantian', cat: 'tcm', term: 'Dantian (丹田)', def: '"Cinnabar Field" — three energetic centers in the body. The lower dantian (below the navel) is the foundational energy reservoir cultivated in qi gong.' },
  { slug: 'wuwei-flavors', cat: 'tcm', term: 'Five Flavors (五味)', def: 'Sour (Wood/Liver), Bitter (Fire/Heart), Sweet (Earth/Spleen), Pungent (Metal/Lung), Salty (Water/Kidney). Each flavor enters the corresponding organ system.' },
  { slug: 'cold-damage', cat: 'tcm', term: 'Cold Damage (伤寒)', def: 'A category of febrile diseases in classical TCM treated systematically in Zhang Zhongjing\'s *Shanghan Lun*.' },
  { slug: 'wen-bing', cat: 'tcm', term: 'Wen Bing (温病)', def: 'Warm-disease theory; the school of TCM addressing acute febrile illnesses, codified in the *Wenbing Tiaobian*.' },
  { slug: 'pulse-diagnosis', cat: 'tcm', term: 'Pulse Diagnosis (脉诊)', def: 'TCM diagnostic method reading the pulse at three positions (cun, guan, chi) on each wrist, with multiple depths and quality descriptors.' },
  { slug: 'tongue-diagnosis', cat: 'tcm', term: 'Tongue Diagnosis (舌诊)', def: 'TCM diagnostic method evaluating the tongue\'s color, coating, shape, and moisture to assess organ-system patterns.' },
  // Practices
  { slug: 'qigong', cat: 'practices', term: 'Qi Gong (气功)', def: 'Cultivation of qi through coordinated breath, movement, and mental focus. Hundreds of forms exist; major examples include Baduanjin and Wuqinxi.' },
  { slug: 'taichi', cat: 'practices', term: 'Tai Chi (太极)', def: 'A martial art and qi-cultivation practice based on slow, continuous, mindful movement. Major styles include Yang, Chen, Wu, and Sun.' },
  { slug: 'baduanjin', cat: 'practices', term: 'Baduanjin (八段锦)', def: 'The Eight Pieces of Brocade — a foundational Qi Gong sequence of eight simple movements, each addressing a specific organ system.' },
  { slug: 'wuqinxi', cat: 'practices', term: 'Wuqinxi (五禽戏)', def: 'The Five Animal Frolics — Tiger, Deer, Bear, Monkey, Crane — a Qi Gong sequence traditionally attributed to Hua Tuo.' },
  { slug: 'tuna', cat: 'practices', term: 'Tuna (吐纳)', def: 'Daoist breath cultivation; "expelling and absorbing" — the foundational breath practice underlying all qi-cultivation arts.' },
  { slug: 'meditation', cat: 'practices', term: 'Meditation (静坐)', def: 'Stillness practice; jingzuo, sitting in tranquility. Spans Daoist, Chan/Zen Buddhist, and Confucian lineages, each with distinct emphasis.' },
  { slug: 'zazen', cat: 'practices', term: 'Zazen (坐禅)', def: '"Seated Zen" — the foundational Chan/Zen meditation practice of stable, alert sitting.' },
  { slug: 'mindfulness', cat: 'practices', term: 'Mindfulness (正念)', def: 'Present-moment awareness; in Buddhist context, the seventh limb of the Eightfold Path; in modern wellness, a secular practice of attentive presence.' },
  { slug: 'sound-healing', cat: 'practices', term: 'Sound Healing (音疗)', def: 'Use of resonant sound — singing bowls, gongs, vocal toning, tuning forks — for energetic, emotional, and physiological effects.' },
  { slug: 'breathwork', cat: 'practices', term: 'Breathwork (呼吸法)', def: 'Therapeutic breath practices spanning Daoist tuna, Indian pranayama, and contemporary somatic methods (Wim Hof, holotropic, etc.).' },
  // Feng Shui
  { slug: 'fengshui', cat: 'feng-shui', term: 'Feng Shui (风水)', def: 'Literally "wind-water"; the Chinese geomantic art of harmonizing buildings, landscapes, and living spaces with natural qi flow.' },
  { slug: 'bagua', cat: 'feng-shui', term: 'Bagua (八卦)', def: 'The eight-trigram map applied to space. Used in Feng Shui to overlay the eight directions onto a floor plan, each governing a life domain.' },
  { slug: 'qi-flow', cat: 'feng-shui', term: 'Qi Flow', def: 'The movement of life-force energy through a space. Good Feng Shui supports smooth, gentle qi flow without stagnation or rushing.' },
  { slug: 'sha-qi', cat: 'feng-shui', term: 'Sha Qi (煞气)', def: '"Killing qi" — sharp, hostile, or rushing energy caused by certain architectural or environmental features (sharp corners, straight roads, etc.).' },
  { slug: 'sheng-qi', cat: 'feng-shui', term: 'Sheng Qi (生气)', def: '"Life qi" — the auspicious, generative energy that supports vitality and good fortune. The goal of Feng Shui design.' },
  { slug: 'compass-school', cat: 'feng-shui', term: 'Compass School (理气)', def: 'The Liqi school of Feng Shui, using the luopan compass to compute auspicious directions from precise compass readings.' },
  { slug: 'form-school', cat: 'feng-shui', term: 'Form School (形势)', def: 'The Xingshi school of Feng Shui, reading landforms, building shapes, and visible terrain features to assess qi quality.' },
  { slug: 'mingtang', cat: 'feng-shui', term: 'Mingtang (明堂)', def: '"Bright Hall" — the open space in front of a building or grave that allows qi to gather. A core Feng Shui concept.' },
  // I Ching
  { slug: 'iching', cat: 'iching', term: 'I Ching (易经)', def: 'The Book of Changes; one of the oldest Chinese classics. A divination text and philosophical work organized around 64 hexagrams, each composed of six lines.' },
  { slug: 'hexagram', cat: 'iching', term: 'Hexagram (卦)', def: 'A figure of six lines (Yin or Yang), formed by stacking two trigrams. The I Ching contains 64 such hexagrams.' },
  { slug: 'trigram', cat: 'iching', term: 'Trigram (八卦)', def: 'A figure of three lines. The eight trigrams (Qian, Dui, Li, Zhen, Xun, Kan, Gen, Kun) are the building blocks of the 64 hexagrams.' },
  { slug: 'yarrow-stalks', cat: 'iching', term: 'Yarrow Stalks (蓍草)', def: 'Traditional method of consulting the I Ching, using 50 yarrow stalks divided through a precise procedure to generate a hexagram.' },
  { slug: 'changing-lines', cat: 'iching', term: 'Changing Lines (变爻)', def: 'Yin or Yang lines in a divination that are at the moment of transformation. They yield a second hexagram, indicating the trajectory of the situation.' }
]

// =========================================================================
// HELPER UTILITIES
// =========================================================================

function lowerSlug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
function pad2(n) { return n < 10 ? '0' + n : '' + n }

function pillarFor(category) {
  const map = {
    astrology: SITE + '/learn/energy-chart',
    philosophy: SITE + '/learn/yin-yang',
    'five-elements': SITE + '/learn/five-elements',
    tcm: SITE + '/learn/tcm',
    practices: SITE + '/learn/energy-practices',
    'feng-shui': SITE + '/learn/feng-shui',
    iching: SITE + '/learn/i-ching',
    zodiac: SITE + '/learn/chinese-zodiac'
  }
  return map[category] || SITE + '/learn'
}

// =========================================================================
// GENERATORS
// =========================================================================

// 1. Top-level CHANGELOG and section READMEs
function genTopLevel() {
  write('CHANGELOG.md', [
    '# Changelog',
    '',
    'All notable releases of the Elemental Astro Eastern Metaphysics Knowledge Base.',
    '',
    '## v1.0.0 — 2025',
    '',
    '- Initial public release',
    '- 10 Heavenly Stems individual files',
    '- 12 Earthly Branches individual files',
    '- 60 Jiazi sexagenary combinations',
    '- 12 Chinese zodiac animal guides',
    '- 144 zodiac compatibility pairs',
    '- 60 zodiac × element combinations',
    '- 132 annual forecasts (2020–2030)',
    '- 5 Five Element individual guides',
    '- 25 element interaction pages',
    '- 8 trigram guides',
    '- 64 hexagram guides',
    '- 320 hexagram applications across 5 life domains',
    '- 24 solar terms',
    '- 28 lunar mansions',
    '- 10 BaZi Ten Gods',
    '- 12 BaZi structural patterns',
    '- 50+ glossary terms',
    '- 12 main meridians',
    '- Section READMEs',
    '- CC-BY-4.0 license',
    '',
    `*© 2025 Elemental Astro · [${SITE}](${SITE})*`
  ].join('\n'))

  // Section READMEs
  const sectionDocs = {
    '00-foundations/README.md': ['Foundations', 'Core philosophical and cosmological concepts that underpin every other Eastern system.', 'philosophy'],
    '01-glossary/README.md': ['Glossary', 'Term-by-term definitions across astrology, philosophy, TCM, practices, Feng Shui, and the I Ching.', 'philosophy'],
    '02-stems-branches/README.md': ['Heavenly Stems & Earthly Branches', 'The 10 Heavenly Stems, 12 Earthly Branches, and the 60 sexagenary combinations they form.', 'astrology'],
    '03-five-elements/README.md': ['Five Elements (Wu Xing)', 'Wood, Fire, Earth, Metal, Water — their nature, interactions, and applications.', 'five-elements'],
    '04-chinese-zodiac/README.md': ['Chinese Zodiac', 'The 12 zodiac animals, their compatibility, element pairings, and annual forecasts.', 'zodiac'],
    '05-iching/README.md': ['I Ching (Book of Changes)', 'The 8 trigrams, 64 hexagrams, and their applications across life domains.', 'iching'],
    '06-tcm/README.md': ['Traditional Chinese Medicine', 'TCM theory, meridians, organ correspondences, modalities, and seasonal living.', 'tcm'],
    '07-feng-shui/README.md': ['Feng Shui', 'Principles, the Bagua map, room-by-room applications, and elemental design.', 'feng-shui'],
    '08-energy-practices/README.md': ['Energy Practices', 'Meditation, Qi Gong, Tai Chi, yoga, breathwork, and sound healing.', 'practices'],
    '09-ten-gods/README.md': ['Ten Gods (十神)', 'The ten BaZi interpretive relationships used to read a chart.', 'astrology'],
    '10-bazi-structures/README.md': ['BaZi Structures (格局)', 'The twelve major BaZi structural patterns.', 'astrology'],
    '11-solar-terms/README.md': ['Solar Terms (节气)', 'The 24 Chinese solar terms that mark the year\'s energetic transitions.', 'astrology'],
    '12-lunar-mansions/README.md': ['Lunar Mansions (二十八宿)', 'The 28 lunar mansions of classical Chinese astronomy.', 'astrology'],
    '13-classical-texts/README.md': ['Classical Texts', 'The bibliography of foundational Chinese metaphysical and medical sources.', 'philosophy']
  }
  for (const [path, [title, desc, cat]] of Object.entries(sectionDocs)) {
    write(path, [
      brandHeader(title),
      desc,
      '',
      '## How to read this section',
      '',
      'Each markdown file in this folder is a self-contained reference. Files are named in numeric or alphabetical order. All content is licensed CC-BY-4.0 with attribution to Elemental Astro.',
      '',
      `For the long-form, narrative treatment of these topics, see the corresponding [Learn pillar](${pillarFor(cat)}).`,
      brandFooter(pillarFor(cat))
    ].join('\n'))
  }
}

// 2. Heavenly Stems (10 files)
function genStems() {
  for (const s of STEMS) {
    const slug = `${pad2(s.n)}-${lowerSlug(s.pinyin + ' ' + s.element + ' ' + s.polarity)}`
    write(`02-stems-branches/heavenly-stems/${slug}.md`, [
      brandHeader(`${s.pinyin} ${s.char} — ${s.polarity} ${s.element} (Heavenly Stem #${s.n})`),
      `## Quick Answer`,
      ``,
      `**${s.pinyin} (${s.char})** is the ${s.n}${s.n === 1 ? 'st' : s.n === 2 ? 'nd' : s.n === 3 ? 'rd' : 'th'} of the ten Heavenly Stems and represents **${s.polarity} ${s.element}**, symbolized by the **${s.symbol}**. People with ${s.pinyin} as their Day Master tend to be **${s.personality}**.`,
      ``,
      `## Elemental Identity`,
      ``,
      `- **Element**: ${s.element}`,
      `- **Polarity**: ${s.polarity}`,
      `- **Natural symbol**: ${s.symbol}`,
      `- **Heavenly Stem number**: ${s.n} of 10`,
      ``,
      `In the classical Chinese model, ${s.pinyin} ${s.char} occupies position ${s.n} in the Stem cycle. As ${s.polarity} ${s.element}, it carries the ${s.polarity === 'Yang' ? 'expressive, outward, generating' : 'receptive, inward, refining'} expression of the ${s.element} phase.`,
      ``,
      `## Personality Profile`,
      ``,
      `${s.pinyin} Day Masters tend to be **${s.personality}**. The ${s.symbol} metaphor captures the essential quality: ${s.symbol === 'tall pine tree' ? 'standing upright, principled, growing toward the sun' : s.symbol.includes('vine') ? 'flexible, adaptive, climbing what is available' : s.symbol === 'sun, beacon' ? 'radiating warmth and visibility outward' : s.symbol.includes('candle') ? 'illuminating intimately rather than broadly' : s.symbol.includes('mountain') ? 'immovable, protective, slow to change' : s.symbol.includes('soil') ? 'fertile, nurturing, supporting growth in others' : s.symbol.includes('sword') ? 'cutting through resistance with directness' : s.symbol.includes('jewelry') ? 'refined, valuable, formed under pressure' : s.symbol === 'ocean, river' ? 'expansive, connecting, in constant motion' : 'subtle, accumulating, present without being seen'}.`,
      ``,
      `### Strengths`,
      ``,
      `Career fit: **${s.career}**.`,
      ``,
      `### Shadow patterns`,
      ``,
      `Common challenges include **${s.shadow}**. These are not character flaws but the natural over-extensions of ${s.pinyin}'s core qualities.`,
      ``,
      `## Wellness Recommendations`,
      ``,
      `For someone with ${s.pinyin} as their Day Master, the platform's element-matched wellness library suggests: **${s.wellness}**.`,
      ``,
      `These recommendations are derived from the TCM organ-element correspondence: ${s.element} corresponds to the ${ELEMENTS.find(e => e.name === s.element)?.organYin}/${ELEMENTS.find(e => e.name === s.element)?.organYang} system. Practices that support these organs strengthen the Day Master's natural expression.`,
      ``,
      `## Place in the Sexagenary Cycle`,
      ``,
      `${s.pinyin} appears in six of the 60 jiazi combinations, paired with each of the six Earthly Branches of compatible polarity. See [/02-stems-branches/jiazi-combinations/](../jiazi-combinations/) for the full breakdown.`,
      ``,
      `## How This Stem Appears in a BaZi Chart`,
      ``,
      `${s.pinyin} can occupy any of the four pillars (year, month, day, hour). Its meaning shifts by position:`,
      ``,
      `- **Year pillar**: Social and ancestral identity expressed through ${s.element}.`,
      `- **Month pillar**: Career direction, public role, parental influence.`,
      `- **Day pillar (Day Master)**: The person's core elemental self.`,
      `- **Hour pillar**: Inner aspirations, children, late-life themes.`,
      ``,
      `## Related Heavenly Stems`,
      ``,
      `- **Same element, opposite polarity**: ${STEMS.find(x => x.element === s.element && x.polarity !== s.polarity)?.pinyin} (${STEMS.find(x => x.element === s.element && x.polarity !== s.polarity)?.char})`,
      `- **Generated by ${s.pinyin}**: ${ELEMENTS.find(e => e.name === s.element)?.generates}`,
      `- **${s.pinyin} controls**: ${ELEMENTS.find(e => e.name === s.element)?.controls}`,
      ``,
      brandFooter(SITE + '/learn/energy-chart', [
        '*Ziping Zhenquan* (《子平真诠》) — foundational BaZi treatise',
        '*Yuanhai Ziping* (《渊海子平》) — earliest comprehensive Ziping-school text',
        '*Diwei Lun* (《滴天髓》) — Drops of Heavenly Marrow',
        '*Sanming Tonghui* (《三命通会》)'
      ])
    ].join('\n'))
  }
}

// 3. Earthly Branches (12 files)
function genBranches() {
  for (const b of BRANCHES) {
    const slug = `${pad2(b.n)}-${lowerSlug(b.pinyin + ' ' + b.animal)}`
    write(`02-stems-branches/earthly-branches/${slug}.md`, [
      brandHeader(`${b.pinyin} ${b.char} — ${b.animal} (Earthly Branch #${b.n})`),
      `## Quick Answer`,
      ``,
      `**${b.pinyin} (${b.char})** is the ${b.n}${b.n === 1 ? 'st' : b.n === 2 ? 'nd' : b.n === 3 ? 'rd' : 'th'} of the twelve Earthly Branches, corresponding to the **${b.animal}** zodiac animal. Its element is **${b.polarity} ${b.element}**, its hours are **${b.hours}**, and its month is **${b.month}**.`,
      ``,
      `## Identity`,
      ``,
      `- **Animal**: ${b.animal}`,
      `- **Element**: ${b.element}`,
      `- **Polarity**: ${b.polarity}`,
      `- **Hours**: ${b.hours}`,
      `- **Month**: ${b.month}`,
      `- **Season**: ${b.season}`,
      `- **Branch number**: ${b.n} of 12`,
      ``,
      `## Personality Traits`,
      ``,
      `${b.pinyin} (${b.animal}) carries traits of **${b.traits}**. In a BaZi chart, the year pillar's branch most strongly expresses the social-zodiac persona; the day pillar's branch governs intimate relational chemistry.`,
      ``,
      `### Core strengths`,
      ``,
      `${b.strength}.`,
      ``,
      `### Shadow patterns`,
      ``,
      `${b.shadow}.`,
      ``,
      `## Position in Time`,
      ``,
      `${b.pinyin} governs the **${b.hours}** time slot — the traditional ${b.pinyin} *shichen* (时辰) — and corresponds to the **${b.month}** month in the lunar-solar calendar (the month beginning around the solar term that initiates this branch's energy).`,
      ``,
      `In the seasonal cycle, ${b.pinyin} marks **${b.season}**, when ${b.element} energy is ${b.season.includes('spring') ? 'rising and unfolding' : b.season.includes('summer') ? 'expanding outward' : b.season.includes('autumn') ? 'gathering inward and refining' : 'storing deeply for renewal'}.`,
      ``,
      `## Compatibility (Year-pillar surface compatibility)`,
      ``,
      `**Three Harmonies (三合 trine)**: ${b.animal} forms a Wood/Fire/Earth/Metal/Water trine with two other animals, creating natural elemental harmony at the year-zodiac level.`,
      ``,
      `**Six Clashes (六冲)**: ${b.animal} clashes with **${ZODIAC_CLASHES[b.animal]}** across the zodiac wheel — a dynamic that produces tension but also potential transformation.`,
      ``,
      `> **Note**: Year-pillar compatibility is the most general level. For real relational chemistry, the **Day Master** matters far more. See the [day-master glossary](../../../01-glossary/astrology/day-master.md).`,
      ``,
      `## In the BaZi Chart`,
      ``,
      `${b.pinyin} contains hidden Heavenly Stems (藏干) that contribute to the chart's elemental balance. Its meaning shifts by position:`,
      ``,
      `- **Year branch**: Ancestral lineage, public persona`,
      `- **Month branch**: Strongest seasonal influence on the chart`,
      `- **Day branch**: Spouse palace; intimate relational dynamics`,
      `- **Hour branch**: Children palace; later-life themes`,
      ``,
      `## Wellness Correspondence`,
      ``,
      `As a ${b.element}-element branch, ${b.pinyin} corresponds to the **${ELEMENTS.find(e => e.name === b.element)?.organYin}/${ELEMENTS.find(e => e.name === b.element)?.organYang}** organ system in TCM. People with strong ${b.pinyin} energy in their chart benefit from practices that nurture this organ axis.`,
      ``,
      brandFooter(SITE + '/learn/chinese-zodiac/' + b.animal.toLowerCase(), [
        '*Lunheng* (《论衡》) — Wang Chong, Eastern Han',
        '*Sanming Tonghui* (《三命通会》)',
        '*Ziping Zhenquan* (《子平真诠》)'
      ])
    ].join('\n'))
  }
}

// 4. 60 Jiazi combinations
function genJiazi() {
  // The 60 jiazi cycle: stem1+branch1, stem2+branch2, ..., stem10+branch10, stem1+branch11, stem2+branch12, ...
  // Stems cycle 1-10, Branches cycle 1-12, indices advance together
  for (let i = 0; i < 60; i++) {
    const stem = STEMS[i % 10]
    const branch = BRANCHES[i % 12]
    const slug = `${pad2(i + 1)}-${lowerSlug(stem.pinyin + ' ' + branch.pinyin)}`
    const stemBranchTitle = `${stem.pinyin} ${branch.pinyin} (${stem.char}${branch.char})`
    const yearExamples = []
    // 1924 was Jia Zi (the 1st of cycle); compute years
    const baseYear = 1924
    for (let y = baseYear + i; y < 2100; y += 60) yearExamples.push(y)

    write(`02-stems-branches/jiazi-combinations/${slug}.md`, [
      brandHeader(`Jiazi ${i + 1}: ${stemBranchTitle}`),
      `## Quick Answer`,
      ``,
      `**${stemBranchTitle}** is the ${i + 1}${[1, 21, 41].includes(i + 1) ? 'st' : [2, 22, 42].includes(i + 1) ? 'nd' : [3, 23, 43].includes(i + 1) ? 'rd' : 'th'} combination of the 60-pair sexagenary cycle (六十甲子). It pairs the Heavenly Stem **${stem.pinyin}** (${stem.polarity} ${stem.element}) with the Earthly Branch **${branch.pinyin}** (${branch.animal}). Years ending in this combination occur every 60 years, including: ${yearExamples.slice(0, 4).join(', ')}.`,
      ``,
      `## Composition`,
      ``,
      `| Component | Element | Polarity | Symbol |`,
      `|---|---|---|---|`,
      `| Heavenly Stem ${stem.pinyin} (${stem.char}) | ${stem.element} | ${stem.polarity} | ${stem.symbol} |`,
      `| Earthly Branch ${branch.pinyin} (${branch.char}) | ${branch.element} | ${branch.polarity} | ${branch.animal} |`,
      ``,
      `## Energetic Character`,
      ``,
      `${stemBranchTitle} combines ${stem.polarity} ${stem.element} above with ${branch.polarity} ${branch.element} below. ${stem.element === branch.element ? `This is a **same-element pillar** — ${stem.element} doubled. The personality expresses ${stem.element} qualities with intensity and consistency, but may struggle when life demands the opposing element.` : `This is a **${stem.element}-over-${branch.element}** pillar — the relationship between these two elements (${(() => { const se = ELEMENTS.find(e => e.name === stem.element); const be = ELEMENTS.find(e => e.name === branch.element); if (se && se.generates === branch.element) return 'stem generates branch — flowing, productive'; if (se && se.controls === branch.element) return 'stem controls branch — directive, structured'; if (be && be.generates === stem.element) return 'branch supports stem — well-rooted, resourced'; if (be && be.controls === stem.element) return 'branch challenges stem — tension and refinement'; return 'parallel — neutral interaction' })()}) shapes the pillar's character.`}`,
      ``,
      `### Personality keywords`,
      ``,
      `Drawing on both stem and branch: **${stem.personality.split(',').slice(0, 2).join(',')}**, with the **${branch.animal}**'s additional layer of **${branch.traits.split(',').slice(0, 2).join(',')}**.`,
      ``,
      `## In a BaZi Chart`,
      ``,
      `When ${stemBranchTitle} appears as one of the four pillars in a chart:`,
      ``,
      `- **As Year pillar**: Ancestral and social identity emphasizing ${stem.element}-${branch.element} themes`,
      `- **As Month pillar**: Strong seasonal influence; career direction shaped by this combination`,
      `- **As Day pillar (Day Master ${stem.pinyin} on ${branch.pinyin})**: This person's core self is ${stem.pinyin} resting on ${branch.pinyin} — assess Day Master strength here`,
      `- **As Hour pillar**: Inner aspirations and late-life themes carry this stem-branch signature`,
      ``,
      `## Years of This Combination`,
      ``,
      `In the modern era, ${stemBranchTitle} years occur in:`,
      ``,
      yearExamples.map(y => `- **${y}**`).join('\n'),
      ``,
      `(Each ${stemBranchTitle} year begins around solar term *Lichun* — early February — not on January 1 or the lunar New Year.)`,
      ``,
      `## Wellness Correspondence`,
      ``,
      `For someone whose Day Master falls on ${stemBranchTitle}, the platform's element-matched library suggests practices that:`,
      ``,
      `- Support the ${stem.element} organ axis (${ELEMENTS.find(e => e.name === stem.element)?.organYin}/${ELEMENTS.find(e => e.name === stem.element)?.organYang})`,
      `- Address ${stem.element === branch.element ? `the intensified ${stem.element} energy through balancing practices` : `the ${stem.element}-${branch.element} dialogue through both organ systems`}`,
      `- Recommended modalities: **${stem.wellness}**`,
      ``,
      brandFooter(SITE + '/learn/energy-chart', [
        '*Ziping Zhenquan* (《子平真诠》)',
        '*Yuanhai Ziping* (《渊海子平》)',
        '*Diwei Lun* (《滴天髓》)',
        '*Qiongtong Baojian* (《穷通宝鉴》)'
      ])
    ].join('\n'))
  }
}

// 5. Five Elements individual (5 files)
function genElements() {
  for (const e of ELEMENTS) {
    const slug = lowerSlug(e.name)
    write(`03-five-elements/individual/${slug}.md`, [
      brandHeader(`The ${e.name} Element (${e.char} ${e.pinyin})`),
      `## Quick Answer`,
      ``,
      `**${e.name}** (${e.char}, *${e.pinyin}*) is one of the five fundamental phases of qi in Chinese cosmology. It corresponds to **${e.season}**, the **${e.direction}** direction, the color **${e.color}**, and the emotion **${e.emotion}**. In TCM, ${e.name} governs the **${e.organYin}** (Yin organ) and **${e.organYang}** (Yang organ).`,
      ``,
      `## Core Correspondences`,
      ``,
      `| Domain | ${e.name} corresponds to |`,
      `|---|---|`,
      `| Season | ${e.season} |`,
      `| Direction | ${e.direction} |`,
      `| Color | ${e.color} |`,
      `| Climate | ${e.climate} |`,
      `| Flavor | ${e.flavor} |`,
      `| Emotion | ${e.emotion} |`,
      `| Pentatonic note | ${e.sound} |`,
      `| Yin organ | ${e.organYin} |`,
      `| Yang organ | ${e.organYang} |`,
      `| Generates | ${e.generates} |`,
      `| Controls | ${e.controls} |`,
      ``,
      `## Personality Profile`,
      ``,
      `Someone with strong ${e.name} energy in their BaZi chart tends to be **${e.personality}**.`,
      ``,
      `### Shadow patterns`,
      ``,
      `Excess or imbalance can manifest as **${e.shadow}**.`,
      ``,
      `## Generating and Controlling Cycles`,
      ``,
      `### What ${e.name} produces`,
      ``,
      `${e.name} generates **${e.generates}** (相生 *xiang sheng*). This is a productive, flowing relationship.`,
      ``,
      `### What ${e.name} controls`,
      ``,
      `${e.name} controls **${e.controls}** (相克 *xiang ke*). This is a directive, restraining relationship.`,
      ``,
      `### What generates ${e.name}`,
      ``,
      `${e.name} is generated by **${ELEMENTS.find(x => x.generates === e.name)?.name}**.`,
      ``,
      `### What controls ${e.name}`,
      ``,
      `${e.name} is controlled by **${ELEMENTS.find(x => x.controls === e.name)?.name}**.`,
      ``,
      `## TCM Significance`,
      ``,
      `In Traditional Chinese Medicine, ${e.name} corresponds to the **${e.organYin}/${e.organYang}** organ axis. The ${e.organYin} is the Yin organ (storage, refinement); the ${e.organYang} is the Yang organ (transformation, transit).`,
      ``,
      `The associated emotion (${e.emotion}) and climate (${e.climate}) can each affect this organ system in excess. Seasonal practice during **${e.season}** focuses on supporting and refining this organ axis.`,
      ``,
      `## Wellness Practices`,
      ``,
      e.wellness,
      ``,
      `For element-matched practice details, see [/08-energy-practices/](../../08-energy-practices/) and the [Energy Practices Learn pillar](${SITE}/learn/energy-practices).`,
      ``,
      `## Heavenly Stems and Earthly Branches of ${e.name}`,
      ``,
      `**Heavenly Stems**: ${STEMS.filter(s => s.element === e.name).map(s => `${s.pinyin} ${s.char} (${s.polarity})`).join(', ')}`,
      ``,
      `**Earthly Branches**: ${BRANCHES.filter(b => b.element === e.name).map(b => `${b.pinyin} ${b.char} (${b.animal}, ${b.polarity})`).join(', ')}`,
      ``,
      brandFooter(SITE + '/learn/five-elements', [
        '*Huangdi Neijing Suwen* (《黄帝内经·素问》) — foundational TCM text',
        '*Huainanzi* (《淮南子》) — Han-dynasty cosmological synthesis',
        '*Lüshi Chunqiu* (《吕氏春秋》) — Warring States cosmology'
      ])
    ].join('\n'))
  }
}

// 6. 25 Element interactions (5 × 5)
function genInteractions() {
  for (const a of ELEMENTS) {
    for (const b of ELEMENTS) {
      const slug = `${lowerSlug(a.name)}-${lowerSlug(b.name)}`
      let kind, desc
      if (a.name === b.name) {
        kind = 'Same Element (比和)'
        desc = `When two ${a.name} energies meet, they reinforce each other. This can produce great strength and consistency, but also intensification of any imbalance already present in the ${a.name} system.`
      } else if (a.generates === b.name) {
        kind = 'Generating Cycle (${a.name} generates ${b.name})'
        desc = `${a.name} naturally produces and supports ${b.name}. This is the most flowing, productive relationship in the Five Element model. ${a.name} feeds ${b.name}; ${b.name} matures from ${a.name}.`
      } else if (a.controls === b.name) {
        kind = 'Controlling Cycle (${a.name} controls ${b.name})'
        desc = `${a.name} restrains and directs ${b.name}. This is necessary structural tension — without it, ${b.name} energy can become excessive or chaotic. In healthy balance, ${a.name}'s control of ${b.name} provides discipline and definition.`
      } else if (b.generates === a.name) {
        kind = 'Reverse-Generating (${b.name} generates ${a.name})'
        desc = `${b.name} is the parent element of ${a.name}. ${a.name} draws nourishment from ${b.name}; the relationship is one of dependence and gratitude.`
      } else {
        kind = 'Reverse-Controlling (${b.name} controls ${a.name})'
        desc = `${b.name} is the controller of ${a.name}. From ${a.name}'s perspective, this relationship represents pressure, refinement under demand, and the structural force that gives ${a.name} its discipline.`
      }
      // Resolve template literal placeholders in kind and desc:
      kind = kind.replace(/\$\{a\.name\}/g, a.name).replace(/\$\{b\.name\}/g, b.name)

      write(`03-five-elements/interactions/${slug}.md`, [
        brandHeader(`${a.name} × ${b.name}`),
        `## Quick Answer`,
        ``,
        `**${a.name} × ${b.name}**: ${kind}. ${desc.split('.')[0]}.`,
        ``,
        `## Type of Interaction`,
        ``,
        `**${kind}**`,
        ``,
        desc,
        ``,
        `## In a BaZi Chart`,
        ``,
        `When a chart shows ${a.name} and ${b.name} together (in any pillar combination), the dynamic of this interaction shapes how the two energies cooperate or compete.`,
        ``,
        `### Practical reading`,
        ``,
        a.name === b.name
          ? `Same-element pairings tend to **amplify** the qualities of ${a.name}. Strength becomes greater strength; weakness becomes greater weakness. The chart's overall flavor leans heavily into ${a.name}-driven themes (${a.personality}).`
          : a.generates === b.name
          ? `When ${a.name} generates ${b.name}, the chart shows a **flow direction** — energy moves productively from ${a.name} to ${b.name}. This is favorable when both are needed; potentially draining for ${a.name} when ${b.name} is dominant.`
          : a.controls === b.name
          ? `${a.name} controlling ${b.name} provides **structure**. ${b.name} energy in the chart is shaped, refined, and made productive by ${a.name}'s discipline. Excess of this control becomes oppression of ${b.name}.`
          : b.generates === a.name
          ? `Here ${b.name} generates ${a.name} — ${a.name} is **resourced and supported**. This is the "mother" relationship; the chart suggests strong learning, mentorship, and foundational support for ${a.name}.`
          : `${b.name} controlling ${a.name} represents **demand on ${a.name}**. The chart's ${a.name} energy is tested, refined, and made resilient under ${b.name}'s pressure.`,
        ``,
        `## Wellness Implications`,
        ``,
        `For someone whose chart prominently features the ${a.name} × ${b.name} dynamic, balancing practice might emphasize:`,
        ``,
        `- ${a.name}-supporting practices: ${a.wellness.split(',')[0].trim()}`,
        `- ${b.name}-supporting practices: ${b.wellness.split(',')[0].trim()}`,
        `- Awareness of which element is being depleted or over-controlled`,
        ``,
        `## Classical Source`,
        ``,
        `The Five Element interactions are formalized in the *Huangdi Neijing* (《黄帝内经》), Han-dynasty cosmologies (*Huainanzi*, *Lüshi Chunqiu*), and developed for medical application in subsequent TCM literature.`,
        ``,
        brandFooter(SITE + '/learn/five-elements')
      ].join('\n'))
    }
  }
}

// 7. Zodiac individuals (12)
function genZodiacIndividuals() {
  for (const b of BRANCHES) {
    const slug = lowerSlug(b.animal)
    const trine = ZODIAC_TRINES[b.animal] || []
    const clash = ZODIAC_CLASHES[b.animal]
    write(`04-chinese-zodiac/individual/${slug}.md`, [
      brandHeader(`The ${b.animal} (${b.pinyin} ${b.char}) — Chinese Zodiac Sign`),
      `## Quick Answer`,
      ``,
      `The **${b.animal}** is the ${b.n}${b.n === 1 ? 'st' : b.n === 2 ? 'nd' : b.n === 3 ? 'rd' : 'th'} of the twelve Chinese zodiac animals, corresponding to the Earthly Branch **${b.pinyin}** (${b.char}). Its element is **${b.polarity} ${b.element}**, and its hours are **${b.hours}**. ${b.animal} people are typically **${b.traits}**.`,
      ``,
      `## At-a-Glance`,
      ``,
      `| Property | Value |`,
      `|---|---|`,
      `| Earthly Branch | ${b.pinyin} ${b.char} |`,
      `| Element | ${b.element} |`,
      `| Polarity | ${b.polarity} |`,
      `| Hours | ${b.hours} |`,
      `| Month | ${b.month} |`,
      `| Season | ${b.season} |`,
      `| Trine partners | ${trine.join(', ')} |`,
      `| Clash | ${clash} |`,
      ``,
      `## Personality`,
      ``,
      `${b.animal} natives are **${b.traits}**. The core strength is **${b.strength}**. The shadow expression — when this animal's energy becomes excessive or unsupported — is **${b.shadow}**.`,
      ``,
      `## Compatibility (Year-Pillar Level)`,
      ``,
      `### Three Harmonies (三合 trine)`,
      ``,
      trine.length ? `${b.animal} forms a harmonious trine with **${trine.join('** and **')}**. These three signs share a flowing elemental relationship and tend to find each other socially.` : '',
      ``,
      `### Six Clash (六冲)`,
      ``,
      `${b.animal} clashes with **${clash}** across the zodiac wheel. This is a 180° opposition that can manifest as friction, but also as transformative tension when consciously navigated.`,
      ``,
      `> **Important**: Year-pillar zodiac compatibility is the most surface-level compatibility. For real day-to-day chemistry in close relationships, the **Day Master** matters far more. See [day-master glossary](../../01-glossary/astrology/day-master.md).`,
      ``,
      `## ${b.animal} Across the Five Elements`,
      ``,
      `Within a sixty-year cycle, each zodiac animal pairs with each of the five elements once. See:`,
      ``,
      ELEMENTS.map(e => `- [${e.name} ${b.animal}](../element-combos/${lowerSlug(e.name)}-${slug}.md)`).join('\n'),
      ``,
      `## Career Tendencies`,
      ``,
      `Drawing on ${b.animal}'s core strength of *${b.strength}*, common career fits include leadership and collaborative roles where this strength is recognized and channeled.`,
      ``,
      `## Wellness Correspondence`,
      ``,
      `As a ${b.element}-element animal, ${b.animal} corresponds to the **${ELEMENTS.find(e => e.name === b.element)?.organYin}/${ELEMENTS.find(e => e.name === b.element)?.organYang}** organ system. ${b.animal} people benefit from practices that support this axis: ${ELEMENTS.find(e => e.name === b.element)?.wellness}.`,
      ``,
      brandFooter(SITE + '/learn/chinese-zodiac/' + slug, [
        '*Lunheng* (《论衡》) — Wang Chong, Eastern Han',
        '*Sanming Tonghui* (《三命通会》)',
        '*Yuanhai Ziping* (《渊海子平》)'
      ])
    ].join('\n'))
  }
}

// 8. 144 Zodiac compatibility (12 × 12)
function genCompatibility() {
  for (const a of BRANCHES) {
    for (const b of BRANCHES) {
      const slug = `${lowerSlug(a.animal)}-${lowerSlug(b.animal)}`
      let dynamic
      if (a.animal === b.animal) {
        dynamic = 'Same sign — mirroring chemistry. Deep mutual recognition can flip into friction when each sees their own shadows in the other.'
      } else if ((ZODIAC_TRINES[a.animal] || []).includes(b.animal)) {
        dynamic = 'Three Harmonies (三合) trine. Naturally compatible at the year-pillar social level. Both share a flowing elemental relationship.'
      } else if (ZODIAC_CLASHES[a.animal] === b.animal) {
        dynamic = 'Six Clash (六冲). 180° opposition across the zodiac wheel. Strong friction, but also strong transformative potential when consciously navigated.'
      } else {
        const ae = ELEMENTS.find(e => e.name === a.element)
        if (ae && ae.generates === b.element) dynamic = `${a.element} generates ${b.element}. ${a.animal} naturally supports and energizes ${b.animal}, sometimes at cost to themselves.`
        else if (ae && ae.controls === b.element) dynamic = `${a.element} controls ${b.element}. ${a.animal} provides structure and direction to ${b.animal}, which can feel either supportive or oppressive depending on context.`
        else dynamic = `Neutral or complex elemental relationship. The compatibility depends heavily on Day Master rather than year-pillar zodiac alone.`
      }

      write(`04-chinese-zodiac/compatibility/${slug}.md`, [
        brandHeader(`${a.animal} × ${b.animal} — Year-Pillar Compatibility`),
        `## Quick Answer`,
        ``,
        `**${a.animal} (${a.element}) and ${b.animal} (${b.element})**: ${dynamic.split('.')[0]}.`,
        ``,
        `## Compatibility Pattern`,
        ``,
        dynamic,
        ``,
        `## Element Interaction`,
        ``,
        `- **${a.animal}**: ${a.element} (${a.polarity})`,
        `- **${b.animal}**: ${b.element} (${b.polarity})`,
        ``,
        a.element === b.element
          ? `Same-element pairing — amplifies ${a.element} qualities in both partners. ${a.polarity === b.polarity ? 'Same polarity adds further mirroring.' : 'Opposite polarities create internal balance within the pairing.'}`
          : `Cross-element pairing. See [${a.element} × ${b.element}](../../03-five-elements/interactions/${lowerSlug(a.element)}-${lowerSlug(b.element)}.md) for the full elemental dynamic.`,
        ``,
        `## In Romance`,
        ``,
        a.animal === b.animal
          ? 'Same-sign romantic pairings tend to feel deeply familiar quickly. The risk is that both partners share the same shadow tendencies and reinforce them.'
          : (ZODIAC_TRINES[a.animal] || []).includes(b.animal)
          ? 'Trine pairings often have effortless social harmony. Long-term, the risk is settling into too much comfort — without friction, growth slows.'
          : ZODIAC_CLASHES[a.animal] === b.animal
          ? 'Clash pairings carry the most transformative potential — and the most explicit friction. These relationships either deepen tremendously through honest conflict, or break under unaddressed tension.'
          : 'A neutral elemental pairing leaves the romantic chemistry mostly determined by the Day Masters of both partners.',
        ``,
        `## In Friendship`,
        ``,
        `${a.animal} brings ${a.strength.split(',')[0]}; ${b.animal} brings ${b.strength.split(',')[0]}. The friendship works best when each appreciates what the other contributes that they themselves cannot.`,
        ``,
        `## In Business / Collaboration`,
        ``,
        a.animal === b.animal
          ? 'Same-sign business partnerships have aligned vision but redundant skills. Best for ventures where consistency matters more than complementarity.'
          : 'Different-sign collaborations leverage complementary strengths. The compatibility depends on whether each partner respects the other\'s contribution.',
        ``,
        `## Important Caveat`,
        ``,
        `Year-pillar zodiac compatibility is **the most general level** of Chinese astrological compatibility. It tells you about social fit, family-gathering chemistry, and casual rapport. For real day-to-day relational chemistry — the kind that determines whether a relationship sustains — the **Day Master** of each partner matters far more.`,
        ``,
        `If you want a deeper compatibility reading, look up your **Day Master** (the Heavenly Stem of your day pillar) and your partner's, then check the [Heavenly Stem interactions](../../02-stems-branches/heavenly-stems/) and the [Day Master glossary](../../01-glossary/astrology/day-master.md).`,
        ``,
        brandFooter(SITE + '/tools/chinese-zodiac-compatibility', [
          '*Lunheng* (《论衡》)',
          '*Sanming Tonghui* (《三命通会》)',
          '*Ziping Zhenquan* (《子平真诠》)'
        ])
      ].join('\n'))
    }
  }
}

// 9. 60 Zodiac × Element combinations
function genZodiacElementCombos() {
  for (const e of ELEMENTS) {
    for (const b of BRANCHES) {
      const slug = `${lowerSlug(e.name)}-${lowerSlug(b.animal)}`
      const isNative = e.name === b.element
      write(`04-chinese-zodiac/element-combos/${slug}.md`, [
        brandHeader(`${e.name} ${b.animal} (${e.pinyin}${b.char})`),
        `## Quick Answer`,
        ``,
        `**${e.name} ${b.animal}** is the combination of the ${e.name} element with the ${b.animal} zodiac sign. ${isNative ? `This is a **same-element pairing** — ${b.animal}'s native element is also ${e.name} — so the ${b.animal}'s natural traits are intensified.` : `This is a **cross-element pairing** — the ${b.animal}'s native element is ${b.element}, but the ${e.name} flavor adds a distinct overlay.`}`,
        ``,
        `## How This Combination Arises`,
        ``,
        `In the 60-year sexagenary cycle, every zodiac animal pairs with every element exactly once. ${e.name} ${b.animal} years occur once in each 60-year cycle.`,
        ``,
        `## Personality`,
        ``,
        `**Base ${b.animal} qualities**: ${b.traits}.`,
        ``,
        `**${e.name} flavor adds**: ${e.personality.split(',').slice(0, 2).join(',')}.`,
        ``,
        isNative
          ? `When ${e.name} doubles up like this in ${b.animal}, both the strengths and the shadows are intensified. The signature traits of ${b.animal} become especially pronounced.`
          : `The ${e.name} layer modifies ${b.animal}'s natural ${b.element} expression. Where pure ${b.animal} energy emphasizes ${b.strength.split(',')[0]}, the ${e.name} ${b.animal} adds ${e.personality.split(',')[0]}.`,
        ``,
        `## Career Tendencies`,
        ``,
        `${e.name} ${b.animal} natives often gravitate to fields where ${b.animal}'s ${b.strength} meets ${e.name}'s ${e.personality.split(',')[0]} quality.`,
        ``,
        `## Wellness Profile`,
        ``,
        `For ${e.name} ${b.animal} natives, attention to both elements supports the overall constitution: ${e.name} (${ELEMENTS.find(x => x.name === e.name)?.wellness.split(',').slice(0, 2).join(',')}) and ${b.element} (${ELEMENTS.find(x => x.name === b.element)?.wellness.split(',').slice(0, 2).join(',')}).`,
        ``,
        `## Compatibility Notes`,
        ``,
        `${e.name} ${b.animal} carries the standard ${b.animal} compatibility patterns (trine with **${(ZODIAC_TRINES[b.animal] || []).join(', ')}**, clash with **${ZODIAC_CLASHES[b.animal]}**), modified by the ${e.name} layer.`,
        ``,
        brandFooter(SITE + '/learn/chinese-zodiac/' + lowerSlug(b.animal))
      ].join('\n'))
    }
  }
}

// 10. Annual forecasts (12 × 11 = 132 files for 2020–2030)
function genAnnualForecasts() {
  // Year-element table for 2020–2030
  // Year animals: Rat=2020, Ox=2021, Tiger=2022, Rabbit=2023, Dragon=2024, Snake=2025, Horse=2026, Goat=2027, Monkey=2028, Rooster=2029, Dog=2030
  const yearAnimals = {
    2020: { animal: 'Rat', element: 'Metal' },
    2021: { animal: 'Ox', element: 'Metal' },
    2022: { animal: 'Tiger', element: 'Water' },
    2023: { animal: 'Rabbit', element: 'Water' },
    2024: { animal: 'Dragon', element: 'Wood' },
    2025: { animal: 'Snake', element: 'Wood' },
    2026: { animal: 'Horse', element: 'Fire' },
    2027: { animal: 'Goat', element: 'Fire' },
    2028: { animal: 'Monkey', element: 'Earth' },
    2029: { animal: 'Rooster', element: 'Earth' },
    2030: { animal: 'Dog', element: 'Metal' }
  }

  for (const year of Object.keys(yearAnimals)) {
    const yearInfo = yearAnimals[year]
    for (const b of BRANCHES) {
      const slug = `${lowerSlug(b.animal)}-in-${year}`
      const isYourYear = b.animal === yearInfo.animal
      const isClash = ZODIAC_CLASHES[b.animal] === yearInfo.animal
      const isTrine = (ZODIAC_TRINES[b.animal] || []).includes(yearInfo.animal)

      write(`04-chinese-zodiac/annual-forecasts/${year}/${slug}.md`, [
        brandHeader(`${b.animal} in the Year of the ${yearInfo.element} ${yearInfo.animal} (${year})`),
        `## Quick Answer`,
        ``,
        `${year} is the Year of the **${yearInfo.element} ${yearInfo.animal}**. For a ${b.animal} native, this year's energy is **${isYourYear ? 'Ben Ming Nian (本命年) — your own zodiac year, traditionally a year of self-examination' : isClash ? 'a clash year — direct opposition to your sign, calling for caution and intentional grounding' : isTrine ? 'a trine year — natural harmony with your sign, supporting expansion and ease' : 'a neutral or complex pairing, with year-specific themes shaped by both elements'}**.`,
        ``,
        `## The Year's Character`,
        ``,
        `${year} carries **${yearInfo.element} ${yearInfo.animal}** energy. ${yearInfo.element} themes (${ELEMENTS.find(e => e.name === yearInfo.element)?.personality}) overlay onto the ${yearInfo.animal}'s natural traits (${BRANCHES.find(x => x.animal === yearInfo.animal)?.traits}).`,
        ``,
        `## Forecast for ${b.animal}`,
        ``,
        isYourYear
          ? `As your **Ben Ming Nian (本命年)** — your own zodiac year — ${year} traditionally calls for self-examination, modest behavior, and protective practices. The ${b.animal} confronts itself in the calendar, which can produce both growth and friction.`
          : isClash
          ? `${b.animal} **clashes** with ${yearInfo.animal} this year — they sit at 180° on the zodiac wheel. Expect direct friction, sudden change, or events that demand a re-orientation. With awareness, this energy is transformative; without awareness, it is destabilizing.`
          : isTrine
          ? `${b.animal} forms a **trine** with ${yearInfo.animal} — natural harmony. ${year} is a supportive year for ${b.animal}-aligned projects, relationships, and expansions.`
          : `${b.animal} and ${yearInfo.animal} have a **neutral or moderate** relationship this year. Neither strong support nor strong friction; the year's themes will be shaped more by your personal Day Master than by the year sign.`,
        ``,
        `## Element Layer`,
        ``,
        `${yearInfo.element} energy in ${year} interacts with ${b.animal}'s native ${b.element}:`,
        ``,
        (() => {
          const ye = ELEMENTS.find(e => e.name === yearInfo.element)
          if (!ye) return ''
          if (yearInfo.element === b.element) return `Same element. ${b.element} is doubled in your life this year — both strengths and challenges intensify.`
          if (ye.generates === b.element) return `${yearInfo.element} generates your native ${b.element}. ${year} is a **resourcing year** — you receive support, learning, and nurture.`
          if (ye.controls === b.element) return `${yearInfo.element} controls your native ${b.element}. ${year} brings **structural pressure** — demands that refine you under stress.`
          if (b.element && ELEMENTS.find(e => e.name === b.element)?.generates === yearInfo.element) return `Your native ${b.element} generates this year's ${yearInfo.element}. ${year} asks you to **give output** — productive but potentially draining.`
          return `Your native ${b.element} controls this year's ${yearInfo.element}. ${year} positions you to **direct or shape** rather than be shaped.`
        })(),
        ``,
        `## Domain Themes`,
        ``,
        `**Career**: ${isYourYear ? 'Avoid major job changes unless truly necessary; consolidate.' : isClash ? 'Be conservative with major moves; double-check assumptions.' : isTrine ? 'Favorable for expansion and visibility.' : 'Year-specific results depend on personal chart and timing.'}`,
        ``,
        `**Relationships**: ${isYourYear ? 'Self-examination years often surface relationship patterns.' : isClash ? 'Tensions in close relationships can flare; communication matters.' : isTrine ? 'Easier connection and social harmony.' : 'Standard year for relational dynamics.'}`,
        ``,
        `**Health**: ${isYourYear || isClash ? 'Extra attention to rest, stress, and the ' + b.element + ' organ axis (' + ELEMENTS.find(e => e.name === b.element)?.organYin + '/' + ELEMENTS.find(e => e.name === b.element)?.organYang + ').' : 'Standard wellness practice; align with seasonal energy.'}`,
        ``,
        `## Recommended Practices`,
        ``,
        ELEMENTS.find(e => e.name === b.element)?.wellness,
        ``,
        `## Important Note`,
        ``,
        `This forecast operates at the **year-pillar level only**. For a personalized reading that integrates your full Energy Chart (year + month + day + hour pillars), use the [Energy Chart Calculator](${SITE}/tools/energy-chart-calculator).`,
        ``,
        brandFooter(SITE + '/learn/annual-forecast-2026', [
          '*Sanming Tonghui* (《三命通会》)',
          '*Lunheng* (《论衡》)'
        ])
      ].join('\n'))
    }
  }
}

// 11. Trigrams (8)
function genTrigrams() {
  for (const t of TRIGRAMS) {
    const slug = `${pad2(t.num)}-${lowerSlug(t.name + ' ' + t.element)}`
    write(`05-iching/trigrams/${slug}.md`, [
      brandHeader(`${t.name} ${t.char} ${t.symbol} — ${t.element} Trigram`),
      `## Quick Answer`,
      ``,
      `**${t.name}** (${t.char}) is the ${t.num}${t.num === 1 ? 'st' : t.num === 2 ? 'nd' : t.num === 3 ? 'rd' : 'th'} of the eight foundational trigrams of the I Ching. It represents **${t.element}** and the attribute **${t.attribute}**. Its line composition is ${t.polarity}.`,
      ``,
      `## Identity`,
      ``,
      `- **Element**: ${t.element}`,
      `- **Attribute**: ${t.attribute}`,
      `- **Symbol**: ${t.symbol}`,
      `- **Polarity composition**: ${t.polarity}`,
      ``,
      `## Place in the I Ching`,
      ``,
      `Each of the 64 hexagrams is composed of two trigrams stacked vertically — an upper trigram and a lower trigram. ${t.name} appears in 8 hexagrams as upper and 8 as lower (with ${t.name}-${t.name} forming a single doubled hexagram).`,
      ``,
      `## Interpretation`,
      ``,
      `${t.name} carries the energetic quality of **${t.element}** in its ${t.attribute.toLowerCase()} expression. When this trigram appears in a divination, its signature theme is the situation taking on the character of ${t.attribute.toLowerCase()}.`,
      ``,
      `## Family Position`,
      ``,
      `Classical I Ching commentaries assign the eight trigrams to a "family" of relations: father (Qian), mother (Kun), eldest son (Zhen), eldest daughter (Xun), middle son (Kan), middle daughter (Li), youngest son (Gen), youngest daughter (Dui). ${t.name === 'Qian' ? 'Father.' : t.name === 'Kun' ? 'Mother.' : t.name === 'Zhen' ? 'Eldest son.' : t.name === 'Xun' ? 'Eldest daughter.' : t.name === 'Kan' ? 'Middle son.' : t.name === 'Li' ? 'Middle daughter.' : t.name === 'Gen' ? 'Youngest son.' : 'Youngest daughter.'}`,
      ``,
      brandFooter(SITE + '/learn/i-ching')
    ].join('\n'))
  }
}

// 12. 64 Hexagrams
function genHexagrams() {
  HEXAGRAMS.forEach((h, i) => {
    const num = i + 1
    const [name, char, english, meaning] = h
    const slug = `${pad2(num)}-${lowerSlug(name)}`
    write(`05-iching/hexagrams/${slug}.md`, [
      brandHeader(`Hexagram ${num}: ${name} ${char} — ${english}`),
      `## Quick Answer`,
      ``,
      `**Hexagram ${num}** is **${name} (${char})**, "${english}." ${meaning}`,
      ``,
      `## Core Meaning`,
      ``,
      meaning,
      ``,
      `## When This Hexagram Appears`,
      ``,
      `In divination, ${name} suggests that the situation in question carries the character of **${english.toLowerCase()}**. The classical commentaries on this hexagram describe how to read its lines and judgment.`,
      ``,
      `## Applications Across Life Domains`,
      ``,
      `For specific life-domain applications of this hexagram, see:`,
      ``,
      `- [${name} in love](../hexagram-applications/love/${slug}.md)`,
      `- [${name} in career](../hexagram-applications/career/${slug}.md)`,
      `- [${name} in decisions](../hexagram-applications/decision/${slug}.md)`,
      `- [${name} in change](../hexagram-applications/change/${slug}.md)`,
      `- [${name} in action](../hexagram-applications/action/${slug}.md)`,
      ``,
      `## Place in the King Wen Sequence`,
      ``,
      `The 64 hexagrams of the I Ching are arranged in the King Wen sequence — the order canonized by King Wen of the Zhou dynasty (c. 1100 BCE). ${name} is hexagram ${num} of 64.`,
      ``,
      `${num > 1 ? `**Previous**: Hexagram ${num - 1}` : ''} ${num < 64 ? `**Next**: Hexagram ${num + 1}` : ''}`,
      ``,
      brandFooter(SITE + '/learn/i-ching', [
        '*Yijing* (《易经》, Book of Changes)',
        '*Yi Zhuan* (《易传》, the Ten Wings)',
        '*Zhouyi Zhengyi* (《周易正义》) — Kong Yingda commentary',
        'Wilhelm/Baynes translation (Princeton, 1950)'
      ])
    ].join('\n'))
  })
}

// 13. 320 Hexagram applications (64 × 5 contexts)
function genHexagramApplications() {
  const contexts = [
    {
      key: 'love',
      label: 'Love & Relationships',
      desc: 'When this hexagram appears in a question about romance, partnership, or emotional connection.',
      lens: 'In matters of the heart, this hexagram suggests the relational dynamic carries the character described.'
    },
    {
      key: 'career',
      label: 'Career & Work',
      desc: 'When this hexagram appears in a question about work, career direction, or professional decisions.',
      lens: 'Professionally, the hexagram\'s theme tends to shape the work situation\'s arc.'
    },
    {
      key: 'decision',
      label: 'Decision-Making',
      desc: 'When this hexagram appears in a question about a specific choice to be made.',
      lens: 'For the decision at hand, the hexagram points to the underlying pattern that will inform the right answer.'
    },
    {
      key: 'change',
      label: 'Life Transitions',
      desc: 'When this hexagram appears in a question about change, transition, or transformation.',
      lens: 'Across the transition, the hexagram describes the energetic character of the change itself.'
    },
    {
      key: 'action',
      label: 'Action & Strategy',
      desc: 'When this hexagram appears in a question about what to do next.',
      lens: 'The hexagram counsels a particular orientation toward action — assertive, patient, withdrawing, or otherwise.'
    }
  ]

  HEXAGRAMS.forEach((h, i) => {
    const num = i + 1
    const [name, char, english, meaning] = h
    const slug = `${pad2(num)}-${lowerSlug(name)}`

    for (const ctx of contexts) {
      write(`05-iching/hexagram-applications/${ctx.key}/${slug}.md`, [
        brandHeader(`Hexagram ${num} (${name} ${char}) in ${ctx.label}`),
        `## Quick Answer`,
        ``,
        `When **Hexagram ${num} (${name} ${char})** — "${english}" — appears in a ${ctx.label.toLowerCase()} question, the situation carries the character described in this hexagram's core meaning.`,
        ``,
        `## Hexagram Meaning`,
        ``,
        meaning,
        ``,
        `## In ${ctx.label}`,
        ``,
        ctx.lens,
        ``,
        `**${ctx.label} reading of ${name}**: The themes of ${english.toLowerCase()} apply directly to your ${ctx.label.toLowerCase()} question. ${ctx.key === 'love' ? 'Consider how the dynamic between you and the other person mirrors the hexagram\'s pattern.' : ctx.key === 'career' ? 'Reflect on how your work situation embodies the hexagram\'s theme.' : ctx.key === 'decision' ? 'The right decision aligns with the hexagram\'s counsel rather than fighting it.' : ctx.key === 'change' ? 'The transition itself carries this hexagram\'s energetic flavor; honor it rather than rush through it.' : 'The optimal action follows the hexagram\'s implicit guidance.'}`,
        ``,
        `## How to Use This Reading`,
        ``,
        `1. Hold your question in mind clearly`,
        `2. Read the hexagram's core meaning above`,
        `3. Apply the ${ctx.label.toLowerCase()} lens described here`,
        `4. Note any changing lines (变爻) for further nuance — they indicate the trajectory of the situation`,
        `5. Sit with the reading rather than jumping to immediate action`,
        ``,
        `## Related`,
        ``,
        `- [${name} — full hexagram entry](../../hexagrams/${slug}.md)`,
        `- [Other ${ctx.label.toLowerCase()} hexagrams](../../hexagram-applications/${ctx.key}/)`,
        ``,
        brandFooter(SITE + '/learn/i-ching', [
          '*Yijing* (《易经》)',
          'Wilhelm/Baynes translation (Princeton, 1950)',
          'Lynn translation, *The Classic of Changes* (Columbia, 1994)'
        ])
      ].join('\n'))
    }
  })
}

// 14. 24 Solar Terms
function genSolarTerms() {
  for (const t of SOLAR_TERMS) {
    const slug = `${pad2(t.n)}-${lowerSlug(t.name)}`
    write(`11-solar-terms/${slug}.md`, [
      brandHeader(`Solar Term ${t.n}: ${t.name} ${t.char} (${t.english})`),
      `## Quick Answer`,
      ``,
      `**${t.name} (${t.char})** — "${t.english}" — is the ${t.n}${t.n === 1 ? 'st' : t.n === 2 ? 'nd' : t.n === 3 ? 'rd' : 'th'} of the 24 Chinese solar terms. It falls around **${t.date}** each year and carries **${t.element}** elemental energy.`,
      ``,
      `## Meaning`,
      ``,
      t.meaning,
      ``,
      `## Energetic Significance`,
      ``,
      `${t.name} marks a specific transition in the year's energy cycle. ${t.n === 1 ? 'It is **the start of the Chinese astrological year** — the BaZi year begins here, not on January 1 or the lunar New Year.' : t.n === 22 ? 'This is **the most significant solar term** alongside Lichun — Yin reaches its maximum and Yang begins to grow within it.' : `It transitions ${t.element} energy to its next phase.`}`,
      ``,
      `## In TCM`,
      ``,
      `Solar terms anchor TCM seasonal practice. During ${t.name}, the dominant elemental energy is **${t.element}**, which corresponds to the **${ELEMENTS.find(e => e.name === t.element)?.organYin}/${ELEMENTS.find(e => e.name === t.element)?.organYang}** organ system.`,
      ``,
      `Recommended practice during this period:`,
      `- Align eating with ${t.element} season foods`,
      `- Support the ${ELEMENTS.find(e => e.name === t.element)?.organYin}/${ELEMENTS.find(e => e.name === t.element)?.organYang} organ axis`,
      `- Adjust exercise to match the seasonal qi (rising / peak / descending / storing)`,
      ``,
      `## In BaZi`,
      ``,
      `Solar terms are critical to BaZi computation: they mark the **boundary between months in the BaZi calendar**. A child born just before or just after a solar term may have entirely different month pillars. The platform's [Energy Chart Calculator](${SITE}/tools/energy-chart-calculator) uses precise astronomical solar-term ephemerides for accuracy.`,
      ``,
      `## Date`,
      ``,
      `**${t.date}** (Gregorian calendar). The exact moment shifts by ±1 day each year due to the calendar's relationship to the solar cycle.`,
      ``,
      brandFooter(SITE + '/learn/energy-chart')
    ].join('\n'))
  }
}

// 15. 28 Lunar Mansions
function genMansions() {
  for (const m of MANSIONS) {
    const slug = `${pad2(m.n)}-${lowerSlug(m.name)}`
    write(`12-lunar-mansions/${slug}.md`, [
      brandHeader(`Lunar Mansion ${m.n}: ${m.name} ${m.char} (${m.english})`),
      `## Quick Answer`,
      ``,
      `**${m.name} (${m.char})** — "${m.english}" — is the ${m.n}${m.n === 1 ? 'st' : m.n === 2 ? 'nd' : m.n === 3 ? 'rd' : 'th'} of the 28 lunar mansions (二十八宿). It belongs to the **${m.dragon}** quadrant in the **${m.direction}** direction and carries **${m.element}** elemental energy.`,
      ``,
      `## Position in the Sky`,
      ``,
      `The 28 lunar mansions divide the celestial equator into 28 unequal segments, each marked by a star or constellation. ${m.name} sits in the **${m.direction}** quadrant of the sky, governed by the **${m.dragon}** — one of the four cardinal celestial animals.`,
      ``,
      `### The Four Celestial Animals`,
      ``,
      `- **East — Azure Dragon (青龙)**: ${MANSIONS.filter(x => x.direction === 'East').map(x => x.name).join(', ')} — Wood`,
      `- **North — Black Tortoise (玄武)**: ${MANSIONS.filter(x => x.direction === 'North').map(x => x.name).join(', ')} — Water`,
      `- **West — White Tiger (白虎)**: ${MANSIONS.filter(x => x.direction === 'West').map(x => x.name).join(', ')} — Metal`,
      `- **South — Vermilion Bird (朱雀)**: ${MANSIONS.filter(x => x.direction === 'South').map(x => x.name).join(', ')} — Fire`,
      ``,
      `## Element & Symbol`,
      ``,
      `**${m.element}** — ${m.english}. ${m.name} carries the symbolic resonance of "${m.english.toLowerCase()}," interpreted in classical Chinese astrology and divination as a stellar marker.`,
      ``,
      `## Use in Classical Astronomy`,
      ``,
      `The 28-mansion system was the foundational map of Chinese astronomy for over two millennia. It tracks the moon's monthly journey through the sky (the moon visits each mansion approximately once per cycle) and grounds Chinese astrological timing.`,
      ``,
      `## In Divination & Astrology`,
      ``,
      `Each mansion carries auspicious or inauspicious associations, used historically for selecting dates for major undertakings (zeri 择日 — date selection). The platform documents the mansion system as cultural and historical context; date-selection methodology is a specialized branch best studied with a qualified practitioner.`,
      ``,
      brandFooter(SITE + '/learn/energy-chart')
    ].join('\n'))
  }
}

// 16. 10 Ten Gods
function genTenGods() {
  for (const g of TEN_GODS) {
    const slug = `${pad2(g.num)}-${lowerSlug(g.pinyin)}`
    write(`09-ten-gods/${slug}.md`, [
      brandHeader(`${g.pinyin} ${g.char} — ${g.en} (Ten Gods #${g.num})`),
      `## Quick Answer`,
      ``,
      `**${g.pinyin} (${g.char})**, "${g.en}," is the ${g.num}${g.num === 1 ? 'st' : g.num === 2 ? 'nd' : g.num === 3 ? 'rd' : 'th'} of the BaZi Ten Gods. ${g.meaning}`,
      ``,
      `## Definition`,
      ``,
      g.meaning,
      ``,
      `## What ${g.pinyin} Indicates`,
      ``,
      g.use,
      ``,
      `## In a BaZi Chart`,
      ``,
      `The Ten Gods are not stems or branches themselves — they are **interpretive labels** assigned to other stems and branches **relative to the Day Master**. To find your ${g.pinyin}, locate the stems and branches in your chart whose elemental relationship to your Day Master matches this God's definition.`,
      ``,
      `For example, if your Day Master is Jia (Yang Wood), then ${g.pinyin === 'Bi Jian' ? 'another Yang Wood (Jia) anywhere in your chart is your Bi Jian' : g.pinyin === 'Jie Cai' ? 'a Yin Wood (Yi) elsewhere in your chart is your Jie Cai' : 'apply this God\'s definition to identify it'}.`,
      ``,
      `## The Ten Gods System`,
      ``,
      `The Ten Gods are the **interpretive backbone** of classical BaZi reading. Together, they describe ten possible relationships between the Day Master and any other stem or branch:`,
      ``,
      TEN_GODS.map(x => `- **${x.pinyin}** (${x.char}, ${x.en}): ${x.meaning.split('.')[0]}.`).join('\n'),
      ``,
      brandFooter(SITE + '/learn/energy-chart', [
        '*Ziping Zhenquan* (《子平真诠》)',
        '*Yuanhai Ziping* (《渊海子平》)',
        '*Sanming Tonghui* (《三命通会》)'
      ])
    ].join('\n'))
  }
}

// 17. 12 BaZi Structures
function genStructures() {
  for (const s of STRUCTURES) {
    const slug = `${pad2(s.num)}-${lowerSlug(s.pinyin)}`
    write(`10-bazi-structures/${slug}.md`, [
      brandHeader(`${s.name} (${s.char} ${s.pinyin})`),
      `## Quick Answer`,
      ``,
      `**${s.name}** (${s.char}, *${s.pinyin}*) is one of the twelve major BaZi structural patterns (格局). ${s.summary}`,
      ``,
      `## Definition`,
      ``,
      s.summary,
      ``,
      `## How This Structure is Identified`,
      ``,
      `BaZi structures are determined by the relationship between the Day Master and the **dominant element of the month pillar**, plus how that element appears in other parts of the chart. Practitioners trained in the Ziping school identify a chart's structure as the first major step in interpretation.`,
      ``,
      `## Themes Associated With This Structure`,
      ``,
      `Charts of the ${s.name.replace(' Structure', '')} pattern tend to express life themes in the domain described above. The structure does not determine outcomes — it indicates **the kind of energy the person works with** as their core operating mode.`,
      ``,
      `## Strengths and Considerations`,
      ``,
      `Each BaZi structure has its native strengths and characteristic challenges. ${s.summary}`,
      ``,
      `## Other Structures`,
      ``,
      STRUCTURES.filter(x => x.num !== s.num).map(x => `- [${x.name} (${x.pinyin})](./${pad2(x.num)}-${lowerSlug(x.pinyin)}.md)`).join('\n'),
      ``,
      brandFooter(SITE + '/learn/energy-chart', [
        '*Ziping Zhenquan* (《子平真诠》) — primary source for the structures',
        '*Sanming Tonghui* (《三命通会》)',
        '*Diwei Lun* (《滴天髓》)'
      ])
    ].join('\n'))
  }
}

// 18. Glossary terms (50+ files)
function genGlossary() {
  for (const term of GLOSSARY_TERMS) {
    write(`01-glossary/${term.cat}/${term.slug}.md`, [
      brandHeader(term.term),
      `## Definition`,
      ``,
      term.def,
      ``,
      `## Category`,
      ``,
      `This term belongs to the **${term.cat}** domain. For related terms, see [/01-glossary/${term.cat}/](.).`,
      ``,
      `## Where to Learn More`,
      ``,
      `For the long-form treatment of this concept, see the relevant [Learn pillar](${pillarFor(term.cat)}).`,
      ``,
      brandFooter(pillarFor(term.cat))
    ].join('\n'))
  }
}

// 19. 12 Meridians
function genMeridians() {
  const meridians = [
    { name: 'Lung', char: '肺经', element: 'Metal', polarity: 'Yin', timeOfDay: '3am–5am', function: 'breath, immunity, grief processing' },
    { name: 'Large Intestine', char: '大肠经', element: 'Metal', polarity: 'Yang', timeOfDay: '5am–7am', function: 'elimination, letting go' },
    { name: 'Stomach', char: '胃经', element: 'Earth', polarity: 'Yang', timeOfDay: '7am–9am', function: 'reception of food, breaking down' },
    { name: 'Spleen', char: '脾经', element: 'Earth', polarity: 'Yin', timeOfDay: '9am–11am', function: 'transformation, digestion, mental focus' },
    { name: 'Heart', char: '心经', element: 'Fire', polarity: 'Yin', timeOfDay: '11am–1pm', function: 'consciousness, joy, governance of blood' },
    { name: 'Small Intestine', char: '小肠经', element: 'Fire', polarity: 'Yang', timeOfDay: '1pm–3pm', function: 'separation of pure from impure' },
    { name: 'Bladder', char: '膀胱经', element: 'Water', polarity: 'Yang', timeOfDay: '3pm–5pm', function: 'storage, fear processing, longest meridian' },
    { name: 'Kidney', char: '肾经', element: 'Water', polarity: 'Yin', timeOfDay: '5pm–7pm', function: 'storage of essence, willpower, longevity' },
    { name: 'Pericardium', char: '心包经', element: 'Fire', polarity: 'Yin', timeOfDay: '7pm–9pm', function: 'protection of heart, intimacy' },
    { name: 'Triple Burner', char: '三焦经', element: 'Fire', polarity: 'Yang', timeOfDay: '9pm–11pm', function: 'metabolism across three regions of the torso' },
    { name: 'Gallbladder', char: '胆经', element: 'Wood', polarity: 'Yang', timeOfDay: '11pm–1am', function: 'decision-making, courage' },
    { name: 'Liver', char: '肝经', element: 'Wood', polarity: 'Yin', timeOfDay: '1am–3am', function: 'planning, smooth flow of qi' }
  ]
  meridians.forEach((m, i) => {
    const slug = `${pad2(i + 1)}-${lowerSlug(m.name)}`
    write(`06-tcm/organs-meridians/${slug}.md`, [
      brandHeader(`The ${m.name} Meridian (${m.char})`),
      `## Quick Answer`,
      ``,
      `The **${m.name} Meridian** (${m.char}) is one of the twelve main TCM meridians. It belongs to the **${m.element}** element (${m.polarity}), peaks during **${m.timeOfDay}** (Chinese body clock), and governs **${m.function}**.`,
      ``,
      `## Properties`,
      ``,
      `- **Element**: ${m.element}`,
      `- **Polarity**: ${m.polarity}`,
      `- **Body clock peak**: ${m.timeOfDay}`,
      `- **Primary function**: ${m.function}`,
      ``,
      `## In TCM`,
      ``,
      `The ${m.name} meridian carries qi through specific body regions and influences the ${m.function}. In classical TCM, imbalances in this meridian manifest as symptoms in its physical territory and in the corresponding emotional/mental domain.`,
      ``,
      `## Body Clock`,
      ``,
      `According to the Chinese body clock (子午流注), each meridian has a two-hour window during which its qi is at peak strength. The ${m.name} meridian peaks **${m.timeOfDay}**. Practices supporting this meridian (specific yoga poses, qi gong forms, dietary attention) are most effective during or near this window.`,
      ``,
      `## Element Correspondence`,
      ``,
      `${m.name} corresponds to **${m.element}** in the Five Element system. ${m.polarity === 'Yin' ? `As a Yin organ, ${m.name} stores and refines.` : `As a Yang organ, ${m.name} transforms and transports.`} Its paired ${m.polarity === 'Yin' ? 'Yang' : 'Yin'} organ is the **${m.polarity === 'Yin' ? meridians.find(x => x.element === m.element && x.polarity === 'Yang')?.name : meridians.find(x => x.element === m.element && x.polarity === 'Yin')?.name}**.`,
      ``,
      `## Wellness Practice`,
      ``,
      `For ${m.name} meridian support: ${ELEMENTS.find(e => e.name === m.element)?.wellness}`,
      ``,
      `> **Important**: This is general educational content. For diagnosis or treatment of any health condition, consult a licensed TCM practitioner.`,
      ``,
      brandFooter(SITE + '/learn/tcm', [
        '*Huangdi Neijing* (《黄帝内经》)',
        '*Nanjing* (《难经》)',
        '*Zhenjiu Dacheng* (《针灸大成》)'
      ])
    ].join('\n'))
  })
}

// 20. Foundations (8 deep articles)
function genFoundations() {
  const foundations = [
    {
      slug: 'yin-yang',
      title: 'Yin Yang — The Foundational Polarity',
      content: [
        '## Quick Answer',
        '',
        '**Yin Yang (阴阳)** is the most foundational concept in Chinese cosmology. Yin represents the receptive, cool, inward, still principle. Yang represents the expressive, warm, outward, active principle. Each contains the seed of the other (visible in the Taijitu symbol), and they are in continuous dynamic balance.',
        '',
        '## Origin',
        '',
        'Yin Yang theory emerged in ancient China and was systematically developed by the Warring States period (5th–3rd century BCE). It is foundational to the *Yijing* (Book of Changes), the *Daodejing*, the *Huangdi Neijing*, and every subsequent Chinese metaphysical and medical system.',
        '',
        '## Core Properties',
        '',
        '| Yin (阴) | Yang (阳) |',
        '|---|---|',
        '| Receptive | Expressive |',
        '| Cool | Warm |',
        '| Inward | Outward |',
        '| Still | Active |',
        '| Dark | Bright |',
        '| Earth | Heaven |',
        '| Moon | Sun |',
        '| Female principle | Male principle |',
        '| Substance | Function |',
        '| Storage | Movement |',
        '',
        '## Four Principles of Yin Yang',
        '',
        '1. **Opposition (对立)** — Yin and Yang are mutually defining opposites.',
        '2. **Mutual rooting (互根)** — Each requires the other; neither exists alone.',
        '3. **Mutual transformation (转化)** — Extreme Yin becomes Yang; extreme Yang becomes Yin.',
        '4. **Mutual balance (平衡)** — Health, harmony, and effectiveness arise from dynamic balance.',
        '',
        '## Applications',
        '',
        '- **Cosmology**: All phenomena classified along the Yin-Yang axis.',
        '- **Medicine (TCM)**: Diagnosis as Yin-Yang imbalance; treatment restores balance.',
        '- **Astrology (BaZi)**: Each Heavenly Stem and Earthly Branch carries Yin or Yang polarity.',
        '- **Martial arts and meditation**: Practices balance Yin (relaxation, sinking) and Yang (activation, rising).',
        '- **Daily life**: Eating, sleeping, working, resting — all calibrated by Yin-Yang principles.'
      ].join('\n'),
      pillar: SITE + '/learn/yin-yang'
    },
    {
      slug: 'qi',
      title: 'Qi (气) — Vital Energy',
      content: [
        '## Quick Answer',
        '',
        '**Qi (气)** — also written as *chi* — is the vital energy or life-force that animates all phenomena in Chinese cosmology. It is foundational to TCM, Chinese astrology, qi gong, tai chi, and Feng Shui.',
        '',
        '## Definition',
        '',
        'Qi is not a substance in the Western scientific sense; it is closer to a *function* or *capacity*. It manifests as breath, warmth, movement, growth, transformation. Where Western thought separates matter and energy, Chinese cosmology treats them as different densities of the same qi.',
        '',
        '## Sources of Qi',
        '',
        '- **Yuan qi (元气)** — Original/prenatal qi inherited from parents, stored in the kidneys.',
        '- **Gu qi (谷气)** — Food qi, extracted from what we eat and drink.',
        '- **Da qi (大气)** — Air qi, drawn in through breath.',
        '- **Combined qi** — These three combine to form the various functional qi of the body (defensive, nourishing, etc.).',
        '',
        '## Where Qi Flows',
        '',
        'Qi flows through the body in the **meridian system (经络)** — twelve main channels and eight extraordinary vessels. It also pervades the broader environment and is shaped by topography (the basis of Feng Shui).',
        '',
        '## Cultivating Qi',
        '',
        'Qi can be cultivated, depleted, regulated, and refined. Practices for qi cultivation include:',
        '',
        '- Qi Gong (气功) and Tai Chi',
        '- Daoist breath practices (吐纳 *tuna*)',
        '- Acupuncture and acupressure (which regulate qi flow)',
        '- Meditation',
        '- Proper diet, sleep, and seasonal living'
      ].join('\n'),
      pillar: SITE + '/learn/tcm'
    }
  ]

  for (const f of foundations) {
    write(`00-foundations/${f.slug}.md`, [
      brandHeader(f.title),
      f.content,
      brandFooter(f.pillar)
    ].join('\n'))
  }
}

// 21. Classical texts bibliography
function genClassicalTexts() {
  const texts = [
    { slug: 'yijing', title: 'Yijing (《易经》, Book of Changes)', period: 'Western Zhou through Han (c. 1100 BCE – 200 CE)', category: 'Divination & Philosophy', desc: 'One of the Five Classics of the Confucian canon and the foundational text of Chinese divination and philosophy. Comprises the Zhouyi core text and the Ten Wings commentaries.' },
    { slug: 'daodejing', title: 'Daodejing (《道德经》, Tao Te Ching)', period: 'c. 4th century BCE', category: 'Philosophy', desc: 'Foundational text of Daoist philosophy, traditionally attributed to Laozi.' },
    { slug: 'zhuangzi', title: 'Zhuangzi (《庄子》)', period: 'c. 4th–3rd century BCE', category: 'Philosophy', desc: 'Second principal text of philosophical Daoism, attributed to Zhuang Zhou.' },
    { slug: 'huangdi-neijing', title: 'Huangdi Neijing (《黄帝内经》, Yellow Emperor\'s Inner Canon)', period: 'c. 1st century BCE compilation', category: 'TCM', desc: 'The most important text in Traditional Chinese Medicine. Comprises Suwen (Plain Questions) and Lingshu (Spiritual Pivot).' },
    { slug: 'shanghan-lun', title: 'Shanghan Lun (《伤寒论》, Treatise on Cold Damage)', period: 'c. 200 CE', category: 'TCM', desc: 'Foundational text of Chinese herbal medicine by Zhang Zhongjing.' },
    { slug: 'bencao-gangmu', title: 'Bencao Gangmu (《本草纲目》, Compendium of Materia Medica)', period: '1578', category: 'TCM', desc: 'Encyclopedic Chinese pharmacopoeia by Li Shizhen.' },
    { slug: 'zhenjiu-dacheng', title: 'Zhenjiu Dacheng (《针灸大成》)', period: '1601', category: 'TCM', desc: 'Most comprehensive classical synthesis of acupuncture and moxibustion theory.' },
    { slug: 'ziping-zhenquan', title: 'Ziping Zhenquan (《子平真诠》)', period: 'Qing dynasty', category: 'BaZi', desc: 'Foundational treatise of the Ziping school of BaZi.' },
    { slug: 'yuanhai-ziping', title: 'Yuanhai Ziping (《渊海子平》)', period: 'Song dynasty', category: 'BaZi', desc: 'Earliest comprehensive Ziping-school treatise.' },
    { slug: 'sanming-tonghui', title: 'Sanming Tonghui (《三命通会》)', period: 'Ming dynasty', category: 'BaZi', desc: 'Most extensive surviving classical compendium on BaZi.' },
    { slug: 'diwei-lun', title: 'Diwei Lun (《滴天髓》, Drops of Heavenly Marrow)', period: 'Ming dynasty', category: 'BaZi', desc: 'Concise and influential treatise on advanced BaZi pattern recognition.' },
    { slug: 'qiongtong-baojian', title: 'Qiongtong Baojian (《穷通宝鉴》)', period: 'Qing dynasty', category: 'BaZi', desc: 'Reference for seasonal-element calibration in BaZi analysis.' },
    { slug: 'huainanzi', title: 'Huainanzi (《淮南子》)', period: '2nd century BCE', category: 'Philosophy & Cosmology', desc: 'Han-dynasty cosmological synthesis under Liu An, including the most systematic early presentation of Five Element correlations.' },
    { slug: 'lushi-chunqiu', title: 'Lüshi Chunqiu (《吕氏春秋》)', period: 'c. 239 BCE', category: 'Philosophy & Cosmology', desc: 'Encyclopedic Warring States work, foundational for seasonal/directional/elemental correspondences.' },
    { slug: 'zangshu', title: 'Zangshu (《葬书》, Book of Burial)', period: 'Jin dynasty', category: 'Feng Shui', desc: 'Earliest extant systematic Feng Shui text, attributed to Guo Pu.' },
    { slug: 'qingnang-jing', title: 'Qingnang Jing (《青囊经》, Green Satchel Classic)', period: 'Tang dynasty', category: 'Feng Shui', desc: 'Foundational text of the San Yuan school of Feng Shui.' },
    { slug: 'lunheng', title: 'Lunheng (《论衡》, Discussions in the Balance)', period: 'Eastern Han', category: 'Astrology', desc: 'Earliest surviving systematic discussion of the twelve-animal zodiac.' },
    { slug: 'yi-zhuan', title: 'Yi Zhuan (《易传》, Ten Wings)', period: 'Warring States to Han', category: 'I Ching', desc: 'Ten commentarial appendices to the Yijing, traditionally associated with Confucius.' },
    { slug: 'wuqinxi', title: 'Wuqinxi (《五禽戏》, Five Animal Frolics)', period: 'Eastern Han', category: 'Energy Practices', desc: 'Foundational Qi Gong sequence, attributed to Hua Tuo.' },
    { slug: 'baduanjin', title: 'Baduanjin (《八段锦》, Eight Pieces of Brocade)', period: 'Song origin', category: 'Energy Practices', desc: 'Standard Qi Gong sequence with eight movements addressing distinct organ systems.' }
  ]

  for (const t of texts) {
    write(`13-classical-texts/${t.slug}.md`, [
      brandHeader(t.title),
      `## Period`,
      ``,
      t.period,
      ``,
      `## Category`,
      ``,
      t.category,
      ``,
      `## Significance`,
      ``,
      t.desc,
      ``,
      `## Where Cited in This Knowledge Base`,
      ``,
      `This text is referenced throughout the Elemental Astro Knowledge Base wherever the relevant topic arises. For the platform's full source bibliography and citation conventions, see [${SITE}/sources](${SITE}/sources).`,
      ``,
      brandFooter(SITE + '/sources')
    ].join('\n'))
  }
}

// =========================================================================
// RUN ALL
// =========================================================================

console.log('Generating Elemental Astro Eastern Metaphysics Knowledge Base...')
genTopLevel()
console.log(`✓ Top-level docs and section READMEs (${count} files so far)`)
genStems()
console.log(`✓ Heavenly Stems (${count})`)
genBranches()
console.log(`✓ Earthly Branches (${count})`)
genJiazi()
console.log(`✓ 60 Jiazi combinations (${count})`)
genElements()
console.log(`✓ 5 Elements (${count})`)
genInteractions()
console.log(`✓ 25 Element Interactions (${count})`)
genZodiacIndividuals()
console.log(`✓ 12 Zodiac Animals (${count})`)
genCompatibility()
console.log(`✓ 144 Compatibility Pairs (${count})`)
genZodiacElementCombos()
console.log(`✓ 60 Zodiac × Element (${count})`)
genAnnualForecasts()
console.log(`✓ 132 Annual Forecasts 2020–2030 (${count})`)
genTrigrams()
console.log(`✓ 8 Trigrams (${count})`)
genHexagrams()
console.log(`✓ 64 Hexagrams (${count})`)
genHexagramApplications()
console.log(`✓ 320 Hexagram Applications (${count})`)
genSolarTerms()
console.log(`✓ 24 Solar Terms (${count})`)
genMansions()
console.log(`✓ 28 Lunar Mansions (${count})`)
genTenGods()
console.log(`✓ 10 Ten Gods (${count})`)
genStructures()
console.log(`✓ 12 BaZi Structures (${count})`)
genGlossary()
console.log(`✓ Glossary (${count})`)
genMeridians()
console.log(`✓ 12 Meridians (${count})`)
genFoundations()
console.log(`✓ Foundations (${count})`)
genClassicalTexts()
console.log(`✓ Classical Texts (${count})`)

console.log(`\n=== TOTAL: ${count} files generated ===`)
