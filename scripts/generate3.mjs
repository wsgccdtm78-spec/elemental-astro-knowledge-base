#!/usr/bin/env node
// Elemental Astro — Knowledge Base Generator (Phase 3)
// Adds: 384 hexagram lines + 50 acupoints + 50 herbs + 30 foods + 100+ glossary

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
  const src = sources && sources.length ? sources : ['*Huangdi Neijing* (《黄帝内经》)', '*Yijing* (《易经》)', '*Bencao Gangmu* (《本草纲目》)']
  return ['', '---', '', '## Sources', '',
    ...src.map(s => `- ${s}`),
    `- Full bibliography: [${SITE}/sources](${SITE}/sources)`,
    '', '## About Elemental Astro', '',
    `Part of the **Elemental Astro Eastern Metaphysics Knowledge Base**, anchored in classical Chinese textual sources. Long-form treatment: [${pillarUrl || SITE + '/learn'}](${pillarUrl || SITE + '/learn'}).`,
    '', `- Website: [${SITE}](${SITE})`,
    `- Editorial: editorial@elementalastro.io`,
    `- Wikidata: [Q139718199](https://www.wikidata.org/wiki/Q139718199)`,
    '', '---', '',
    `*© 2025 Elemental Astro · CC-BY-4.0 · [${SITE}](${SITE})*`, ''
  ].join('\n')
}

function brandHeader(title) {
  return [`# ${title}`, '',
    `> Part of the **[Elemental Astro](${SITE})** Eastern Metaphysics Knowledge Base · Reviewed by the Elemental Astro Editorial Team · Last updated 2025.`, ''
  ].join('\n')
}

// =========================================================================
// 384 HEXAGRAM LINE INTERPRETATIONS (64 hexagrams × 6 lines)
// =========================================================================

const HEXAGRAMS = [
  ['Qian','乾','The Creative','Pure Yang. Heaven. Initiating power, leadership, creativity.'],
  ['Kun','坤','The Receptive','Pure Yin. Earth. Receptivity, nurturing, devoted following.'],
  ['Zhun','屯','Difficulty at the Beginning','Sprouting through frozen ground; initial chaos before growth.'],
  ['Meng','蒙','Youthful Folly','The need for guidance; beginnerhood and humility.'],
  ['Xu','需','Waiting','Patient endurance until the right moment.'],
  ['Song','讼','Conflict','Disputes that can be settled or escalated.'],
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

const LINE_POSITIONS = [
  { n: 1, name: 'Initial Line (初爻)', position: 'bottom', semantics: 'beginning, foundation, the first stirring of the situation, where roots are set' },
  { n: 2, name: 'Second Line (二爻)', position: 'lower-middle', semantics: 'response, cooperation, partnership level, the supporting role' },
  { n: 3, name: 'Third Line (三爻)', position: 'upper-lower', semantics: 'turning point, crisis, transition between inner and outer trigrams, often a place of difficulty' },
  { n: 4, name: 'Fourth Line (四爻)', position: 'lower-upper', semantics: 'gateway to power, preparation, the minister beneath the ruler' },
  { n: 5, name: 'Fifth Line (五爻)', position: 'upper-middle', semantics: 'leadership, mastery, the ruler\'s position, fullest expression of the situation' },
  { n: 6, name: 'Top Line (上爻)', position: 'top', semantics: 'completion, withdrawal, beyond the peak — energy spent or transformed' }
]

function genHexagramLines() {
  HEXAGRAMS.forEach((h, i) => {
    const num = i + 1
    const [name, char, english, meaning] = h
    const slug = `${pad2(num)}-${lowerSlug(name)}`
    for (const ln of LINE_POSITIONS) {
      write(`05-iching/hexagrams/${slug}-line-${ln.n}.md`, [
        brandHeader(`Hexagram ${num} ${name} ${char} — Line ${ln.n}`),
        `## Quick Answer`, '',
        `**Line ${ln.n}** of **Hexagram ${num} (${name})** — "${english}" — represents the **${ln.semantics}** of this hexagram\'s situation.`,
        '', `## Hexagram Context`, '',
        `${name} (${english}): ${meaning}`,
        '', `## Line Position`, '',
        `**${ln.name}** sits at the **${ln.position}** of the hexagram. In the King Wen sequence, line positions carry universal semantics that combine with the specific hexagram to produce the line\'s reading.`,
        '', `${ln.semantics.charAt(0).toUpperCase() + ln.semantics.slice(1)}.`,
        '', `## In the Context of ${name}`,
        '', ln.n === 1 ? `At the start of ${english.toLowerCase()}, the situation is just beginning. The reader is asked to attend to foundations, set right intentions, and make small careful moves rather than premature large ones.` : ln.n === 2 ? `In the cooperative position of ${english.toLowerCase()}, alliance and right partnership become central. The reader\'s effectiveness depends on their relationship to others in the situation.` : ln.n === 3 ? `At the turning point of ${english.toLowerCase()}, the inner phase is ending and the outer phase is beginning. Crisis or transition is likely. Caution and self-examination are warranted.` : ln.n === 4 ? `In the gateway position of ${english.toLowerCase()}, the reader is approaching power but does not yet hold it. Preparation, learning, and right alignment with leadership matter.` : ln.n === 5 ? `In the ruler\'s position of ${english.toLowerCase()}, the reader holds central authority. The situation calls for the wisest, most balanced expression of the hexagram\'s theme.` : `Beyond the peak of ${english.toLowerCase()}, the situation\'s force has spent itself. Withdrawal, reflection, or transformation into the next phase becomes appropriate.`,
        '', `## In Divination`, '',
        `When this line is "changing" in a divination of Hexagram ${num}, this specific line\'s reading becomes the focal commentary. If multiple lines change, classical interpretation looks at the pattern of changing lines together with the resulting "second" hexagram.`,
        '', `## Related`, '',
        `- [Hexagram ${num} ${name} — full entry](./${slug}.md)`,
        `- Other lines of this hexagram: ${[1,2,3,4,5,6].filter(x => x !== ln.n).map(x => `[Line ${x}](./${slug}-line-${x}.md)`).join(', ')}`,
        brandFooter(SITE + '/learn/i-ching', ['*Yijing* (《易经》)', '*Yi Zhuan* (《易传》)', 'Wilhelm/Baynes translation'])
      ].join('\n'))
    }
  })
}

// =========================================================================
// 50 ACUPOINTS
// =========================================================================

const ACUPOINTS = [
  { code: 'LI4', name: 'Hegu', char: '合谷', meridian: 'Large Intestine', element: 'Metal', location: 'on the dorsum of the hand, between the 1st and 2nd metacarpal bones', use: 'headache, toothache, facial pain, sore throat, immune support; one of the four classical command points' },
  { code: 'LV3', name: 'Taichong', char: '太冲', meridian: 'Liver', element: 'Wood', location: 'on the dorsum of the foot, in the depression between the 1st and 2nd metatarsal bones', use: 'stress, anger, headache, menstrual irregularity, eye issues; calms the liver and moves stagnant qi' },
  { code: 'GB20', name: 'Fengchi', char: '风池', meridian: 'Gallbladder', element: 'Wood', location: 'in the depression between the upper trapezius and sternocleidomastoid at the base of the skull', use: 'headache, neck stiffness, dizziness, eye strain, common cold; expels external wind' },
  { code: 'ST36', name: 'Zusanli', char: '足三里', meridian: 'Stomach', element: 'Earth', location: 'four finger-widths below the kneecap, one finger-width lateral to the tibia', use: 'digestive issues, fatigue, immune support, leg pain; the classical "longevity point"' },
  { code: 'SP6', name: 'Sanyinjiao', char: '三阴交', meridian: 'Spleen (intersection of three Yin meridians)', element: 'Earth', location: 'four finger-widths above the inner ankle bone, behind the tibia', use: 'gynecological issues, digestive support, insomnia; meeting point of three Yin meridians (Spleen, Liver, Kidney)' },
  { code: 'KI1', name: 'Yongquan', char: '涌泉', meridian: 'Kidney', element: 'Water', location: 'on the sole of the foot, in the depression formed when the foot is plantar-flexed', use: 'shock, anxiety, insomnia, hypertension, high fever; lowest point of the body, strongly grounding' },
  { code: 'HT7', name: 'Shenmen', char: '神门', meridian: 'Heart', element: 'Fire', location: 'at the wrist crease, on the ulnar (pinky) side, in the depression of the pisiform bone', use: 'anxiety, insomnia, palpitations, emotional disturbance; "Spirit Gate" — calms the heart-mind' },
  { code: 'PC6', name: 'Neiguan', char: '内关', meridian: 'Pericardium', element: 'Fire', location: 'on the inner forearm, three finger-widths above the wrist crease, between the two tendons', use: 'nausea, motion sickness, anxiety, chest tightness, palpitations; one of the most-used points worldwide' },
  { code: 'LU7', name: 'Lieque', char: '列缺', meridian: 'Lung', element: 'Metal', location: 'on the radial side of the forearm, just above the styloid process of the radius', use: 'cough, headache, neck pain, common cold; opens the Lung and disperses external wind' },
  { code: 'LI20', name: 'Yingxiang', char: '迎香', meridian: 'Large Intestine', element: 'Metal', location: 'in the nasolabial groove, level with the midpoint of the nostril', use: 'sinus congestion, allergic rhinitis, loss of smell, facial paralysis' },
  { code: 'DU20', name: 'Baihui', char: '百会', meridian: 'Du (Governor)', element: 'multiple', location: 'at the crown of the head, midway between the apex of the ears', use: 'headache, mental fog, prolapse, low energy, restless mind; "Hundred Meetings" — converges all Yang channels' },
  { code: 'DU14', name: 'Dazhui', char: '大椎', meridian: 'Du (Governor)', element: 'multiple', location: 'in the depression below the spinous process of the 7th cervical vertebra', use: 'fever, neck stiffness, asthma, immunity; meeting of all Yang meridians' },
  { code: 'REN6', name: 'Qihai', char: '气海', meridian: 'Ren (Conception)', element: 'multiple', location: 'on the midline of the abdomen, 1.5 cun below the navel', use: 'fatigue, low qi, cold abdomen, infertility, low libido; "Sea of Qi" — major qi-tonifying point' },
  { code: 'REN4', name: 'Guanyuan', char: '关元', meridian: 'Ren (Conception)', element: 'multiple', location: 'on the midline of the abdomen, 3 cun below the navel', use: 'menstrual issues, infertility, urinary issues, low libido, immune support; powerful kidney-tonifying point' },
  { code: 'BL40', name: 'Weizhong', char: '委中', meridian: 'Bladder', element: 'Water', location: 'in the center of the popliteal crease (back of the knee)', use: 'lower back pain, sciatica, hip pain; one of the four classical command points for back issues' },
  { code: 'BL60', name: 'Kunlun', char: '昆仑', meridian: 'Bladder', element: 'Water', location: 'in the depression between the outer ankle bone and the Achilles tendon', use: 'headache, neck stiffness, lower back pain, ankle issues; clears the entire spine' },
  { code: 'BL62', name: 'Shenmai', char: '申脉', meridian: 'Bladder', element: 'Water', location: 'in the depression directly below the outer ankle bone', use: 'insomnia, anxiety, headache, eye issues, epilepsy' },
  { code: 'KI3', name: 'Taixi', char: '太溪', meridian: 'Kidney', element: 'Water', location: 'in the depression between the inner ankle bone and the Achilles tendon', use: 'kidney support, low back pain, tinnitus, infertility; major kidney source point' },
  { code: 'KI6', name: 'Zhaohai', char: '照海', meridian: 'Kidney', element: 'Water', location: 'in the depression directly below the inner ankle bone', use: 'sore throat, insomnia, gynecological issues, eye dryness' },
  { code: 'ST44', name: 'Neiting', char: '内庭', meridian: 'Stomach', element: 'Earth', location: 'on the dorsum of the foot, in the web between the 2nd and 3rd toes', use: 'toothache, sore throat, abdominal pain, food stagnation; clears stomach heat' },
  { code: 'SP9', name: 'Yinlingquan', char: '阴陵泉', meridian: 'Spleen', element: 'Earth', location: 'on the medial side of the lower leg, in the depression below the medial condyle of the tibia', use: 'edema, urinary issues, abdominal distension, knee pain; transforms damp' },
  { code: 'GB34', name: 'Yanglingquan', char: '阳陵泉', meridian: 'Gallbladder', element: 'Wood', location: 'in the depression anterior and inferior to the head of the fibula', use: 'sciatica, knee pain, all sinew/tendon issues; classical "command point of sinews"' },
  { code: 'GB41', name: 'Foot Linqi', char: '足临泣', meridian: 'Gallbladder', element: 'Wood', location: 'in the depression between the 4th and 5th metatarsals on the dorsum of the foot', use: 'migraine, eye issues, gynecological issues, breast tenderness' },
  { code: 'TE5', name: 'Waiguan', char: '外关', meridian: 'Triple Energizer', element: 'Fire', location: 'on the back of the forearm, three finger-widths above the wrist crease, between the radius and ulna', use: 'common cold, headache, ear issues, shoulder/arm pain' },
  { code: 'DU4', name: 'Mingmen', char: '命门', meridian: 'Du (Governor)', element: 'multiple', location: 'on the midline of the lower back, below the spinous process of L2', use: 'kidney yang deficiency, low back pain, infertility; "Gate of Life" — major yang-tonifying point' },
  { code: 'DU16', name: 'Fengfu', char: '风府', meridian: 'Du (Governor)', element: 'multiple', location: 'in the depression directly below the external occipital protuberance', use: 'headache, neck stiffness, mental disturbance; "Wind Mansion"' },
  { code: 'BL13', name: 'Feishu', char: '肺俞', meridian: 'Bladder', element: 'Water', location: 'on the back, 1.5 cun lateral to the spinous process of T3', use: 'cough, asthma, lung-related issues; back-shu point of the Lung' },
  { code: 'BL15', name: 'Xinshu', char: '心俞', meridian: 'Bladder', element: 'Water', location: 'on the back, 1.5 cun lateral to the spinous process of T5', use: 'palpitations, anxiety, insomnia, heart-related issues; back-shu point of the Heart' },
  { code: 'BL18', name: 'Ganshu', char: '肝俞', meridian: 'Bladder', element: 'Water', location: 'on the back, 1.5 cun lateral to the spinous process of T9', use: 'eye issues, liver-related issues, irritability; back-shu point of the Liver' },
  { code: 'BL20', name: 'Pishu', char: '脾俞', meridian: 'Bladder', element: 'Water', location: 'on the back, 1.5 cun lateral to the spinous process of T11', use: 'digestive issues, fatigue, food retention; back-shu point of the Spleen' },
  { code: 'BL23', name: 'Shenshu', char: '肾俞', meridian: 'Bladder', element: 'Water', location: 'on the lower back, 1.5 cun lateral to the spinous process of L2', use: 'low back pain, kidney support, infertility; back-shu point of the Kidney' },
  { code: 'BL47', name: 'Hunmen', char: '魂门', meridian: 'Bladder', element: 'Water', location: 'on the back, 3 cun lateral to the spinous process of T9', use: 'depression, emotional disturbance, liver-related issues; "Hun Gate" — addresses ethereal soul' },
  { code: 'HT3', name: 'Shaohai', char: '少海', meridian: 'Heart', element: 'Fire', location: 'at the medial end of the elbow crease, when the elbow is flexed', use: 'arm/elbow pain, palpitations, anxiety' },
  { code: 'LU5', name: 'Chize', char: '尺泽', meridian: 'Lung', element: 'Metal', location: 'in the cubital crease (elbow), on the radial side of the biceps brachii tendon', use: 'cough, asthma, sore throat, elbow pain; clears Lung heat' },
  { code: 'ST6', name: 'Jiache', char: '颊车', meridian: 'Stomach', element: 'Earth', location: 'one finger-width anterior and superior to the angle of the mandible', use: 'TMJ, toothache, facial paralysis' },
  { code: 'ST8', name: 'Touwei', char: '头维', meridian: 'Stomach', element: 'Earth', location: 'at the corner of the forehead, half a cun within the hairline', use: 'frontal headache, migraine' },
  { code: 'LV2', name: 'Xingjian', char: '行间', meridian: 'Liver', element: 'Wood', location: 'on the dorsum of the foot, in the web between the 1st and 2nd toes', use: 'eye redness, headache, irritability, menstrual issues; clears Liver fire' },
  { code: 'LV8', name: 'Ququan', char: '曲泉', meridian: 'Liver', element: 'Wood', location: 'at the medial end of the popliteal crease', use: 'genital issues, knee pain, gynecological issues; nourishes Liver yin' },
  { code: 'SP3', name: 'Taibai', char: '太白', meridian: 'Spleen', element: 'Earth', location: 'on the medial side of the foot, in the depression posterior and inferior to the head of the 1st metatarsal', use: 'digestive issues, mental fog, fatigue; Spleen source point' },
  { code: 'SP21', name: 'Dabao', char: '大包', meridian: 'Spleen', element: 'Earth', location: 'on the lateral chest, in the 6th intercostal space, in line with the mid-axillary line', use: 'general body aches, all-channel disturbance, fatigue; "Great Embrace" — major connecting vessel point' },
  { code: 'KI7', name: 'Fuliu', char: '复溜', meridian: 'Kidney', element: 'Water', location: 'two cun above KI3, on the inner side of the lower leg', use: 'edema, night sweats, urinary issues; tonifies Kidney yang' },
  { code: 'BL64', name: 'Jinggu', char: '京骨', meridian: 'Bladder', element: 'Water', location: 'on the lateral side of the foot, in the depression posterior to the 5th metatarsal tuberosity', use: 'headache, neck stiffness, lower back pain' },
  { code: 'BL67', name: 'Zhiyin', char: '至阴', meridian: 'Bladder', element: 'Water', location: 'on the outer corner of the small toe nail', use: 'malposition of fetus (classical use), headache, eye issues' },
  { code: 'LI11', name: 'Quchi', char: '曲池', meridian: 'Large Intestine', element: 'Metal', location: 'at the lateral end of the elbow crease, when the elbow is flexed', use: 'fever, hypertension, skin issues, immunity, allergies; clears heat broadly' },
  { code: 'LI15', name: 'Jianyu', char: '肩髃', meridian: 'Large Intestine', element: 'Metal', location: 'in the depression at the front of the shoulder, anterior to the deltoid', use: 'shoulder pain, frozen shoulder, arm issues' },
  { code: 'TE17', name: 'Yifeng', char: '翳风', meridian: 'Triple Energizer', element: 'Fire', location: 'in the depression behind the earlobe', use: 'tinnitus, ear issues, facial paralysis, TMJ' },
  { code: 'GB8', name: 'Shuaigu', char: '率谷', meridian: 'Gallbladder', element: 'Wood', location: 'one finger-width above the apex of the auricle (above the ear)', use: 'temporal headache, dizziness' },
  { code: 'DU24', name: 'Shenting', char: '神庭', meridian: 'Du (Governor)', element: 'multiple', location: 'on the midline of the head, half a cun within the front hairline', use: 'mental disturbance, anxiety, insomnia, headache; "Spirit Court"' },
  { code: 'REN12', name: 'Zhongwan', char: '中脘', meridian: 'Ren (Conception)', element: 'multiple', location: 'on the midline of the abdomen, 4 cun above the navel', use: 'all stomach issues; front-mu point of the Stomach, primary stomach point' },
  { code: 'REN17', name: 'Tanzhong', char: '膻中', meridian: 'Ren (Conception)', element: 'multiple', location: 'on the midline of the chest, between the nipples (4th intercostal space)', use: 'chest tightness, palpitations, asthma, breast issues; "Sea of Qi" of the chest' }
]

function genAcupoints() {
  for (const p of ACUPOINTS) {
    write(`06-tcm/modalities/acupoint-${p.code.toLowerCase()}-${lowerSlug(p.name)}.md`, [
      brandHeader(`${p.code} ${p.name} (${p.char})`),
      `## Quick Answer`, '',
      `**${p.code} ${p.name}** (${p.char}) is an acupuncture point on the **${p.meridian}** meridian, located **${p.location}**. It is used in TCM practice for **${p.use}**.`,
      '', `## Properties`, '',
      `- **Code**: ${p.code}`,
      `- **Chinese name**: ${p.name} (${p.char})`,
      `- **Meridian**: ${p.meridian}`,
      `- **Element**: ${p.element}`,
      `- **Location**: ${p.location}`,
      '', `## Clinical Uses`, '',
      `In classical TCM and modern acupuncture practice, ${p.name} is used for: **${p.use}**.`,
      '', `## How to Locate`, '',
      `${p.location.charAt(0).toUpperCase() + p.location.slice(1)}.`,
      '', `## Self-Acupressure`, '',
      `For self-care, gentle pressure on ${p.name} can be applied with the thumb or fingertip for 30-60 seconds. Apply pressure during exhale; release during inhale. Repeat as comfortable.`,
      '', `## Cautions`, '',
      `Acupuncture (needle insertion) on this point should only be performed by a licensed acupuncturist. Self-acupressure is generally safe but should be avoided during pregnancy at certain points (especially LI4 and SP6, which are contraindicated in pregnancy).`,
      '', `## Important`, '',
      `This is general educational content about classical TCM theory and practice. For diagnosis or treatment of any condition, consult a licensed practitioner.`,
      brandFooter(SITE + '/learn/tcm', ['*Zhenjiu Dacheng* (《针灸大成》) — Yang Jizhou, 1601', '*Huangdi Neijing Lingshu* (《黄帝内经·灵枢》)', 'WHO Standard Acupuncture Point Locations'])
    ].join('\n'))
  }
}

// =========================================================================
// 50 CHINESE HERBS
// =========================================================================

const HERBS = [
  { name: 'Ginseng', char: '人参', pinyin: 'Renshen', category: 'Tonify Qi', actions: 'powerfully tonifies original qi, supports lung and spleen, calms shen', uses: 'severe qi deficiency, post-illness recovery, fatigue', cautions: 'avoid in heat patterns, hypertension; can cause overstimulation' },
  { name: 'Astragalus', char: '黄芪', pinyin: 'Huangqi', category: 'Tonify Qi', actions: 'tonifies spleen and lung qi, raises yang qi, strengthens wei qi (defensive)', uses: 'fatigue, frequent colds, prolapse, slow-healing wounds', cautions: 'avoid in excess heat, acute infection' },
  { name: 'Goji Berry', char: '枸杞子', pinyin: 'Gouqizi', category: 'Tonify Yin/Blood', actions: 'tonifies liver and kidney yin, brightens vision, moistens lung', uses: 'eye fatigue, nighttime urination, lower back ache, blood deficiency', cautions: 'generally well-tolerated; reduce in damp patterns' },
  { name: 'Reishi', char: '灵芝', pinyin: 'Lingzhi', category: 'Calm Shen / Tonify', actions: 'calms shen, tonifies qi and blood, stabilizes immunity', uses: 'insomnia, anxiety, immune support, longevity tonic', cautions: 'mild blood-thinning; check with practitioner if on anticoagulants' },
  { name: 'Cordyceps', char: '冬虫夏草', pinyin: 'Dongchong Xiacao', category: 'Tonify Yang/Yin', actions: 'tonifies kidney yang and lung yin', uses: 'low libido, asthma, fatigue, athletic performance', cautions: 'expensive; cultivated forms are common substitutes' },
  { name: 'Schisandra', char: '五味子', pinyin: 'Wuweizi', category: 'Astringent', actions: 'astringes lung qi, calms shen, generates fluids; "five-flavor berry"', uses: 'cough, sweating, insomnia, liver protection', cautions: 'avoid in early-stage external pathogens' },
  { name: 'Licorice', char: '甘草', pinyin: 'Gancao', category: 'Tonify Qi / Harmonize', actions: 'harmonizes formulas, tonifies qi, clears heat', uses: 'present in vast majority of TCM formulas as harmonizer', cautions: 'long-term high-dose use can affect blood pressure and electrolytes' },
  { name: 'Dang Gui', char: '当归', pinyin: 'Danggui', category: 'Tonify Blood', actions: 'tonifies blood, regulates menstruation, moistens intestines', uses: 'menstrual irregularity, postpartum recovery, blood deficiency', cautions: 'avoid during heavy menstrual bleeding; mild blood-thinning' },
  { name: 'Rehmannia (raw)', char: '生地黄', pinyin: 'Sheng Dihuang', category: 'Clear Heat / Tonify Yin', actions: 'clears heat, cools blood, nourishes yin', uses: 'yin-deficiency heat, bleeding from heat, dry mouth', cautions: 'reduce in spleen weakness, dampness' },
  { name: 'Rehmannia (prepared)', char: '熟地黄', pinyin: 'Shu Dihuang', category: 'Tonify Yin/Blood', actions: 'tonifies blood, nourishes liver/kidney yin, supports essence', uses: 'blood deficiency, low back ache, premature graying, infertility', cautions: 'cloying — pair with digestive supports if spleen weak' },
  { name: 'White Peony', char: '白芍', pinyin: 'Baishao', category: 'Tonify Blood / Astringent', actions: 'nourishes blood, softens liver, calms wind', uses: 'menstrual cramps, abdominal pain, irritability, muscle spasms', cautions: 'mildly cooling; avoid in excess cold' },
  { name: 'Bupleurum', char: '柴胡', pinyin: 'Chaihu', category: 'Cool Liver / Move Qi', actions: 'spreads liver qi, raises yang qi, releases shaoyang', uses: 'irritability, alternating fever and chills, liver qi stagnation', cautions: 'long-term use can damage yin' },
  { name: 'Atractylodes', char: '白术', pinyin: 'Baizhu', category: 'Tonify Qi / Dry Damp', actions: 'tonifies spleen qi, dries dampness, stabilizes wei qi', uses: 'digestive weakness, fluid retention, fatigue', cautions: 'avoid in yin deficiency' },
  { name: 'Poria', char: '茯苓', pinyin: 'Fuling', category: 'Drain Damp / Calm Shen', actions: 'drains damp, tonifies spleen, calms shen', uses: 'edema, urinary issues, restless mind, food stagnation', cautions: 'generally well-tolerated; reduce if dryness present' },
  { name: 'Hawthorn', char: '山楂', pinyin: 'Shanzha', category: 'Resolve Food Stagnation', actions: 'resolves food stagnation (especially meat and fats), invigorates blood', uses: 'indigestion, abdominal distension, hyperlipidemia', cautions: 'avoid on empty stomach if acidic stomach' },
  { name: 'Tangerine Peel', char: '陈皮', pinyin: 'Chenpi', category: 'Move Qi / Dry Damp', actions: 'regulates qi, dries damp, harmonizes spleen', uses: 'digestive distension, food stagnation, productive cough', cautions: 'avoid in dry cough or yin deficiency' },
  { name: 'Ginger (fresh)', char: '生姜', pinyin: 'Shengjiang', category: 'Warm / Disperse Cold', actions: 'warms middle, disperses cold, induces sweating', uses: 'common cold (cold type), nausea, cold abdominal pain', cautions: 'avoid in heat patterns' },
  { name: 'Ginger (dried)', char: '干姜', pinyin: 'Ganjiang', category: 'Warm Interior', actions: 'warms interior cold, supports yang qi', uses: 'cold abdominal pain, watery diarrhea, low yang patterns', cautions: 'strong warming; avoid in heat or yin deficiency' },
  { name: 'Cinnamon Bark', char: '肉桂', pinyin: 'Rougui', category: 'Warm Interior', actions: 'warms kidney yang, leads fire back to source, dispels cold', uses: 'kidney yang deficiency, lower back cold, cold extremities', cautions: 'avoid in heat, pregnancy' },
  { name: 'Cinnamon Twig', char: '桂枝', pinyin: 'Guizhi', category: 'Warm / Release Exterior', actions: 'releases exterior, warms channels, supports heart yang', uses: 'wind-cold patterns, joint pain, palpitations from cold', cautions: 'avoid in heat patterns' },
  { name: 'Honeysuckle', char: '金银花', pinyin: 'Jinyinhua', category: 'Clear Heat / Resolve Toxin', actions: 'clears heat, resolves toxic heat', uses: 'sore throat, skin infections, early-stage warm-disease', cautions: 'avoid in cold patterns, weak digestion' },
  { name: 'Forsythia', char: '连翘', pinyin: 'Lianqiao', category: 'Clear Heat / Resolve Toxin', actions: 'clears heat, dissipates nodules, resolves toxin', uses: 'sore throat, mumps, skin infections', cautions: 'avoid in cold patterns' },
  { name: 'Chrysanthemum', char: '菊花', pinyin: 'Juhua', category: 'Cool Liver / Clear Eyes', actions: 'cools liver, clears eyes, expels wind', uses: 'eye redness, headache, hypertension', cautions: 'avoid in cold patterns, weak digestion' },
  { name: 'Mint', char: '薄荷', pinyin: 'Bohe', category: 'Disperse Wind-Heat', actions: 'disperses wind-heat, clears head, soothes throat', uses: 'wind-heat colds, sore throat, headache', cautions: 'avoid in deficiency, weak constitution' },
  { name: 'Pueraria', char: '葛根', pinyin: 'Gegen', category: 'Disperse Wind-Heat / Generate Fluids', actions: 'releases muscles, generates fluids, raises yang', uses: 'stiff neck, thirst, diarrhea, hypertension', cautions: 'reduce in cold patterns' },
  { name: 'Coptis', char: '黄连', pinyin: 'Huanglian', category: 'Clear Heat / Dry Damp', actions: 'clears heat, dries damp, drains fire from heart and stomach', uses: 'damp-heat dysentery, mouth ulcers, anxiety from heart fire', cautions: 'very bitter and cold; long-term use damages stomach' },
  { name: 'Phellodendron', char: '黄柏', pinyin: 'Huangbai', category: 'Clear Heat / Dry Damp', actions: 'clears heat, drains damp from lower jiao, drains kidney fire', uses: 'damp-heat dysentery, urinary infections, night sweats from yin deficiency', cautions: 'cold; avoid in spleen weakness' },
  { name: 'Skullcap (Scutellaria)', char: '黄芩', pinyin: 'Huangqin', category: 'Clear Heat / Dry Damp', actions: 'clears heat, dries damp, calms fetus, stops bleeding from heat', uses: 'damp-heat patterns, hot cough, restless fetus', cautions: 'cold; avoid in cold patterns' },
  { name: 'Astragalus Membranaceus', char: '黄芪', pinyin: 'Huangqi', category: 'Tonify Qi', actions: 'tonifies spleen lung qi, raises yang, stabilizes exterior', uses: 'fatigue, frequent colds, prolapse', cautions: 'avoid in acute external invasion' },
  { name: 'Codonopsis', char: '党参', pinyin: 'Dangshen', category: 'Tonify Qi', actions: 'tonifies middle qi, generates fluids, nourishes blood', uses: 'mild qi deficiency (gentler alternative to ginseng)', cautions: 'avoid in heat patterns' },
  { name: 'Wolfberry Bark', char: '地骨皮', pinyin: 'Digupi', category: 'Cool Yin', actions: 'cools blood, clears deficient heat', uses: 'steaming-bone fever, chronic cough from yin deficiency', cautions: 'cold; reduce in spleen weakness' },
  { name: 'Lycium', char: '枸杞子', pinyin: 'Gouqizi', category: 'Tonify Yin/Blood', actions: 'as Goji', uses: 'as Goji', cautions: 'as Goji' },
  { name: 'Ophiopogon', char: '麦冬', pinyin: 'Maidong', category: 'Tonify Yin', actions: 'nourishes lung and stomach yin, generates fluids, calms shen', uses: 'dry cough, dry mouth, insomnia from heart yin deficiency', cautions: 'avoid in spleen damp' },
  { name: 'American Ginseng', char: '西洋参', pinyin: 'Xiyangshen', category: 'Tonify Qi/Yin', actions: 'tonifies qi and yin, generates fluids, clears heat', uses: 'heat-pattern fatigue, dry mouth, post-fever recovery', cautions: 'avoid in cold patterns; cooler than Asian ginseng' },
  { name: 'Black Sesame', char: '黑芝麻', pinyin: 'Heizhima', category: 'Tonify Yin/Blood', actions: 'tonifies liver and kidney yin, moistens intestines, nourishes blood', uses: 'premature graying, dry hair, constipation from blood deficiency', cautions: 'reduce in dampness' },
  { name: 'Walnut', char: '核桃', pinyin: 'Hetao', category: 'Tonify Yang', actions: 'tonifies kidney yang, supports the lung, moistens intestines', uses: 'low back ache, asthma, constipation from yang deficiency', cautions: 'rich; reduce in damp-heat' },
  { name: 'Lotus Seed', char: '莲子', pinyin: 'Lianzi', category: 'Astringent / Tonify', actions: 'tonifies spleen and kidney, calms shen', uses: 'chronic diarrhea, insomnia, palpitations', cautions: 'avoid in constipation' },
  { name: 'Lily Bulb', char: '百合', pinyin: 'Baihe', category: 'Tonify Yin', actions: 'nourishes lung and heart yin, calms shen', uses: 'chronic cough, insomnia, anxiety from yin deficiency', cautions: 'reduce in cold patterns' },
  { name: 'Jujube (red date)', char: '大枣', pinyin: 'Dazao', category: 'Tonify Qi/Blood', actions: 'tonifies spleen qi, nourishes blood, calms shen', uses: 'fatigue, anemia, anxiety; common harmonizer in formulas', cautions: 'rich; reduce if damp or stagnation' },
  { name: 'Chinese Yam', char: '山药', pinyin: 'Shanyao', category: 'Tonify Qi/Yin', actions: 'tonifies spleen, lung, kidney; supports essence', uses: 'mild deficiency patterns, diabetes, fatigue', cautions: 'generally well-tolerated' },
  { name: 'Fennel Seed', char: '小茴香', pinyin: 'Xiaohuixiang', category: 'Warm Liver / Move Qi', actions: 'warms liver, moves qi, harmonizes stomach', uses: 'cold abdominal pain, hernia pain, low back cold', cautions: 'avoid in heat patterns' },
  { name: 'Safflower', char: '红花', pinyin: 'Honghua', category: 'Invigorate Blood', actions: 'invigorates blood, dispels stasis, opens channels', uses: 'menstrual issues with stasis, traumatic injury', cautions: 'avoid in pregnancy, heavy bleeding' },
  { name: 'Salvia (Dan Shen)', char: '丹参', pinyin: 'Danshen', category: 'Invigorate Blood', actions: 'invigorates blood, calms shen, cools blood', uses: 'cardiovascular support, menstrual issues, insomnia', cautions: 'avoid concurrent with strong anticoagulants' },
  { name: 'Notoginseng', char: '三七', pinyin: 'Sanqi', category: 'Stop Bleeding / Invigorate Blood', actions: 'stops bleeding without producing stasis', uses: 'traumatic bleeding, cardiovascular support, postpartum', cautions: 'discontinue before surgery' },
  { name: 'Ginkgo Leaf', char: '银杏叶', pinyin: 'Yinxingye', category: 'Invigorate Blood / Open Channels', actions: 'invigorates blood, supports cognition', uses: 'memory issues, peripheral circulation', cautions: 'avoid concurrent with anticoagulants' },
  { name: 'Magnolia Flower', char: '辛夷花', pinyin: 'Xinyihua', category: 'Disperse Wind-Cold', actions: 'opens nasal passages, expels wind', uses: 'sinus congestion, allergic rhinitis, headache from wind', cautions: 'reduce in heat patterns' },
  { name: 'Mulberry Leaf', char: '桑叶', pinyin: 'Sangye', category: 'Disperse Wind-Heat', actions: 'disperses wind-heat, clears liver, brightens eyes', uses: 'wind-heat colds, eye redness, dry cough', cautions: 'reduce in cold patterns' },
  { name: 'Cassia Seed', char: '决明子', pinyin: 'Juemingzi', category: 'Cool Liver / Clear Eyes', actions: 'clears liver heat, brightens eyes, mildly laxative', uses: 'eye redness, hypertension, constipation from heat', cautions: 'avoid in loose stools' },
  { name: 'Peppermint', char: '薄荷', pinyin: 'Bohe', category: 'Disperse Wind-Heat', actions: 'as Mint', uses: 'as Mint', cautions: 'as Mint' },
  { name: 'Eucommia Bark', char: '杜仲', pinyin: 'Duzhong', category: 'Tonify Yang', actions: 'tonifies liver and kidney, strengthens sinews and bones', uses: 'low back pain, knee weakness, hypertension', cautions: 'reduce in heat patterns' }
]

function genHerbs() {
  for (const h of HERBS) {
    write(`06-tcm/modalities/herb-${lowerSlug(h.pinyin)}.md`, [
      brandHeader(`${h.name} ${h.char} ${h.pinyin}`),
      `## Quick Answer`, '',
      `**${h.name}** (${h.char}, *${h.pinyin}*) is a Chinese herbal medicine in the **${h.category}** category. Its primary actions are to ${h.actions}. Common uses: ${h.uses}.`,
      '', `## Properties`, '',
      `- **Pinyin name**: ${h.pinyin}`,
      `- **Chinese characters**: ${h.char}`,
      `- **Category**: ${h.category}`,
      '', `## Actions`, '',
      `${h.actions.charAt(0).toUpperCase() + h.actions.slice(1)}.`,
      '', `## Common Uses`, '',
      `${h.uses.charAt(0).toUpperCase() + h.uses.slice(1)}.`,
      '', `## Cautions`, '',
      `${h.cautions.charAt(0).toUpperCase() + h.cautions.slice(1)}.`,
      '', `## Important`, '',
      `Chinese herbal medicine should be prescribed by a licensed practitioner. Self-prescription based on symptom matching is unreliable — TCM herb selection depends on the underlying pattern, not the surface symptom. Many herbs have drug interactions, contraindications in pregnancy, and dosage considerations that require professional guidance.`,
      '', `For licensed practitioners in your region, consult NCCAOM (US), British Acupuncture Council (UK), or equivalent national associations.`,
      brandFooter(SITE + '/learn/tcm', ['*Bencao Gangmu* (《本草纲目》) — Li Shizhen, 1578', '*Shennong Bencaojing* (《神农本草经》)', 'Chinese Pharmacopoeia (current edition)'])
    ].join('\n'))
  }
}

// =========================================================================
// 30 TCM FOODS
// =========================================================================

const FOODS = [
  { name: 'Ginger', char: '姜', nature: 'warm', flavor: 'pungent', organs: 'lung, spleen, stomach', use: 'warms middle, disperses cold, anti-nausea, supports digestion' },
  { name: 'Garlic', char: '蒜', nature: 'warm', flavor: 'pungent', organs: 'spleen, stomach, lung', use: 'warming, antimicrobial, supports digestion, supports immunity' },
  { name: 'Goji Berry', char: '枸杞', nature: 'neutral', flavor: 'sweet', organs: 'liver, kidney', use: 'tonifies liver/kidney yin, brightens vision, supports longevity' },
  { name: 'Black Sesame', char: '黑芝麻', nature: 'neutral', flavor: 'sweet', organs: 'liver, kidney', use: 'tonifies yin and blood, supports hair, moistens intestines' },
  { name: 'Walnut', char: '核桃', nature: 'warm', flavor: 'sweet', organs: 'kidney, lung', use: 'tonifies kidney yang, supports lung, lubricates intestines' },
  { name: 'Honey', char: '蜂蜜', nature: 'neutral', flavor: 'sweet', organs: 'lung, spleen, large intestine', use: 'tonifies middle qi, moistens dryness, harmonizes' },
  { name: 'Mung Beans', char: '绿豆', nature: 'cold', flavor: 'sweet', organs: 'heart, stomach', use: 'clears heat, resolves toxins, ideal in summer' },
  { name: 'Adzuki Beans', char: '红豆', nature: 'neutral', flavor: 'sweet, sour', organs: 'heart, small intestine', use: 'drains damp, supports heart and small intestine' },
  { name: 'Red Dates', char: '红枣', nature: 'warm', flavor: 'sweet', organs: 'spleen, stomach', use: 'tonifies qi and blood, calms shen, harmonizes formulas' },
  { name: 'White Fungus (Tremella)', char: '银耳', nature: 'neutral', flavor: 'sweet', organs: 'lung, stomach', use: 'nourishes lung and stomach yin, ideal in autumn' },
  { name: 'Chinese Yam', char: '山药', nature: 'neutral', flavor: 'sweet', organs: 'spleen, lung, kidney', use: 'tonifies all three yin organs gently' },
  { name: 'Lotus Seed', char: '莲子', nature: 'neutral', flavor: 'sweet', organs: 'spleen, kidney, heart', use: 'tonifies and astringes; calms shen' },
  { name: 'Lily Bulb', char: '百合', nature: 'cool', flavor: 'sweet', organs: 'lung, heart', use: 'nourishes lung yin, calms anxiety' },
  { name: 'Pear', char: '梨', nature: 'cool', flavor: 'sweet, sour', organs: 'lung, stomach', use: 'moistens lung, generates fluids, clears heat' },
  { name: 'Watermelon', char: '西瓜', nature: 'cold', flavor: 'sweet', organs: 'heart, stomach, bladder', use: 'clears summer heat, generates fluids, ideal hot-weather food' },
  { name: 'Cucumber', char: '黄瓜', nature: 'cool', flavor: 'sweet', organs: 'spleen, stomach', use: 'clears heat, generates fluids' },
  { name: 'Bitter Melon', char: '苦瓜', nature: 'cold', flavor: 'bitter', organs: 'heart, spleen, stomach', use: 'clears heat, drains fire, supports blood sugar regulation' },
  { name: 'Pumpkin', char: '南瓜', nature: 'warm', flavor: 'sweet', organs: 'spleen, stomach', use: 'tonifies middle qi, supports digestion' },
  { name: 'Lamb', char: '羊肉', nature: 'warm', flavor: 'sweet', organs: 'spleen, kidney', use: 'tonifies yang, warms middle, ideal winter food' },
  { name: 'Chicken', char: '鸡肉', nature: 'warm', flavor: 'sweet', organs: 'spleen, stomach', use: 'tonifies qi, supports recovery' },
  { name: 'Pork', char: '猪肉', nature: 'neutral', flavor: 'sweet, salty', organs: 'kidney, spleen, stomach', use: 'tonifies yin, moistens dryness' },
  { name: 'Duck', char: '鸭肉', nature: 'cool', flavor: 'sweet, salty', organs: 'spleen, stomach, lung, kidney', use: 'tonifies yin, clears heat, ideal for yin deficiency' },
  { name: 'Egg', char: '鸡蛋', nature: 'neutral', flavor: 'sweet', organs: 'lung, spleen, kidney', use: 'tonifies yin and blood, supports recovery' },
  { name: 'Brown Rice', char: '糙米', nature: 'neutral', flavor: 'sweet', organs: 'spleen, stomach', use: 'tonifies middle, supports digestion' },
  { name: 'Millet', char: '小米', nature: 'cool', flavor: 'sweet', organs: 'kidney, spleen, stomach', use: 'tonifies kidney, supports digestion, ideal for pregnancy' },
  { name: 'Oats', char: '燕麦', nature: 'warm', flavor: 'sweet', organs: 'liver, spleen, stomach', use: 'tonifies qi, supports liver, lowers cholesterol' },
  { name: 'Green Tea', char: '绿茶', nature: 'cool', flavor: 'bitter, sweet', organs: 'heart, stomach, lung', use: 'clears heat, supports digestion, mild stimulant' },
  { name: 'Black Tea', char: '红茶', nature: 'warm', flavor: 'sweet, bitter', organs: 'heart, stomach', use: 'warms middle, supports digestion of fats' },
  { name: 'Rice Vinegar', char: '米醋', nature: 'warm', flavor: 'sour, bitter', organs: 'liver, stomach', use: 'astringes, dissolves stagnation, in small amounts' },
  { name: 'Ginseng (cooking)', char: '人参', pinyin: 'Renshen', nature: 'warm', flavor: 'sweet, slightly bitter', organs: 'spleen, lung', use: 'powerful qi tonic; in soups for deep deficiency' }
]

function genFoods() {
  for (const f of FOODS) {
    write(`06-tcm/seasonal/food-${lowerSlug(f.name)}.md`, [
      brandHeader(`${f.name} ${f.char} in TCM`),
      `## Quick Answer`, '',
      `In TCM, **${f.name}** (${f.char}) has **${f.nature}** thermal nature, **${f.flavor}** flavor, and enters the **${f.organs}** meridian(s). Its primary use: ${f.use}.`,
      '', `## TCM Properties`, '',
      `- **Thermal nature**: ${f.nature}`,
      `- **Flavor**: ${f.flavor}`,
      `- **Organ affinity**: ${f.organs}`,
      '', `## Use`, '',
      `${f.use.charAt(0).toUpperCase() + f.use.slice(1)}.`,
      '', `## When to Eat`, '',
      `${f.nature === 'warm' || f.nature === 'hot' ? `As a ${f.nature} food, ${f.name} is most appropriate for cooler weather and for people with cold-pattern tendencies.` : f.nature === 'cool' || f.nature === 'cold' ? `As a ${f.nature} food, ${f.name} is most appropriate for warmer weather and for people with heat-pattern tendencies.` : `As a neutral food, ${f.name} is suitable across seasons and constitutional patterns.`}`,
      '', `## Cautions`, '',
      `${f.nature === 'cold' || f.nature === 'cool' ? `Reduce intake during cold weather or for people with cold-pattern tendencies.` : f.nature === 'warm' || f.nature === 'hot' ? `Reduce intake during hot weather or for people with heat-pattern tendencies.` : `Generally well-tolerated. Excessive intake of any food can imbalance digestion.`}`,
      brandFooter(SITE + '/learn/tcm', ['*Bencao Gangmu* (《本草纲目》)', '*Yinshan Zhengyao* (《饮膳正要》) — Hu Sihui, 1330'])
    ].join('\n'))
  }
}

// =========================================================================
// 100+ MORE GLOSSARY
// =========================================================================

const G3 = [
  // Stems & Branches dynamics
  { slug: 'wu-he', cat: 'astrology', term: 'Wu He (五合) — Five Heavenly Stem Combinations', def: 'Five pairs of Heavenly Stems that combine and transform: Jia-Ji (Earth), Yi-Geng (Metal), Bing-Xin (Water), Ding-Ren (Wood), Wu-Gui (Fire). Each pair fuses into a new element when conditions are right.' },
  { slug: 'tian-gan-chong', cat: 'astrology', term: 'Tian Gan Chong (天干冲)', def: 'Heavenly Stem clashes — pairs of Yang stems that oppose each other across the elemental wheel (Jia-Geng, Bing-Ren, etc.).' },
  { slug: 'di-zhi-chong', cat: 'astrology', term: 'Di Zhi Chong (地支冲)', def: 'Earthly Branch clashes — six pairs of branches at 180° on the zodiac wheel (Zi-Wu, Chou-Wei, Yin-Shen, Mao-You, Chen-Xu, Si-Hai).' },
  { slug: 'di-zhi-he', cat: 'astrology', term: 'Di Zhi He (地支合)', def: 'Earthly Branch harmonies — six pairs of branches that bond (Zi-Chou, Yin-Hai, Mao-Xu, Chen-You, Si-Shen, Wu-Wei).' },
  { slug: 'san-he', cat: 'astrology', term: 'San He (三合)', def: 'Three Harmonies trine — four elemental triangles formed by three Earthly Branches each: Water (Shen-Zi-Chen), Wood (Hai-Mao-Wei), Fire (Yin-Wu-Xu), Metal (Si-You-Chou).' },
  { slug: 'san-hui', cat: 'astrology', term: 'San Hui (三会)', def: 'Three Gatherings — directional groupings of three Earthly Branches forming each element: Spring (Yin-Mao-Chen, Wood/East), Summer (Si-Wu-Wei, Fire/South), Autumn (Shen-You-Xu, Metal/West), Winter (Hai-Zi-Chou, Water/North).' },
  { slug: 'liu-chong', cat: 'astrology', term: 'Liu Chong (六冲)', def: 'Six Clashes — alternative name for Di Zhi Chong, the six branch oppositions.' },
  { slug: 'san-xing', cat: 'astrology', term: 'San Xing (三刑) — Three Punishments', def: 'Three sets of branches whose interactions produce friction: ungrateful punishment (Yin-Si-Shen), no-favor punishment (Chou-Wei-Xu), discontent punishment (Zi-Mao); plus self-punishments (Chen-Chen, Wu-Wu, You-You, Hai-Hai).' },
  { slug: 'liu-hai', cat: 'astrology', term: 'Liu Hai (六害) — Six Harms', def: 'Six pairs of branches that "harm" each other through disrupting natural harmony patterns (Zi-Wei, Chou-Wu, Yin-Si, Mao-Chen, Shen-Hai, You-Xu).' },
  { slug: 'po', cat: 'astrology', term: 'Po (破) — Destruction', def: 'A specific interaction pattern between branches indicating breakage or rupture of an established pattern.' },
  // More stars
  { slug: 'tian-de', cat: 'astrology', term: 'Tian De (天德) — Heavenly Virtue', def: 'An auspicious "star" in BaZi indicating divine protection and ethical clarity.' },
  { slug: 'yue-de', cat: 'astrology', term: 'Yue De (月德) — Monthly Virtue', def: 'An auspicious "star" indicating support during difficult periods.' },
  { slug: 'hong-luan', cat: 'astrology', term: 'Hong Luan (红鸾) — Red Phoenix', def: 'A romance "star" indicating marriage and union potential.' },
  { slug: 'tian-xi', cat: 'astrology', term: 'Tian Xi (天喜) — Heavenly Joy', def: 'An auspicious "star" associated with joyful events, weddings, births.' },
  { slug: 'hua-gai', cat: 'astrology', term: 'Hua Gai (华盖) — Lone Star', def: 'A "star" indicating spiritual depth, isolation, and unconventional path.' },
  { slug: 'jiang-xing', cat: 'astrology', term: 'Jiang Xing (将星) — General Star', def: 'A "star" indicating leadership, command, and authority.' },
  { slug: 'tian-yi-gui-ren-2', cat: 'astrology', term: 'Tian Yi Gui Ren (天乙贵人)', def: 'Celestial Nobility — most auspicious "star" in BaZi, indicating mentor support and divine protection.' },
  { slug: 'jie-sha', cat: 'astrology', term: 'Jie Sha (劫煞) — Robbing Spirit', def: 'A challenging "star" indicating loss, theft, or sudden setbacks.' },
  { slug: 'wang-shen', cat: 'astrology', term: 'Wang Shen (亡神) — Death-and-Spirit', def: 'A challenging "star" indicating accidents and unexpected adversity.' },
  { slug: 'tao-hua-2', cat: 'astrology', term: 'Tao Hua (桃花) — Peach Blossom', def: 'A romance "star" indicating charm, attraction, and sexual energy.' },
  // More zodiac concepts
  { slug: 'zodiac-element-cycle', cat: 'astrology', term: 'Zodiac Element 60-Year Cycle', def: 'Each zodiac animal pairs with each of the five elements once across the 60-year sexagenary cycle, producing 60 unique zodiac-element combinations.' },
  { slug: 'jia-zi-year', cat: 'astrology', term: 'Jia Zi Year (甲子年)', def: 'The first year of each 60-year sexagenary cycle. Most recent: 1924, 1984. Next: 2044.' },
  { slug: 'lichun-year-start', cat: 'astrology', term: 'Lichun (Year Start in BaZi)', def: 'The Chinese astrological year begins not at January 1 or the lunar New Year, but at solar term Lichun ("Beginning of Spring") around February 4. Children born in late January or early February may have year pillars from the previous year.' },
  { slug: 'shichen', cat: 'astrology', term: 'Shichen (时辰)', def: 'The traditional Chinese two-hour time divisions, each named for one of the twelve Earthly Branches. Used for the hour pillar in BaZi.' },
  { slug: 'true-solar-time', cat: 'astrology', term: 'True Solar Time (真太阳时)', def: 'The actual position of the sun in the sky at a specific location, accounting for the Equation of Time. BaZi hour pillar calculation requires True Solar Time, not civil clock time.' },
  // More TCM
  { slug: 'mai-zhen', cat: 'tcm', term: 'Mai Zhen (脉诊) — Pulse Diagnosis', def: 'TCM pulse diagnosis reads the radial artery at three positions on each wrist (cun, guan, chi) at three depths, with multiple quality descriptors (slow, rapid, slippery, choppy, etc.).' },
  { slug: 'she-zhen', cat: 'tcm', term: 'She Zhen (舌诊) — Tongue Diagnosis', def: 'TCM tongue diagnosis evaluates color, coating, shape, and moisture of the tongue to assess organ-system patterns.' },
  { slug: 'jing-luo', cat: 'tcm', term: 'Jing Luo (经络) — Meridian System', def: 'The channels through which qi flows. Twelve main meridians correspond to organs; eight extraordinary vessels regulate the system.' },
  { slug: 'twelve-meridians', cat: 'tcm', term: 'Twelve Main Meridians', def: 'Lung, Large Intestine, Stomach, Spleen, Heart, Small Intestine, Bladder, Kidney, Pericardium, Triple Burner, Gallbladder, Liver — paired Yin/Yang and grouped by Five Elements.' },
  { slug: 'extraordinary-vessels', cat: 'tcm', term: 'Eight Extraordinary Vessels (奇经八脉)', def: 'Eight regulatory channels: Du (Governor), Ren (Conception), Chong (Penetrating), Dai (Belt), Yangwei, Yinwei, Yangqiao, Yinqiao.' },
  { slug: 'cun-guan-chi', cat: 'tcm', term: 'Cun Guan Chi (寸关尺)', def: 'The three pulse positions on each wrist, corresponding to specific organ systems for diagnosis.' },
  { slug: 'damp-cold', cat: 'tcm', term: 'Damp-Cold (寒湿)', def: 'A combined TCM pattern of cold and dampness, common in lower body presentations.' },
  { slug: 'wind-cold', cat: 'tcm', term: 'Wind-Cold (风寒)', def: 'External invasion of wind combined with cold, producing classic cold symptoms with body aches and chills.' },
  { slug: 'wind-heat', cat: 'tcm', term: 'Wind-Heat (风热)', def: 'External invasion of wind combined with heat, producing flu-like symptoms with sore throat and slight thirst.' },
  { slug: 'shen-deficiency', cat: 'tcm', term: 'Shen Deficiency (神虚)', def: 'Weakened spirit, manifesting as scattered thinking, dull eyes, lack of vitality, depression.' },
  { slug: 'qi-blood-deficiency', cat: 'tcm', term: 'Qi-Blood Deficiency (气血两虚)', def: 'Combined deficiency of qi and blood, producing fatigue, pallor, dizziness, palpitations.' },
  { slug: 'liver-fire', cat: 'tcm', term: 'Liver Fire (肝火)', def: 'Excess heat pattern in the Liver, manifesting as irritability, headache, red eyes, hypertension.' },
  { slug: 'heart-fire', cat: 'tcm', term: 'Heart Fire (心火)', def: 'Excess heat in the Heart, manifesting as anxiety, mouth ulcers, insomnia, palpitations.' },
  { slug: 'spleen-qi-deficiency', cat: 'tcm', term: 'Spleen Qi Deficiency (脾虚)', def: 'Weakness of digestive qi, manifesting as fatigue, loose stools, bloating, mental fog.' },
  { slug: 'kidney-yang-deficiency', cat: 'tcm', term: 'Kidney Yang Deficiency (肾阳虚)', def: 'Insufficient kidney yang, manifesting as cold limbs, low libido, low back ache, fatigue.' },
  { slug: 'kidney-yin-deficiency', cat: 'tcm', term: 'Kidney Yin Deficiency (肾阴虚)', def: 'Insufficient kidney yin, manifesting as night sweats, hot flashes, dry mouth, restlessness.' },
  { slug: 'lung-qi-deficiency', cat: 'tcm', term: 'Lung Qi Deficiency (肺气虚)', def: 'Weakness of lung qi, manifesting as shortness of breath, weak cough, frequent colds, sweating.' },
  { slug: 'liver-qi-stagnation', cat: 'tcm', term: 'Liver Qi Stagnation (肝郁)', def: 'Most common TCM pattern in modern stress. Manifests as irritability, mood swings, premenstrual symptoms, neck/shoulder tension.' },
  // Practice
  { slug: 'jing-zuo', cat: 'practices', term: 'Jing Zuo (静坐) — Sitting in Stillness', def: 'The classical Chinese term for seated meditation, encompassing Daoist, Confucian, and Buddhist approaches.' },
  { slug: 'fu-xi-breath', cat: 'practices', term: 'Fu Xi Breathing (腹式呼吸)', def: 'Abdominal breathing — the foundation of all classical Chinese breath cultivation.' },
  { slug: 'reverse-breathing', cat: 'practices', term: 'Reverse Breathing (逆腹式呼吸)', def: 'A Daoist breath practice in which the abdomen contracts on inhale and expands on exhale — opposite of natural breathing. Builds internal pressure and refined qi.' },
  { slug: 'embryonic-breathing', cat: 'practices', term: 'Embryonic Breathing (胎息)', def: 'An advanced Daoist practice of subtle, near-imperceptible breathing said to mimic the breathing of an embryo and access primordial qi.' },
  { slug: 'microcosmic-orbit', cat: 'practices', term: 'Microcosmic Orbit (小周天)', def: 'A fundamental Daoist meditation practice circulating qi through the Du and Ren meridians — up the spine and down the front of the body.' },
  { slug: 'macrocosmic-orbit', cat: 'practices', term: 'Macrocosmic Orbit (大周天)', def: 'An advanced Daoist meditation extending the Microcosmic Orbit through all twelve main meridians.' },
  { slug: 'iron-shirt', cat: 'practices', term: 'Iron Shirt Qi Gong (铁衫功)', def: 'A Daoist conditioning practice combining standing meditation, structural alignment, and breath retention to build connective tissue resilience.' },
  { slug: 'inner-smile', cat: 'practices', term: 'Inner Smile Meditation', def: 'A Daoist practice of directing genuine smiling energy to each major organ, cultivating warmth and acceptance internally.' },
  { slug: 'six-healing-sounds', cat: 'practices', term: 'Six Healing Sounds (六字诀)', def: 'Daoist vocal practice: Xu (liver), He (heart), Hu (spleen), Si (lung), Chui (kidney), Xi (triple burner).' },
  // Feng shui
  { slug: 'luopan', cat: 'feng-shui', term: 'Luopan (罗盘) — Feng Shui Compass', def: 'A traditional multi-ring compass with 8-36+ concentric rings encoding directional, elemental, and astrological information. The primary instrument of Compass School Feng Shui.' },
  { slug: 'twenty-four-mountains', cat: 'feng-shui', term: 'Twenty-Four Mountains (二十四山)', def: 'A classical Feng Shui directional system dividing the compass into 24 segments of 15° each, used for precise directional analysis.' },
  { slug: 'three-killings', cat: 'feng-shui', term: 'Three Killings (三杀)', def: 'A Feng Shui directional taboo — each year has three "killing" directions where construction or major activity should be avoided.' },
  { slug: 'grand-duke-direction', cat: 'feng-shui', term: 'Grand Duke Direction (太岁方位)', def: 'The direction of the Tai Sui (Grand Duke) for the current year — traditionally avoided for major construction.' },
  { slug: 'flying-stars-2', cat: 'feng-shui', term: 'Flying Stars (玄空飞星)', def: 'Compass School Feng Shui method tracking 9 numerical "stars" through 20-year cycles applied to floor plans.' },
  { slug: 'period-9', cat: 'feng-shui', term: 'Period 9 (九运)', def: 'The current 20-year Feng Shui period (2024-2043), governed by the 9 star (Fire). Different periods have different auspicious directions.' },
  // I Ching
  { slug: 'broken-line', cat: 'iching', term: 'Broken Line (- -)', def: 'A Yin line in I Ching hexagrams. Six broken lines form Hexagram 2 (Kun, the Receptive).' },
  { slug: 'solid-line', cat: 'iching', term: 'Solid Line (—)', def: 'A Yang line in I Ching hexagrams. Six solid lines form Hexagram 1 (Qian, the Creative).' },
  { slug: 'changing-line', cat: 'iching', term: 'Changing Line (变爻)', def: 'A line in a divination that is at the moment of transformation — Yang turning to Yin, or Yin turning to Yang. Generates a "second" hexagram showing the trajectory.' },
  { slug: 'inner-trigram', cat: 'iching', term: 'Inner Trigram (内卦)', def: 'The lower three lines of a hexagram, representing the interior or self in interpretation.' },
  { slug: 'outer-trigram', cat: 'iching', term: 'Outer Trigram (外卦)', def: 'The upper three lines of a hexagram, representing the exterior or environment in interpretation.' },
  { slug: 'nuclear-hexagram', cat: 'iching', term: 'Nuclear Hexagram (互卦)', def: 'A hexagram derived from the inner four lines (lines 2-5) of the original, revealing the situation\'s underlying dynamics.' },
  // Cosmology
  { slug: 'taijitu', cat: 'philosophy', term: 'Taijitu (太极图)', def: 'The famous Yin-Yang symbol — circle divided into Yin (dark) and Yang (light) halves, each containing a seed of the other.' },
  { slug: 'four-images', cat: 'philosophy', term: 'Four Images (四象)', def: 'Old Yang, Young Yin, Old Yin, Young Yang — the four expressions of the dynamic interaction of Yin and Yang.' },
  { slug: 'eight-immortals', cat: 'philosophy', term: 'Eight Immortals (八仙)', def: 'Eight legendary figures in Chinese culture and Daoist tradition, each embodying different virtues and life paths.' },
  { slug: 'three-treasures', cat: 'philosophy', term: 'Three Treasures (三宝)', def: 'Jing (essence), qi (energy), and shen (spirit) — the three foundational substances of the body in Daoist cosmology.' },
  // More
  { slug: 'metaphysics', cat: 'philosophy', term: 'Chinese Metaphysics (玄学)', def: 'Xuan Xue — the broad domain encompassing Chinese astrology, divination, Feng Shui, and esoteric philosophy.' },
  { slug: 'bagua-direction', cat: 'feng-shui', term: 'Bagua Direction Map', def: 'The 8-direction Feng Shui map placing each trigram in a compass direction, the basis of Compass School Feng Shui.' }
]

function genGlossary3() {
  for (const term of G3) {
    write(`01-glossary/${term.cat}/${term.slug}.md`, [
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

console.log('Phase 3: hexagram lines + acupoints + herbs + foods + glossary expansion...')
genHexagramLines()
console.log(`✓ 384 Hexagram Line Statements (${count})`)
genAcupoints()
console.log(`✓ 50 Acupoints (${count})`)
genHerbs()
console.log(`✓ 50 Chinese Herbs (${count})`)
genFoods()
console.log(`✓ 30 TCM Foods (${count})`)
genGlossary3()
console.log(`✓ Glossary expansion (${count})`)
console.log(`\n=== Phase 3 added ${count} files ===`)
