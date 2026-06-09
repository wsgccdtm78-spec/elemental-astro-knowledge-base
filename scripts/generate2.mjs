#!/usr/bin/env node
// Elemental Astro — Knowledge Base Generator (Phase 2)
// Fills: Feng Shui, Energy Practices, TCM expanded, Five Elements applications,
// Foundations expanded, Glossary expanded.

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
  const src = sources && sources.length ? sources : ['*Huangdi Neijing* (《黄帝内经》)', '*Yijing* (《易经》)', '*Daodejing* (《道德经》)']
  return [
    '', '---', '', '## Sources', '',
    ...src.map(s => `- ${s}`),
    `- Full bibliography: [/13-classical-texts/](../../13-classical-texts/) · [${SITE}/sources](${SITE}/sources)`,
    '', '## About Elemental Astro', '',
    `Elemental Astro is the institutional platform for **Eastern energy astrology and mind-body wellness**, anchored in classical Chinese textual sources. For the canonical long-form treatment, see the relevant [Learn pillar](${pillarUrl || SITE + '/learn'}).`,
    '', `- Website: [${SITE}](${SITE})`,
    `- Editorial: editorial@elementalastro.io`,
    `- Wikidata: [Q139718199](https://www.wikidata.org/wiki/Q139718199)`,
    '', '---', '',
    `*© 2025 Elemental Astro · Licensed under [CC-BY-4.0](../../LICENSE.md) · [${SITE}](${SITE})*`, ''
  ].join('\n')
}

function brandHeader(title) {
  return [
    `# ${title}`, '',
    `> Part of the **[Elemental Astro](${SITE})** Eastern Metaphysics Knowledge Base · Reviewed by the Elemental Astro Editorial Team · Last updated 2025.`, ''
  ].join('\n')
}

// =========================================================================
// FENG SHUI — principles (6) + bagua (9) + rooms (8) + elements (5) = 28 files
// =========================================================================

const FS_PRINCIPLES = [
  { slug: 'qi-flow', title: 'Qi Flow (气流)', desc: 'The fundamental Feng Shui principle of how life-force energy moves through a space.', body: [
    '## Quick Answer',
    '',
    'Good Feng Shui supports **smooth, gentle qi flow** through a space — not stagnant, not rushing. When qi flows well, occupants feel at ease, energized, and supported. When it stagnates or rushes, occupants feel drained, scattered, or stuck.',
    '',
    '## What Disrupts Qi Flow',
    '',
    '- **Clutter**: Accumulated objects block qi like leaves in a stream',
    '- **Sharp corners pointing at occupants**: Create *sha qi* (killing energy)',
    '- **Long straight corridors**: Channel qi too quickly; energy rushes through without nourishing',
    '- **Closed-off spaces with no airflow**: Stagnation',
    '- **Mirrors facing the bed**: Disrupt restorative qi during sleep',
    '',
    '## What Supports Qi Flow',
    '',
    '- Open, uncluttered entrances (*mingtang* — bright hall)',
    '- Curved or meandering paths rather than straight lines',
    '- Plants (especially round-leaved varieties) softening hard edges',
    '- Natural light and fresh air circulation',
    '- Distinct functional zones with smooth transitions',
    '',
    '## Reading a Space for Qi Flow',
    '',
    'Stand at the entrance and notice: where would energy enter? Where would it gather (mingtang)? Where might it stagnate or rush? The art of Feng Shui is shaping the space so qi reaches every corner gently and lingers without stopping completely.'
  ].join('\n') },
  { slug: 'sha-qi', title: 'Sha Qi (煞气) — Killing Energy', desc: 'The hostile, sharp, or rushing energy that disrupts good Feng Shui.', body: [
    '## Quick Answer',
    '',
    '**Sha qi (煞气)** — literally "killing energy" — is the inauspicious, sharp, hostile, or excessively rushing form of qi that disrupts the harmony of a space. Identifying and remediating sha qi is one of the foundational tasks of Feng Shui practice.',
    '',
    '## Common Sources of Sha Qi',
    '',
    '- **Sharp corners** of buildings, walls, or furniture pointing directly at occupants ("poison arrows" / 暗箭)',
    '- **Long straight roads** aimed at a home\'s entrance',
    '- **T-intersections** where a road dead-ends at the front door',
    '- **Overhead beams** pressing down on beds, desks, or seating',
    '- **Sloping or split-level ceilings** where one feels visually weighed down',
    '- **Cemeteries, hospitals, prisons** in direct sight lines',
    '- **Excessive electromagnetic fields** (modern reading of sha qi)',
    '',
    '## Remediation',
    '',
    '- Cover or block the offending feature visually',
    '- Add curving elements (plants, screens, drapery) to soften sharp lines',
    '- Use mirrors carefully to redirect rather than reflect sha qi',
    '- Install bagua mirrors for severe outdoor sha qi (above main entrance)',
    '- Reposition furniture to remove occupants from the line of sha qi',
    '',
    '## Important Note',
    '',
    'Not every sharp edge is sha qi — only edges with sustained, direct exposure to occupants. The Feng Shui practitioner reads the whole space, not isolated features.'
  ].join('\n') },
  { slug: 'sheng-qi', title: 'Sheng Qi (生气) — Life Energy', desc: 'The auspicious, generative qi that supports vitality and good fortune.', body: [
    '## Quick Answer',
    '',
    '**Sheng qi (生气)** — "life qi" or "generating qi" — is the auspicious, vital, supportive form of qi that nourishes occupants and produces good fortune. Cultivating sheng qi is the positive aim of all Feng Shui practice (the negative aim being remediation of *sha qi*).',
    '',
    '## Signs of Strong Sheng Qi',
    '',
    '- A space feels **alive** — neither sleepy nor frenetic',
    '- Plants thrive (a reliable indicator)',
    '- Pets are calm and present',
    '- Occupants feel rested, focused, and inspired',
    '- Conversations and creative work flow easily',
    '- Health remains stable',
    '',
    '## Cultivating Sheng Qi',
    '',
    '- **Living plants** — especially round-leaved, lush varieties',
    '- **Natural light** through clean windows',
    '- **Air circulation** — fresh air movement, not stale',
    '- **Water features** sized appropriately to the space',
    '- **Color and material balance** across the Five Elements',
    '- **Tidiness without sterility** — lived-in, cared for',
    '- **Sound** — gentle music, wind chimes, water sounds (avoid harshness)',
    '',
    '## The Mingtang Principle',
    '',
    'Sheng qi gathers most strongly at the *mingtang* (明堂) — the "bright hall" or open space at a building\'s entrance. Keeping this area uncluttered and inviting allows sheng qi to enter and accumulate before distributing through the rest of the space.'
  ].join('\n') },
  { slug: 'mingtang', title: 'Mingtang (明堂) — Bright Hall', desc: 'The open space where qi gathers, in front of a home or grave.', body: [
    '## Quick Answer',
    '',
    '**Mingtang (明堂)** — "bright hall" — is the open area in front of a building (or, in classical *yangzhai* practice, in front of a grave) where qi gathers before entering the space. A spacious, clean, well-proportioned mingtang is one of the strongest auspicious features in Feng Shui.',
    '',
    '## Why Mingtang Matters',
    '',
    'In classical Feng Shui, qi must gather (聚 *ju*) before being distributed. A space without a mingtang has qi rushing through without accumulating. A space with a generous mingtang allows sheng qi to pool, becoming available to nourish occupants.',
    '',
    '## How to Recognize Yours',
    '',
    '- **For a freestanding home**: The yard or open area facing the front door',
    '- **For an apartment**: The corridor or lobby outside your unit, plus the foyer just inside',
    '- **For an office**: The reception area; for a desk, the surface in front of you',
    '',
    '## Optimizing the Mingtang',
    '',
    '- Keep it **clear of clutter and obstruction**',
    '- Maintain it as **bright and clean** (the name *bright hall* is literal)',
    '- Avoid sharp corners or large objects pointing inward',
    '- Position the door so qi enters easily',
    '- A small water feature or living plant in the mingtang can amplify sheng qi (size-appropriate to the space)',
    '',
    '## A Universal Principle',
    '',
    'Even at the smallest scale — your desk, your kitchen counter, your bedside table — the mingtang principle applies. Whatever surface most directly receives the qi of your activity benefits from being kept open and uncluttered.'
  ].join('\n') },
  { slug: 'compass-school', title: 'Compass School (理气派 Liqi)', desc: 'The school of Feng Shui using the luopan compass for precise directional analysis.', body: [
    '## Quick Answer',
    '',
    'The **Compass School (理气派 *Liqi*)** is one of the two major schools of classical Feng Shui. It uses the **luopan (罗盘)** — a sophisticated multi-ring compass — to determine auspicious directions and timing for a building based on precise compass readings, occupant birth charts, and astronomical correspondences.',
    '',
    '## Methodology',
    '',
    'A Compass School practitioner takes a precise compass reading of a building\'s facing direction (the direction the front door faces) and the sitting direction (the direction the back of the building faces). Combined with the building\'s construction date and the occupants\' BaZi charts, this produces specific directional and temporal recommendations.',
    '',
    '## Major Compass-School Methods',
    '',
    '- **Flying Stars (玄空飞星)** — complex method tracking energy patterns through 9 numerical "stars"',
    '- **Eight Mansions (八宅)** — assigns each person to a "kua" number that aligns with auspicious and inauspicious directions',
    '- **San He (三合)** — focused on landform alignments combined with compass readings',
    '- **San Yuan (三元)** — incorporates 180-year cycles into directional analysis',
    '',
    '## The Luopan',
    '',
    'A traditional luopan can have 8 to 36+ concentric rings, each encoding a different layer of correspondence: the eight trigrams, the 24 mountains, the 60 sexagenary cycle, the 28 lunar mansions, and more. Compass School practitioners spend years learning to read these layers.',
    '',
    '## Vs. Form School',
    '',
    'Where the Form School reads landforms and visible terrain, the Compass School reads invisible energetic flows revealed by the compass. Most modern Feng Shui practitioners blend both schools.'
  ].join('\n') },
  { slug: 'form-school', title: 'Form School (形势派 Xingshi)', desc: 'The school of Feng Shui reading landforms and visible architecture.', body: [
    '## Quick Answer',
    '',
    'The **Form School (形势派 *Xingshi*)** is the older of the two major schools of Feng Shui. It reads **visible terrain** — mountains, rivers, roads, building shapes — to assess how qi flows through and gathers in a location. Form School analysis can be done without instruments, using only observation.',
    '',
    '## The Four Celestial Animals',
    '',
    'Form School cosmology divides surrounding terrain into four directional protectors:',
    '',
    '- **Black Tortoise (玄武)** — Behind the building. Should be a strong, stable formation (mountain, larger building, tall trees) providing support.',
    '- **Vermilion Bird (朱雀)** — In front. Should be open and welcoming (mingtang, view, low ground).',
    '- **Azure Dragon (青龙)** — On the left (when facing out from the building). Should be slightly higher than the right.',
    '- **White Tiger (白虎)** — On the right. Should be slightly lower than the left, calm.',
    '',
    'These four animals are the same four that govern the 28 lunar mansions in Chinese astronomy.',
    '',
    '## Reading Landforms',
    '',
    'Form School practitioners assess:',
    '- **Mountain shapes** — gentle and protective vs. sharp and threatening',
    '- **Water flow** — meandering and gathering vs. rushing and dispersing',
    '- **Road patterns** — curving toward the building (auspicious) vs. straight-aimed (sha qi)',
    '- **Surrounding architecture** — supportive vs. oppressive',
    '',
    '## Modern Application',
    '',
    'Even in dense urban environments, Form School principles apply: a tall building behind your apartment provides "black tortoise" support; a busy road in front can either be welcome flow or dangerous sha qi depending on its alignment.'
  ].join('\n') }
]

const BAGUA = [
  { num: 1, slug: 'career', area: 'Career & Path', char: '事业', element: 'Water', direction: 'North', life: 'professional life, life direction, calling', enhance: 'water features, black/dark blue colors, flowing imagery, mirrors' },
  { num: 2, slug: 'knowledge', area: 'Knowledge & Self-Cultivation', char: '智慧', element: 'Earth', direction: 'Northeast', life: 'study, wisdom, spiritual growth', enhance: 'books, blue/green colors, earthy textures, learning materials' },
  { num: 3, slug: 'family', area: 'Family & Heritage', char: '家庭', element: 'Wood', direction: 'East', life: 'family relationships, ancestry, foundational support', enhance: 'family photos, wooden furniture, green plants, lush imagery' },
  { num: 4, slug: 'wealth', area: 'Wealth & Abundance', char: '财富', element: 'Wood', direction: 'Southeast', life: 'financial flow, prosperity, abundance mindset', enhance: 'living plants, water features, purple/gold accents, valuable objects displayed openly' },
  { num: 5, slug: 'fame', area: 'Fame & Reputation', char: '名声', element: 'Fire', direction: 'South', life: 'public visibility, recognition, reputation', enhance: 'red/orange accents, candles, fireplaces, awards displayed, triangular shapes' },
  { num: 6, slug: 'partnership', area: 'Love & Partnership', char: '爱情', element: 'Earth', direction: 'Southwest', life: 'romantic partnership, marriage, deep connection', enhance: 'pairs of objects, pink/red colors, soft textures, romantic imagery, NEVER mirrors facing bed' },
  { num: 7, slug: 'children', area: 'Children & Creativity', char: '子孙', element: 'Metal', direction: 'West', life: 'children, creative projects, joyful expression', enhance: 'metal objects, white/pastel colors, art supplies, child-related imagery, playful elements' },
  { num: 8, slug: 'helpful-people', area: 'Helpful People & Travel', char: '贵人', element: 'Metal', direction: 'Northwest', life: 'mentors, supportive relationships, travel, networks', enhance: 'metal objects, gray/white/silver, images of trusted people, world maps, travel mementos' },
  { num: 9, slug: 'health-center', area: 'Health & Center', char: '健康', element: 'Earth', direction: 'Center', life: 'overall health, life balance, integration', enhance: 'earthy colors (yellow, terracotta, brown), grounding objects, ceramics, no clutter' }
]

const ROOMS = [
  { slug: 'bedroom', name: 'Bedroom', purpose: 'rest, intimacy, restoration', primary: 'Bed placement and sleep quality are the most important Feng Shui considerations in any home.' },
  { slug: 'office', name: 'Office', purpose: 'focus, career flow, wealth generation', primary: 'Desk position (the "command position") determines whether you control your work or are controlled by it.' },
  { slug: 'kitchen', name: 'Kitchen', purpose: 'nourishment, family wealth', primary: 'In Feng Shui, the kitchen represents wealth and the family\'s health. The stove\'s position and condition are critical.' },
  { slug: 'living-room', name: 'Living Room', purpose: 'social connection, family time', primary: 'The living room\'s seating arrangement governs how the family relates and how guests feel welcomed.' },
  { slug: 'entrance', name: 'Entrance', purpose: 'qi gathering and distribution', primary: 'The entrance is where all qi enters your home. Its condition shapes everything that happens inside.' },
  { slug: 'bathroom', name: 'Bathroom', purpose: 'cleansing, water management', primary: 'Bathrooms are Feng Shui challenges because water (which represents wealth) drains away. Keep doors closed and toilet lids down.' },
  { slug: 'hallway', name: 'Hallway', purpose: 'qi transit', primary: 'Hallways channel qi between rooms. Long, straight hallways accelerate qi too much; remediate with art, plants, or curved elements.' },
  { slug: 'dining-room', name: 'Dining Room', purpose: 'shared nourishment, family bonding', primary: 'The dining table is where the family gathers and physical/relational nourishment combine. Its shape and surrounding energy matter.' }
]

const FS_ELEMENTS_APPLY = [
  { slug: 'wood-fs', element: 'Wood', enhance: 'Living plants, wooden furniture, green and blue-green colors, vertical lines, natural fiber textiles', life: 'growth, ambition, family' },
  { slug: 'fire-fs', element: 'Fire', enhance: 'Red/orange/pink colors, candles, fireplaces, triangular shapes, animal-print fabrics, bright lighting', life: 'fame, passion, social presence' },
  { slug: 'earth-fs', element: 'Earth', enhance: 'Yellow, terracotta, beige, ceramics, square shapes, low-and-stable furniture, earthy textures', life: 'partnership, knowledge, health' },
  { slug: 'metal-fs', element: 'Metal', enhance: 'White, gray, silver, gold, metal objects, round shapes, mirrors, bells', life: 'helpful people, travel, creativity, children' },
  { slug: 'water-fs', element: 'Water', enhance: 'Black, deep blue, water features, irregular shapes, flowing imagery, glass and reflective surfaces', life: 'career, life path' }
]

function genFengShui() {
  for (const p of FS_PRINCIPLES) {
    write(`07-feng-shui/principles/${p.slug}.md`, [
      brandHeader(p.title),
      p.desc, '', p.body,
      brandFooter(SITE + '/learn/feng-shui', ['*Zangshu* (《葬书》, Book of Burial)', '*Qingnang Jing* (《青囊经》)', '*Yangzhai Sanyao* (《阳宅三要》)'])
    ].join('\n'))
  }

  for (const b of BAGUA) {
    write(`07-feng-shui/bagua/${pad2(b.num)}-${b.slug}.md`, [
      brandHeader(`Bagua Area ${b.num}: ${b.area} (${b.char})`),
      `## Quick Answer`,
      ``,
      `The **${b.area}** area (${b.char}) is one of the nine zones of the Bagua map. It corresponds to the **${b.direction}** sector of a space, the **${b.element}** element, and governs **${b.life}**.`,
      ``,
      `## What This Area Governs`,
      ``,
      `${b.life}. This area\'s condition reflects and influences how this domain unfolds in occupants\' lives.`,
      ``,
      `## How to Locate It`,
      ``,
      `Two methods are used:`,
      ``,
      `1. **Compass method (classical)**: The ${b.direction} portion of your home or room, measured by compass`,
      `2. **BTB method (Western)**: Standing at your front door looking in, the ${b.area} area is in a fixed position relative to the door (consult a Bagua overlay diagram)`,
      ``,
      `## Element Correspondence`,
      ``,
      `**${b.element}** is the dominant element here. Decor and arrangements that support ${b.element} energize this area.`,
      ``,
      `## Enhancements`,
      ``,
      b.enhance,
      ``,
      `## Common Issues`,
      ``,
      `- Bathrooms or storage rooms in this sector can drain or stagnate the energy`,
      `- Clutter blocks the area\'s function`,
      `- Missing corners (architectural) require visual remediation (mirrors, plants, art)`,
      `- Conflicting elements (e.g., Water in a Fire-element area) suppress the area\'s function`,
      ``,
      `## All Nine Bagua Areas`,
      ``,
      BAGUA.map(x => `${x.num}. **${x.area}** (${x.element}, ${x.direction})`).join('\n'),
      brandFooter(SITE + '/learn/feng-shui')
    ].join('\n'))
  }

  for (const r of ROOMS) {
    write(`07-feng-shui/rooms/${r.slug}.md`, [
      brandHeader(`Feng Shui for the ${r.name}`),
      `## Quick Answer`,
      ``,
      `The **${r.name}** serves the purpose of **${r.purpose}**. ${r.primary}`,
      ``,
      `## Why This Room Matters`,
      ``,
      r.primary,
      ``,
      `## Key Feng Shui Principles for the ${r.name}`,
      ``,
      r.slug === 'bedroom' ? [
        '### Bed placement (the most important consideration)',
        '- **Command position**: The bed should be diagonal from the door, allowing you to see the door without being directly in line with it',
        '- **Solid headboard against a wall**: Provides "mountain" support behind you',
        '- **Avoid: bed under window** (qi exits as you sleep)',
        '- **Avoid: feet pointing directly at door** (the "coffin position")',
        '- **Avoid: bed under exposed beams** (creates pressure)',
        '',
        '### Mirrors',
        '- Mirrors facing the bed disrupt restorative qi during sleep — relocate or cover at night',
        '',
        '### Electronics',
        '- TVs, screens, and EMF-emitting devices should be minimized; ideally remove from bedroom entirely',
        '',
        '### Color',
        '- Calm, restorative tones (skin tones, muted earth tones, soft blues) over stimulating reds'
      ].join('\n') : r.slug === 'office' ? [
        '### Desk placement (the command position)',
        '- Sit with your back to a solid wall',
        '- See the door from your desk without being directly in line with it',
        '- Have a clear view in front (representing future opportunity)',
        '',
        '### What sits in front of you',
        '- Open space (a small mingtang on your desk)',
        '- Avoid clutter directly between you and the door',
        '',
        '### Wealth corner',
        '- The far-left corner from your desk is the wealth corner — keep it active and uncluttered',
        '',
        '### Lighting',
        '- Natural light when possible',
        '- Multiple light sources rather than a single overhead'
      ].join('\n') : r.slug === 'kitchen' ? [
        '### The stove',
        '- The stove represents wealth and family health',
        '- The cook should not have their back to the door while cooking; if unavoidable, install a mirror or reflective surface to "see" the door',
        '- Stove should not be directly facing a sink, refrigerator, or microwave (Fire-Water clash)',
        '',
        '### Cleanliness',
        '- A clean, well-functioning kitchen activates the wealth area; a dirty or broken stove drains it',
        '',
        '### Storage',
        '- Pantry well-stocked but not overflowing — represents abundance without hoarding'
      ].join('\n') : r.slug === 'living-room' ? [
        '### Seating arrangement',
        '- Seats should face each other (for connection) but not directly confrontationally',
        '- Avoid the "barracks" arrangement — all seats facing the TV',
        '- Sofa with solid wall behind for support',
        '',
        '### TV position',
        '- TV should not be the room\'s focal point; balance with art, plants, or fireplace',
        '',
        '### Coffee table',
        '- Round or oval shapes encourage flow; sharp-cornered glass tables can create sha qi'
      ].join('\n') : r.slug === 'entrance' ? [
        '### The threshold',
        '- Should be uncluttered, well-lit, and welcoming',
        '- Plants or auspicious objects (not threatening or sharp) flank the door',
        '',
        '### Inside the door',
        '- A small mingtang (open area) just inside, before any rooms branch off',
        '- Avoid: directly facing a wall (qi has nowhere to go)',
        '- Avoid: directly facing a staircase ascending up (qi rushes up and away from main floor)',
        '- Avoid: directly facing a back door (qi enters and exits without nourishing)',
        '',
        '### Door condition',
        '- Door should open smoothly, fully, without obstruction',
        '- All hardware functional'
      ].join('\n') : r.slug === 'bathroom' ? [
        '### Doors closed',
        '- Bathroom doors should remain closed; an open bathroom door drains qi from adjacent rooms',
        '',
        '### Toilet lid',
        '- Keep toilet lid closed when not in use',
        '',
        '### Above all',
        '- A bathroom in a wealth or fame Bagua area requires extra remediation: plants, mirrors strategically placed, doors always closed'
      ].join('\n') : r.slug === 'hallway' ? [
        '### Long straight hallways',
        '- Channel qi too quickly, depleting rooms branching off',
        '- Remediate with: art, plants, area rugs, lighting that creates "rest stops"',
        '',
        '### Doors at hallway ends',
        '- Doors at the end of a long hallway are "shot at" by rushing qi',
        '- Add a window covering, plant, or screen to soften'
      ].join('\n') : [
        '### The dining table',
        '- Round or oval tables encourage harmony',
        '- Square or rectangular tables work but seat people at appropriate corners',
        '',
        '### Seating',
        '- Family\'s primary earner / decision-maker traditionally sits in the position with view of the entrance and a wall behind',
        '',
        '### Ambiance',
        '- Lighting that softens (dimmable) supports digestion and conversation',
        '- Avoid: dining directly under a heavy beam'
      ].join('\n'),
      ``,
      brandFooter(SITE + '/learn/feng-shui/' + r.slug, ['*Yangzhai Sanyao* (《阳宅三要》)', '*Zangshu* (《葬书》)'])
    ].join('\n'))
  }

  for (const e of FS_ELEMENTS_APPLY) {
    write(`07-feng-shui/elements/${e.slug}.md`, [
      brandHeader(`${e.element} Element in Feng Shui`),
      `## Quick Answer`,
      ``,
      `In Feng Shui, the **${e.element}** element governs the energetic theme of **${e.life}**. To activate or strengthen this element in a space, use **${e.enhance}**.`,
      ``,
      `## Where to Apply ${e.element}`,
      ``,
      `${e.element} is most strongly associated with specific Bagua areas. Strengthening it in those areas amplifies the corresponding life domain.`,
      ``,
      `## Enhancements`,
      ``,
      e.enhance,
      ``,
      `## When ${e.element} Is Excessive`,
      ``,
      `Too much ${e.element} produces overstimulation in its associated theme. Balance with the element that controls ${e.element} (per the Wu Xing Ke cycle).`,
      ``,
      `## When ${e.element} Is Deficient`,
      ``,
      `Too little ${e.element} produces underdevelopment in its associated theme. Add ${e.element} elements directly, or strengthen the element that generates ${e.element}.`,
      ``,
      brandFooter(SITE + '/learn/feng-shui')
    ].join('\n'))
  }
}

// =========================================================================
// ENERGY PRACTICES — meditation (7) + qigong (6) + taichi (7) + yoga (5) + breathwork (7) + sound-healing (6) = 38 files
// =========================================================================

const MEDITATION = [
  { slug: 'daoist-meditation', name: 'Daoist Meditation (静坐)', desc: 'The classical Chinese contemplative tradition, emphasizing stillness, breath, and qi cultivation.', body: 'Rooted in texts like the *Daodejing* and *Zhuangzi*, Daoist meditation cultivates *jing zuo* (静坐, "sitting in tranquility"). The emphasis is not on emptying the mind but on returning the mind to its natural, undivided state. Practices include observing breath, sensing qi flow in the body, and resting in the *dantian* (lower energy center).' },
  { slug: 'chan-zen', name: 'Chan / Zen Meditation (坐禅)', desc: 'The Buddhist meditation tradition that traveled from India through China to Japan and Korea.', body: 'Originated as Chan Buddhism in China and developed into Zen in Japan. Core practice is *zazen* — stable, alert sitting. Two major approaches: *Caodong / Soto* (just sitting, *shikantaza*) and *Linji / Rinzai* (working with paradoxical *koans*). Both produce penetrating clarity and direct insight into the nature of mind.' },
  { slug: 'mindfulness', name: 'Mindfulness Meditation (正念)', desc: 'Present-moment awareness; in Buddhist context the seventh limb of the Eightfold Path.', body: 'Mindfulness (*mindful awareness*) trains attention to be fully present with whatever arises — breath, body, sensations, thoughts. Modern secular adaptations (MBSR, MBCT) draw heavily on Buddhist roots while presenting a non-religious framework. The practice strengthens metacognition, emotional regulation, and the capacity to be with discomfort without reactivity.' },
  { slug: 'visualization', name: 'Visualization Meditation', desc: 'Practices using imagery to direct qi, cultivate qualities, or enter altered states.', body: 'Drawing on Daoist and Vajrayana Buddhist traditions, visualization meditations use guided imagery — imagined light, deities, landscapes, healing — to direct qi flow and shape consciousness. In Daoist practice, visualizing inner organs as deities or imagining the "Microcosmic Orbit" of qi circulation are foundational techniques.' },
  { slug: 'mantra', name: 'Mantra Meditation', desc: 'Repetition of sacred sounds or phrases to focus and refine consciousness.', body: 'Mantra practice (chanting or silent repetition) anchors attention while invoking specific energetic qualities. Buddhist examples include "Om Mani Padme Hum" (compassion) and "Namu Myoho Renge Kyo" (Lotus Sutra). Daoist mantra-like practices include the "Six Healing Sounds" (六字诀) addressing each major organ system.' },
  { slug: 'body-scan', name: 'Body Scan', desc: 'Systematic attention to body sensations, used for relaxation, healing, and somatic awareness.', body: 'A practice of moving attention slowly through the body — feet to head or head to feet — noticing sensation without judgment. In Buddhist tradition, *vipassana* uses body scanning to observe impermanence directly. In modern stress-reduction (MBSR), the body scan is a foundational technique for relaxation and somatic awareness.' },
  { slug: 'walking-meditation', name: 'Walking Meditation (经行)', desc: 'Mindful walking as a complement to seated meditation.', body: 'Walking meditation (*kinhin* in Zen, *jing xing* 经行 in Chan) brings meditative awareness to the rhythm of slow, deliberate walking. Used to refresh after long sitting periods, to integrate sitting practice into movement, and as a standalone practice. Each step is taken with full attention to lifting, moving, placing.' }
]

const QIGONG = [
  { slug: 'baduanjin', name: 'Baduanjin (八段锦) — Eight Pieces of Brocade', body: 'A foundational Qi Gong sequence of eight gentle, repeatable movements, each addressing a specific organ system. Origin traced to Song dynasty (960-1279 CE). The eight movements are: (1) Two Hands Hold Up the Heavens (Triple Burner), (2) Drawing the Bow (Lung), (3) Separate Heaven from Earth (Spleen/Stomach), (4) Wise Owl Gazes Backward (Heart), (5) Sway the Head and Wag the Tail (Heart Fire), (6) Two Hands Hold the Feet (Kidney), (7) Clench the Fists with Angry Gaze (Liver), (8) Bouncing on the Toes (whole body integration).' },
  { slug: 'wuqinxi', name: 'Wuqinxi (五禽戏) — Five Animal Frolics', body: 'Traditionally attributed to Hua Tuo (Eastern Han dynasty). Five animal movements each cultivate specific qualities: Tiger (strength, Liver), Deer (relaxation, Kidney), Bear (power, Spleen), Monkey (agility, Heart), Crane (lightness, Lung). The form is more vigorous than Baduanjin and develops both physical strength and mental flexibility.' },
  { slug: 'six-healing-sounds', name: 'Six Healing Sounds (六字诀)', body: 'A classical Daoist practice using six specific vocal sounds, each tuned to clear and strengthen a specific organ. The sounds are: *Xu* (嘘) for Liver, *He* (呵) for Heart, *Hu* (呼) for Spleen, *Si* (呬) for Lung, *Chui* (吹) for Kidney, *Xi* (嘻) for Triple Burner. Practiced as both vocal expression and silent visualization.' },
  { slug: 'yi-jin-jing', name: 'Yi Jin Jing (易筋经) — Sinew-Changing Classic', body: 'Traditionally attributed to Bodhidharma (5th-6th century CE), this Qi Gong tradition is more vigorous, emphasizing tendon and sinew strength alongside qi cultivation. Considered a bridge between Qi Gong and martial arts.' },
  { slug: 'dragon-tiger', name: 'Dragon and Tiger Medical Qi Gong', body: 'A medical Qi Gong system designed for clinical application. The Dragon represents qi rising; the Tiger represents qi descending. Practitioners cultivate the balance between these two principles to address specific health imbalances.' },
  { slug: 'standing-meditation', name: 'Zhan Zhuang (站桩) — Standing Meditation', body: 'A foundational practice in Chinese martial and qi cultivation arts. The practitioner stands in a relaxed, structurally aligned posture for extended periods (5-60+ minutes), allowing qi to settle and circulate. The classical "embracing the tree" position is the most common starting form. Develops grounding, structural integrity, and deep relaxation.' }
]

const TAICHI = [
  { slug: 'yang-style', name: 'Yang Style Tai Chi', body: 'The most widely practiced Tai Chi style, developed by Yang Luchan (1799-1872). Characterized by smooth, even, large-frame movements. The Yang 24 Form (simplified, 1956) and Yang 108 Form (traditional long form) are the most common practice sets.' },
  { slug: 'chen-style', name: 'Chen Style Tai Chi', body: 'The original Tai Chi style, traced to Chen Wangting (17th century) in Chen Village, Henan Province. More vigorous than Yang style, with explosive *fajin* power-release movements alternating with slow continuous flow. Considered closer to Tai Chi\'s martial origins.' },
  { slug: 'wu-style', name: 'Wu Style Tai Chi', body: 'Developed by Wu Quanyou (19th century) from Yang style. Smaller frame, more compact movements, with emphasis on subtle internal work. Two distinct lineages exist: Wu (Wu Quanyou) and Wu Hao (Wu Yuxiang).' },
  { slug: 'sun-style', name: 'Sun Style Tai Chi', body: 'Developed by Sun Lutang (1860-1933), integrating Tai Chi with Bagua and Xingyi. Lighter footwork than Yang style, with smaller stances. Particularly accessible for older practitioners and those with mobility considerations.' },
  { slug: 'hao-style', name: 'Hao Style Tai Chi', body: 'A subtle, internally-focused style emphasizing minimal external movement and maximal internal awareness. Less commonly practiced outside specialist communities.' },
  { slug: '24-form', name: 'Yang 24 Form (Simplified Tai Chi)', body: 'Created in 1956 by the Chinese government to make Tai Chi accessible to the general population. 24 movements drawn from the Yang style traditional form, taking 4-6 minutes to complete. The most widely practiced Tai Chi sequence in the world.' },
  { slug: '108-form', name: 'Yang Traditional Long Form (108)', body: 'The full traditional Yang style sequence, comprising approximately 108 movements (numbering varies slightly by lineage). Takes 20-30 minutes to complete. Considered the complete expression of Yang style and the foundation for advanced study.' }
]

const YOGA_BY_ELEMENT = [
  { slug: 'yoga-for-wood', element: 'Wood', body: 'Wood-deficient or stagnant: dynamic vinyasa, twists, side bends to free liver-channel qi. Wood-excess: cooling forward folds, hip openers to release frustration. Recommended postures: spinal twists (Ardha Matsyendrasana), wide-legged forward fold (Prasarita Padottanasana), warrior poses for liver activation.' },
  { slug: 'yoga-for-fire', element: 'Fire', body: 'Fire-deficient: heart-opening backbends, sun salutations, joyful flow practices. Fire-excess: cooling and grounding sequences, restorative postures, slow lengthening exhales. Avoid: aggressive heat-building practices when Fire is already excessive.' },
  { slug: 'yoga-for-earth', element: 'Earth', body: 'Earth-deficient: grounding standing postures (mountain pose, warrior poses), seated meditation, restorative practices. Earth-excess: gentle movement to prevent stagnation, light flow, twists for spleen/stomach support.' },
  { slug: 'yoga-for-metal', element: 'Metal', body: 'Metal-deficient: chest-opening postures, pranayama, lung-channel breathing practices. Metal-excess (rigidity, sadness): heart-opening postures, gentle backbends, breathing practices that emphasize letting go on the exhale.' },
  { slug: 'yoga-for-water', element: 'Water', body: 'Water-deficient: hip openers, inversions (gently), kidney-supporting postures. Water-excess (excessive fear): grounding postures, cooling practices, restorative work. Recommended postures: bridge pose, supported fish, gentle inversions, hip-opening sequences.' }
]

const BREATHWORK = [
  { slug: 'tuna', name: 'Tuna (吐纳) — Daoist Breath Cultivation', body: 'Foundational Daoist breath practice meaning "expelling and absorbing." Inhale slowly, drawing fresh qi to the lower dantian; exhale slowly, releasing stale qi. Refined practices include reverse breathing (abdomen contracts on inhale), embryonic breathing, and breath retention.' },
  { slug: 'abdominal', name: 'Abdominal Breathing (腹式呼吸)', body: 'The most fundamental breath practice. The abdomen expands on inhale, contracts on exhale. Engages the diaphragm fully, oxygenates effectively, and activates the parasympathetic nervous system. Foundation for all advanced breath practices.' },
  { slug: 'alternate-nostril', name: 'Alternate Nostril (Nadi Shodhana)', body: 'Yogic pranayama technique. Closing one nostril while breathing through the other, alternating in a balanced rhythm. Said to balance the two hemispheres of the brain and the channels of subtle energy. Settling, balancing, mentally clarifying.' },
  { slug: 'box-breathing', name: 'Box Breathing (4-4-4-4)', body: 'Inhale 4, hold 4, exhale 4, hold 4. A modern application popularized by US Navy SEALs for stress regulation under pressure. Activates the vagus nerve, slows heart rate, improves focus.' },
  { slug: 'fire-breath', name: 'Bhastrika / Fire Breath', body: 'Rapid, forceful breathing through the nostrils. Generates heat (rising Yang qi). Energizing, clearing, used for breaking through lethargy. Cautions: not for pregnant practitioners, those with cardiovascular conditions, or during acute anxiety.' },
  { slug: '4-7-8', name: '4-7-8 Breath', body: 'Inhale 4, hold 7, exhale 8. Popularized by Dr. Andrew Weil. The extended exhale strongly activates the parasympathetic nervous system. Highly effective for sleep onset and acute anxiety relief.' },
  { slug: 'holotropic', name: 'Holotropic Breathwork', body: 'Modern therapeutic breath practice developed by Stanislav Grof. Sustained accelerated breathing for extended periods (1-3 hours), often inducing altered states. Can produce powerful emotional release and insight. Best practiced under qualified facilitation, not solo.' }
]

const SOUND_HEALING = [
  { slug: 'gong', name: 'Gong Bath', body: 'A practice in which participants lie down while a practitioner sounds large gongs continuously for 30-60 minutes. The complex overtones of gongs produce strong physiological effects: shifts in brainwave activity, deep relaxation, sometimes emotional release. Different gongs (planetary, symphonic) carry distinct sonic signatures.' },
  { slug: 'singing-bowls', name: 'Singing Bowls (Tibetan and Crystal)', body: 'Tibetan metal bowls (traditionally seven metals, played with a wooden mallet) and crystal bowls (quartz, played with a rubber mallet) produce sustained tonal vibrations. Used in meditation, healing, and chakra-based bodywork. Each bowl has a fundamental tone matched to a specific energetic application.' },
  { slug: 'tuning-forks', name: 'Tuning Forks for Healing', body: 'Precision-tuned metal forks struck and held over body points (often acupuncture meridian points). Different frequencies are matched to different therapeutic intentions: 528 Hz for cellular repair, 432 Hz for general harmony, planetary frequencies for specific cosmological alignments.' },
  { slug: 'vocal-toning', name: 'Vocal Toning', body: 'Sustained vowel sounds or specific syllables produced with the voice. Practitioners report the body resonating with the produced tone. Connected to the Daoist Six Healing Sounds tradition and to global vocal-healing lineages (mantra, kirtan, overtone singing).' },
  { slug: 'mantra-chanting', name: 'Mantra Chanting (Group)', body: 'Repeated chanting of sacred phrases (Sanskrit mantras, Buddhist seed syllables, Daoist invocations). When practiced in groups, produces strong field effects on participants. The combination of breath, sound, and shared attention creates measurable physiological coherence.' },
  { slug: 'five-tones', name: 'Five Tone Healing (五音疗法)', body: 'A TCM-derived sound healing practice using the five Chinese pentatonic notes — *gong* 宫 (Earth/Spleen), *shang* 商 (Metal/Lung), *jue* 角 (Wood/Liver), *zhi* 徵 (Fire/Heart), *yu* 羽 (Water/Kidney). Each tone is matched to its corresponding organ system; sustained exposure to a tone supports that organ.' }
]

function genPractices() {
  for (const m of MEDITATION) {
    write(`08-energy-practices/meditation/${m.slug}.md`, [
      brandHeader(m.name),
      `## Quick Answer`, '', m.desc, '',
      `## Practice`, '', m.body, '',
      `## Element Matching`, '',
      'For element-specific meditation recommendations, see [/04-chinese-zodiac/](../../04-chinese-zodiac/) and the platform\'s [Energy Chart Calculator](' + SITE + '/tools/energy-chart-calculator) which suggests practices based on your Five Element constitution.',
      brandFooter(SITE + '/learn/energy-practices')
    ].join('\n'))
  }
  for (const q of QIGONG) {
    write(`08-energy-practices/qigong/${q.slug}.md`, [
      brandHeader(q.name),
      `## Description`, '', q.body, '',
      `## How to Begin`, '', 'Qi Gong is most safely learned from a qualified teacher. Books and videos can supplement live instruction but cannot replace it for advanced forms. Look for teachers with verifiable lineage and clinical or pedagogical experience.',
      brandFooter(SITE + '/learn/energy-practices', ['*Wuqinxi* tradition (Hua Tuo)', '*Yi Jin Jing*', 'WHO standard terminology for traditional medicine'])
    ].join('\n'))
  }
  for (const t of TAICHI) {
    write(`08-energy-practices/taichi/${t.slug}.md`, [
      brandHeader(t.name),
      `## Style Overview`, '', t.body, '',
      `## Practice`, '', 'Like Qi Gong, Tai Chi is best learned from a qualified teacher in person. Online resources can support but not replace direct instruction.',
      brandFooter(SITE + '/learn/energy-practices')
    ].join('\n'))
  }
  for (const y of YOGA_BY_ELEMENT) {
    write(`08-energy-practices/yoga/${y.slug}.md`, [
      brandHeader(`Yoga for the ${y.element} Element`),
      `## Quick Answer`, '', `Yoga sequences matched to the ${y.element} element constitutional pattern. Useful for ${y.element}-deficient or ${y.element}-excess profiles.`, '',
      `## Practice Approach`, '', y.body, '',
      `## When to Use This`, '', 'These recommendations work best when paired with a complete Energy Chart reading. Use the [Energy Chart Calculator](' + SITE + '/tools/energy-chart-calculator) to identify your dominant and deficient elements.',
      brandFooter(SITE + '/learn/energy-practices')
    ].join('\n'))
  }
  for (const b of BREATHWORK) {
    write(`08-energy-practices/breathwork/${b.slug}.md`, [
      brandHeader(b.name),
      `## Description`, '', b.body, '',
      `## Cautions`, '', 'Breathwork affects nervous system state, blood pressure, and consciousness. Practice gently. Cease and consult a healthcare provider if dizziness, chest discomfort, or panic arises. Pregnant practitioners and those with cardiovascular or psychiatric conditions should consult professionals before practicing intensive breathwork.',
      brandFooter(SITE + '/learn/energy-practices')
    ].join('\n'))
  }
  for (const s of SOUND_HEALING) {
    write(`08-energy-practices/sound-healing/${s.slug}.md`, [
      brandHeader(s.name),
      `## Description`, '', s.body, '',
      `## Element Matching`, '', 'In TCM-aligned sound healing, the Five Tone system (五音疗法) matches specific frequencies to the Five Element organ systems. The platform recommends sound healing modalities based on a user\'s elemental constitution.',
      brandFooter(SITE + '/learn/energy-practices')
    ].join('\n'))
  }
}

// =========================================================================
// TCM EXPANDED — theory (7) + modalities (6) + patterns (7) + seasonal (6) = 26 files
// =========================================================================

const TCM_THEORY = [
  { slug: 'qi', name: 'Qi (气) in TCM', body: 'In TCM, Qi has multiple subtypes: *Yuan Qi* (元气, source qi from the kidneys), *Zong Qi* (宗气, ancestor qi from the chest), *Ying Qi* (营气, nutritive qi traveling in vessels), *Wei Qi* (卫气, defensive qi at the surface), and others. Qi flows through meridians and supports all physiological functions.' },
  { slug: 'blood', name: 'Blood (血) in TCM', body: 'In TCM, *Xue* (Blood) is more than the physical fluid — it carries qi, nourishes tissues, and is closely linked to *shen* (spirit). Common Blood patterns include Blood Deficiency (xue xu) and Blood Stasis (xue yu).' },
  { slug: 'jing', name: 'Jing (精) — Essence', body: 'The most refined form of qi, stored in the kidneys. Inherited from parents (prenatal jing) and supplemented by food and air (postnatal jing). Determines constitutional vitality, growth, reproduction, and longevity. Cannot be replenished once spent — making jing conservation a core principle of Daoist longevity practice.' },
  { slug: 'shen', name: 'Shen (神) — Spirit', body: 'The highest expression of qi, housed in the heart. Visible in the eyes (clarity), speech (lucidity), and presence of mind. Cultivated through meditation, ethical living, and care of the heart-mind. Disruption of shen manifests as anxiety, scattered thinking, insomnia, or psychological symptoms.' },
  { slug: 'jinye', name: 'Jin-Ye (津液) — Body Fluids', body: 'The body fluids in TCM. *Jin* (thinner fluids) moisten the skin, sense organs, and surface tissues. *Ye* (thicker fluids) lubricate joints, brain, and inner organs. Imbalances produce dryness or dampness symptoms.' },
  { slug: 'yin-yang-tcm', name: 'Yin and Yang in TCM Diagnosis', body: 'TCM diagnostic patterns are organized along the Yin-Yang axis. Yin patterns: cold, deficiency, interior, chronic. Yang patterns: heat, excess, exterior, acute. Treatment aims to restore Yin-Yang balance.' },
  { slug: 'six-evils', name: 'Six External Pathogenic Factors (六淫)', body: 'TCM identifies six external pathogenic influences: Wind (风), Cold (寒), Summer Heat (暑), Dampness (湿), Dryness (燥), Fire (火). Each produces characteristic patterns when it invades the body.' }
]

const TCM_MODALITIES = [
  { slug: 'acupuncture', name: 'Acupuncture (针灸)', body: 'The insertion of fine sterile needles into specific points along the meridians to regulate qi flow. Practiced for over 2,000 years. Modern research has documented effects on pain, nausea, anxiety, and other conditions.' },
  { slug: 'moxibustion', name: 'Moxibustion (灸法)', body: 'The therapeutic burning of dried mugwort (*Artemisia argyi*) on or near acupuncture points. Warms and moves qi, particularly effective for cold/deficiency patterns.' },
  { slug: 'cupping', name: 'Cupping Therapy (拔罐)', body: 'The application of suction cups to the skin to draw qi and blood to the surface, releasing stagnation. Common after-mark "cupping bruises" indicate the depth of stasis being released.' },
  { slug: 'herbal-medicine', name: 'Chinese Herbal Medicine (中药)', body: 'The largest and most complex of TCM modalities. Uses thousands of substances (plants, minerals, animal products) in carefully formulated combinations. Each formula addresses a specific TCM pattern. The *Bencao Gangmu* (1578) catalogs nearly 1,900 substances.' },
  { slug: 'dietary-therapy', name: 'Chinese Dietary Therapy (食疗)', body: 'The use of food as medicine, organized by TCM principles: each food has thermal nature (cold/cool/neutral/warm/hot), flavor (sour/bitter/sweet/pungent/salty), and organ affinity. Eating is matched to season, constitution, and presenting patterns.' },
  { slug: 'tuina', name: 'Tuina (推拿) — Chinese Medical Massage', body: 'Manual therapy combining massage, acupressure, and joint manipulation along TCM meridian theory. Effective for musculoskeletal conditions and many internal disorders.' }
]

const TCM_PATTERNS = [
  { slug: 'yin-deficiency', name: 'Yin Deficiency (阴虚)', body: 'Insufficient yin produces "empty heat" — symptoms include night sweats, dry mouth, low-grade afternoon fever, restlessness, red tongue with little coating. Common patterns: Kidney Yin Deficiency, Lung Yin Deficiency.' },
  { slug: 'yang-deficiency', name: 'Yang Deficiency (阳虚)', body: 'Insufficient yang produces cold patterns — cold limbs, fatigue, low libido, frequent urination, pale tongue. Common patterns: Kidney Yang Deficiency, Spleen Yang Deficiency.' },
  { slug: 'qi-stagnation', name: 'Qi Stagnation (气滞)', body: 'Qi flow obstructed — distending pain that moves around, mood changes, sighing, sensation of fullness. Most commonly Liver Qi Stagnation, manifesting in stress and emotional friction.' },
  { slug: 'blood-stasis', name: 'Blood Stasis (血瘀)', body: 'Blood flow obstructed — fixed sharp stabbing pain, dark complexion, purple tongue. Can result from injury, chronic qi stagnation, or cold invasion.' },
  { slug: 'dampness', name: 'Dampness (湿)', body: 'Excess fluid pathology — heaviness, lethargy, swelling, cloudy fluids, sticky tongue coating. Often results from spleen weakness, dietary patterns, or environmental damp.' },
  { slug: 'heat', name: 'Heat (热)', body: 'Excess yang or fire pathology — fever, redness, irritability, thirst, yellow secretions, red tongue with yellow coating. Can be excess heat or empty heat (from yin deficiency).' },
  { slug: 'cold', name: 'Cold (寒)', body: 'Excess yin or insufficient yang — cold limbs, pale complexion, clear secretions, preference for warmth. Can be exterior (recent cold invasion) or interior (chronic).' }
]

const TCM_SEASONAL = [
  { slug: 'spring', name: 'Spring in TCM (Wood Season)', body: 'Spring (Lichun through Lixia) is Wood season, governed by Liver and Gallbladder. Recommended: rise early, exercise outdoors, eat young leafy greens, support liver smooth flow. Common pitfalls: liver qi stagnation flares; allergies; emotional irritability.' },
  { slug: 'summer', name: 'Summer in TCM (Fire Season)', body: 'Summer (Lixia through Liqiu) is Fire season, governed by Heart and Small Intestine. Recommended: stay hydrated, eat cooling foods (watermelon, mung beans), sleep slightly later but rise with the sun, calm the heart-mind. Pitfalls: summer heat, heart-fire excess.' },
  { slug: 'late-summer', name: 'Late Summer in TCM (Earth Season)', body: 'A short transitional period between Summer and Autumn (around Liqiu) — Earth season, governed by Spleen and Stomach. Recommended: warm cooked foods, reduce raw and cold, support digestion. Pitfalls: dampness, digestive weakness.' },
  { slug: 'autumn', name: 'Autumn in TCM (Metal Season)', body: 'Autumn (Liqiu through Lidong) is Metal season, governed by Lung and Large Intestine. Recommended: nourish lung yin (pears, white fungus), early to bed, breathing practices, gather inward. Pitfalls: lung dryness, melancholy, immune vulnerability.' },
  { slug: 'winter', name: 'Winter in TCM (Water Season)', body: 'Winter (Lidong through Lichun) is Water season, governed by Kidney and Bladder. Recommended: rest more, warming foods, support kidney essence (black foods, walnuts), conserve energy. Pitfalls: cold invasion, kidney depletion, depressive patterns.' },
  { slug: 'body-clock', name: 'Chinese Body Clock (子午流注)', body: 'TCM tracks how qi moves through the 12 main meridians in 2-hour windows across the 24-hour day. Each organ has a peak window when its qi is strongest, and an opposite window 12 hours later when it is weakest. Aligning sleep, exercise, meals, and challenging work with this clock supports optimal health.' }
]

function genTCM() {
  for (const t of TCM_THEORY) {
    write(`06-tcm/theory/${t.slug}.md`, [
      brandHeader(t.name),
      `## Description`, '', t.body, '',
      `## Place in TCM`, '', 'This concept is foundational to TCM practice. It interacts with the broader theoretical framework of Yin-Yang, Five Elements, and meridian theory.',
      brandFooter(SITE + '/learn/tcm', ['*Huangdi Neijing Suwen* (《黄帝内经·素问》)', '*Huangdi Neijing Lingshu* (《黄帝内经·灵枢》)', '*Nanjing* (《难经》)'])
    ].join('\n'))
  }
  for (const m of TCM_MODALITIES) {
    write(`06-tcm/modalities/${m.slug}.md`, [
      brandHeader(m.name),
      `## What This Is`, '', m.body, '',
      `## Practitioner Required`, '', 'This modality requires training and licensing in most jurisdictions. Find a qualified practitioner — credentialing bodies include NCCAOM (US), British Acupuncture Council (UK), and equivalent national associations elsewhere.',
      `## Important`, '', 'This article describes the modality in cultural and educational context. It is not medical advice. Discuss any planned TCM treatment with both a licensed TCM practitioner and your conventional healthcare provider, especially when managing diagnosed conditions.',
      brandFooter(SITE + '/learn/tcm', ['*Zhenjiu Dacheng* (《针灸大成》)', '*Bencao Gangmu* (《本草纲目》)', 'WHO ICD-11 Chapter 26 (Traditional Medicine Conditions)'])
    ].join('\n'))
  }
  for (const p of TCM_PATTERNS) {
    write(`06-tcm/patterns/${p.slug}.md`, [
      brandHeader(p.name),
      `## Description`, '', p.body, '',
      `## Important`, '', 'TCM pattern diagnosis is the work of trained practitioners. Self-diagnosis using TCM concepts is unreliable. This article describes the pattern in educational context only.',
      brandFooter(SITE + '/learn/tcm')
    ].join('\n'))
  }
  for (const s of TCM_SEASONAL) {
    write(`06-tcm/seasonal/${s.slug}.md`, [
      brandHeader(s.name),
      `## Description`, '', s.body, '',
      `## Practice`, '', 'Seasonal living in TCM is a foundational health practice — far gentler and lower-risk than modality-based treatment. Anyone can apply seasonal principles to diet, sleep, exercise, and stress management.',
      brandFooter(SITE + '/learn/tcm')
    ].join('\n'))
  }
}

// =========================================================================
// FIVE ELEMENTS APPLICATIONS (9 files)
// =========================================================================

const FE_APPS = [
  { slug: 'personality', name: 'Five Elements & Personality', body: 'Each of the Five Elements expresses through a distinct personality archetype. Wood: pioneering, decisive. Fire: expressive, joyful. Earth: nurturing, grounded. Metal: precise, principled. Water: introspective, wise. Most people have a dominant element with secondary influences from one or two others.' },
  { slug: 'emotions', name: 'Five Elements & Emotions', body: 'TCM correlates each element with a primary emotion. Wood: anger and determination. Fire: joy and excitement. Earth: worry and compassion. Metal: grief and clarity. Water: fear and wisdom. Each emotion in moderation is healthy; in excess or chronic suppression, it disrupts the corresponding organ.' },
  { slug: 'organs', name: 'Five Elements & Organ Systems', body: 'Each element governs a Yin-Yang organ pair. Wood: Liver/Gallbladder. Fire: Heart/Small Intestine. Earth: Spleen/Stomach. Metal: Lung/Large Intestine. Water: Kidney/Bladder. The element-organ correspondence is the basis of TCM diagnosis and treatment.' },
  { slug: 'relationships', name: 'Five Elements in Relationships', body: 'Element compatibility is more nuanced than year-zodiac compatibility. Two charts can have the same year sign but very different elemental balances and Day Masters. The Generating Cycle relationships (Wood feeds Fire, etc.) tend to feel supportive; the Controlling Cycle relationships (Wood breaks Earth, etc.) tend to feel structural-but-tense.' },
  { slug: 'career', name: 'Five Elements & Career Fit', body: 'Different elements favor different career arcs. Wood: leadership, founders, advocacy. Fire: performance, marketing, public roles. Earth: education, hospitality, real estate. Metal: finance, surgery, refinement-based work. Water: research, philosophy, strategy. Most people work best in a career that engages their dominant element while drawing on a supporting element.' },
  { slug: 'seasons', name: 'Five Elements & the Seasons', body: 'Wood = Spring. Fire = Summer. Earth = Late Summer (a short transitional period). Metal = Autumn. Water = Winter. TCM practice aligns daily living with seasonal energy: rising with the seasonal sun, eating seasonally, exercising appropriately to season.' },
  { slug: 'foods', name: 'Five Elements & Food', body: 'Each element has corresponding flavors and food types. Wood: sour (lemon, vinegar, leafy greens). Fire: bitter (dark chocolate, dandelion greens). Earth: sweet (squash, sweet potato, grains). Metal: pungent (ginger, onions, radishes). Water: salty (seaweed, miso, black beans). Eating across all five flavors supports balanced organ function.' },
  { slug: 'colors', name: 'Five Elements & Colors', body: 'Wood: green. Fire: red. Earth: yellow/brown. Metal: white/silver. Water: black/dark blue. Wearing or surrounding yourself with a color amplifies that element\'s energy. Color choices in interior design (Feng Shui) and clothing are quietly tuning your elemental field.' },
  { slug: 'music', name: 'Five Elements & Music (五音)', body: 'The Chinese pentatonic scale corresponds to the Five Elements: gong 宫 (Earth), shang 商 (Metal), jue 角 (Wood), zhi 徵 (Fire), yu 羽 (Water). Sound healing using these tones is matched to the practitioner\'s elemental imbalance.' }
]

function genFEApps() {
  for (const a of FE_APPS) {
    write(`03-five-elements/applications/${a.slug}.md`, [
      brandHeader(a.name),
      `## Quick Answer`, '', a.body.split('.')[0] + '.', '',
      `## Detail`, '', a.body, '',
      `## Application`, '', 'See your personal elemental distribution at the [Energy Chart Calculator](' + SITE + '/tools/energy-chart-calculator).',
      brandFooter(SITE + '/learn/five-elements')
    ].join('\n'))
  }
}

// =========================================================================
// FOUNDATIONS EXPANDED (8 more)
// =========================================================================

const MORE_FOUNDATIONS = [
  { slug: 'taiji', title: 'Taiji (太极) — The Supreme Ultimate', body: 'The Taiji is the undifferentiated unity from which Yin and Yang arise. Visualized as the famous Taijitu (太极图) symbol — the circle divided into Yin (dark) and Yang (light) halves, each containing a seed of the other. The Taiji represents the dynamic dance of polarity that gives rise to all phenomena. Tai Chi (the martial art) takes its name from this principle: every movement contains both Yin and Yang in continuous transformation.' },
  { slug: 'wuji', title: 'Wuji (无极) — The Limitless', body: 'The "limitless" or "without ridgepole" — the formless, undifferentiated ground prior to even Taiji. The unmanifest from which Taiji emerges. In Daoist cosmology: Wuji → Taiji → Yin and Yang → Five Elements → Ten Thousand Things. Wuji practice (often standing meditation) aims to return consciousness to this primordial state of pure potential.' },
  { slug: 'wu-wei', title: 'Wu Wei (无为) — Effortless Action', body: 'Often translated as "non-action," but more accurately means "action in accord with the natural flow of qi." The opposite of Wu Wei is forcing — pushing against what wants to happen. The skilled practitioner of Wu Wei accomplishes much without strain because their action aligns with the situation\'s natural unfolding.' },
  { slug: 'dao', title: 'Dao (道) — The Way', body: 'The fundamental ordering principle of the universe. Source of the Daodejing\'s opening: "The Dao that can be spoken is not the eternal Dao." Dao is both the totality of all phenomena and the underlying pattern by which they unfold. Dao is not a deity to worship but a way to align with — through observation, contemplation, ethical living, and skillful practice.' },
  { slug: 'de', title: 'De (德) — Virtue / Integrity', body: 'The manifestation of Dao in a person\'s character. Often translated "virtue," but closer to "integrity" or "potency." A person of De acts in accord with Dao not through forced moral effort but through cultivated alignment — the right action flows naturally from who they have become.' },
  { slug: 'sheng-cycle', title: 'Sheng Cycle (相生) — Generating Cycle', body: 'The Generating Cycle of the Five Elements: Wood feeds Fire (wood burns), Fire creates Earth (ash), Earth bears Metal (minerals), Metal carries Water (mineral water; metal vessels hold water), Water nourishes Wood (rain feeds plants). This cycle represents support, growth, and natural flow. In TCM, Sheng relationships are productive and nurturing.' },
  { slug: 'ke-cycle', title: 'Ke Cycle (相克) — Controlling Cycle', body: 'The Controlling Cycle of the Five Elements: Wood breaks Earth (roots penetrate soil), Earth absorbs Water (dams), Water extinguishes Fire, Fire melts Metal, Metal cuts Wood. This cycle represents necessary structural tension. Without Ke relationships, the Sheng cycle would produce uncontrolled accumulation. Ke is not destruction but discipline.' },
  { slug: 'ten-thousand-things', title: 'The Ten Thousand Things (万物)', body: 'A classical Chinese expression for "all phenomena" — everything that exists, manifests, and changes. The Daodejing describes cosmogenesis: "The Dao gives birth to One; One gives birth to Two; Two gives birth to Three; Three gives birth to the Ten Thousand Things." The phrase reflects a worldview in which countless particulars arise from a unified ground.' }
]

function genMoreFoundations() {
  for (const f of MORE_FOUNDATIONS) {
    write(`00-foundations/${f.slug}.md`, [
      brandHeader(f.title),
      `## Description`, '', f.body, '',
      `## Place in Chinese Cosmology`, '', 'This concept is foundational to all subsequent Chinese metaphysical and medical systems — including Yin Yang theory, Five Element theory, BaZi astrology, TCM, and Feng Shui.',
      brandFooter(SITE + '/learn/yin-yang', ['*Daodejing* (《道德经》)', '*Zhuangzi* (《庄子》)', '*Yijing* (《易经》)'])
    ].join('\n'))
  }
}

// =========================================================================
// GLOSSARY EXPANDED (~120 more terms)
// =========================================================================

const GLOSSARY_EXPANDED = [
  // More astrology
  { slug: 'liu-jia', cat: 'astrology', term: 'Liu Jia (六甲)', def: 'The six "Jia" days in the sexagenary cycle — Jia Zi, Jia Xu, Jia Shen, Jia Wu, Jia Chen, Jia Yin — used in classical date selection.' },
  { slug: 'liu-yi', cat: 'astrology', term: 'Liu Yi (六乙)', def: 'The six "Yi" days in the sexagenary cycle. Used alongside Liu Jia in classical date selection methodology.' },
  { slug: 'tai-sui', cat: 'astrology', term: 'Tai Sui (太岁)', def: 'The "Grand Duke" of the year — a deity associated with the year animal in Chinese astrology. Different yearly Tai Sui rule different years; offending the Tai Sui (e.g., construction in the wrong direction) is traditionally avoided.' },
  { slug: 'ben-ming-nian', cat: 'astrology', term: 'Ben Ming Nian (本命年)', def: 'A person\'s "own zodiac year" — when the year sign matches their birth year sign. Occurs every 12 years. Traditionally a year of self-examination, modesty, and protective practices.' },
  { slug: 'liu-he', cat: 'astrology', term: 'Liu He (六合)', def: 'The Six Harmonies — six pairs of Earthly Branches that form harmonious bonds across the zodiac wheel.' },
  { slug: 'an-xing', cat: 'astrology', term: 'An Xing (暗星)', def: 'Hidden stars in BaZi — specific stem-branch combinations carrying particular symbolic meanings (e.g., Tian Yi Gui Ren — celestial nobility).' },
  { slug: 'tian-yi-gui-ren', cat: 'astrology', term: 'Tian Yi Gui Ren (天乙贵人)', def: 'Celestial Nobility — an auspicious "star" in BaZi indicating mentor support and protection.' },
  { slug: 'wen-chang', cat: 'astrology', term: 'Wen Chang (文昌)', def: 'The "Literary Star" in Chinese astrology — associated with academic and literary success.' },
  { slug: 'tao-hua', cat: 'astrology', term: 'Tao Hua (桃花)', def: '"Peach Blossom" — a romantic-attraction "star" in BaZi, indicating charm and romantic appeal.' },
  { slug: 'yi-ma', cat: 'astrology', term: 'Yi Ma (驿马)', def: '"Travel Horse" — a "star" in BaZi indicating mobility, travel, and frequent change.' },
  { slug: 'kong-wang', cat: 'astrology', term: 'Kong Wang (空亡)', def: '"Emptiness" — branches that are "void" relative to a particular pillar in the sexagenary cycle. A nuanced classical concept indicating where energy is depleted.' },
  { slug: 'yi-jing-divination', cat: 'astrology', term: 'I Ching Divination', def: 'The practice of consulting the Book of Changes by generating a hexagram (with yarrow stalks, coins, or other methods) and reading its interpretation in response to a sincere question.' },
  { slug: 'na-yin', cat: 'astrology', term: 'Na Yin (纳音)', def: 'A classical system assigning each of the 60 jiazi to a specific "sound element" — a refinement of the basic stem-branch elemental analysis.' },
  // More philosophy
  { slug: 'yangsheng', cat: 'philosophy', term: 'Yangsheng (养生)', def: 'Literally "nourishing life" — the broad Chinese tradition of health cultivation through diet, exercise, breath, and mental discipline.' },
  { slug: 'wu-de', cat: 'philosophy', term: 'Wu De (五德)', def: 'The Five Virtues correspondence — each Element corresponds to a moral quality: Wood = benevolence, Fire = propriety, Earth = trustworthiness, Metal = righteousness, Water = wisdom.' },
  { slug: 'tian-ren-he-yi', cat: 'philosophy', term: 'Tian Ren He Yi (天人合一)', def: '"Heaven and humanity united as one" — the foundational Chinese view that human beings are not separate from the cosmos but participate in its patterns.' },
  { slug: 'cheng-yi', cat: 'philosophy', term: 'Cheng (诚) — Sincerity', def: 'A central concept in Confucian philosophy meaning sincerity, integrity, and authentic alignment between inner state and outer expression.' },
  { slug: 'zhongyong', cat: 'philosophy', term: 'Zhongyong (中庸) — The Doctrine of the Mean', def: 'A classical Confucian text and concept emphasizing balance, equilibrium, and the avoidance of extremes.' },
  { slug: 'ren', cat: 'philosophy', term: 'Ren (仁) — Benevolence', def: 'The central virtue of Confucian ethics — humaneness, compassion, the quality of being fully human.' },
  { slug: 'li-ritual', cat: 'philosophy', term: 'Li (礼) — Ritual / Propriety', def: 'Right conduct in social relationships. A Confucian principle complementing inner virtue (ren) with outer form.' },
  { slug: 'yi-righteousness', cat: 'philosophy', term: 'Yi (义) — Righteousness', def: 'Doing what is right; moral courage. A Confucian virtue paired with ren and li.' },
  { slug: 'xin', cat: 'philosophy', term: 'Xin (心) — Heart-Mind', def: 'In Chinese philosophy, the heart and mind are not separated — *xin* refers to the integrated heart-mind that thinks, feels, and intuits.' },
  // More TCM
  { slug: 'wu-zang', cat: 'tcm', term: 'Wu Zang (五脏)', def: 'The Five Yin Organs — Liver, Heart, Spleen, Lung, Kidney. Storage organs that refine and store the substances of life.' },
  { slug: 'liu-fu', cat: 'tcm', term: 'Liu Fu (六腑)', def: 'The Six Yang Organs — Gallbladder, Small Intestine, Stomach, Large Intestine, Bladder, Triple Burner. Hollow organs of transformation and transit.' },
  { slug: 'triple-burner', cat: 'tcm', term: 'Triple Burner (三焦)', def: 'Sanjiao — a TCM "organ" without a Western anatomical equivalent. Governs water metabolism across three regions of the torso (upper, middle, lower).' },
  { slug: 'four-examinations', cat: 'tcm', term: 'Four Examinations (四诊)', def: 'The four methods of TCM diagnosis: looking (wang), listening/smelling (wen), asking (wen), and palpation/pulse (qie).' },
  { slug: 'eight-principles', cat: 'tcm', term: 'Eight Principles (八纲)', def: 'The fundamental TCM diagnostic framework: Yin/Yang, Interior/Exterior, Cold/Heat, Deficiency/Excess.' },
  { slug: 'wei-qi', cat: 'tcm', term: 'Wei Qi (卫气)', def: 'Defensive qi — protects the body surface against external pathogens. Strong wei qi means strong immunity in TCM terms.' },
  { slug: 'ying-qi', cat: 'tcm', term: 'Ying Qi (营气)', def: 'Nutritive qi — flows in the vessels with blood, nourishes tissues.' },
  { slug: 'yuan-qi', cat: 'tcm', term: 'Yuan Qi (元气)', def: 'Original or source qi — derived from the kidneys, foundational to constitutional vitality.' },
  { slug: 'zheng-qi', cat: 'tcm', term: 'Zheng Qi (正气)', def: 'Upright qi — the body\'s overall functional capacity. Strong zheng qi resists disease.' },
  { slug: 'xie-qi', cat: 'tcm', term: 'Xie Qi (邪气)', def: 'Pathogenic qi — any external or internal influence that disrupts health.' },
  { slug: 'damp-heat', cat: 'tcm', term: 'Damp-Heat (湿热)', def: 'A combined TCM pattern of dampness and heat — common in liver-gallbladder, large intestine, and bladder presentations.' },
  // More practices
  { slug: 'pranayama', cat: 'practices', term: 'Pranayama (呼吸法)', def: 'Yogic breath cultivation. Various pranayama techniques regulate the breath to influence consciousness, energy, and body.' },
  { slug: 'asana', cat: 'practices', term: 'Asana (体位)', def: 'Yogic postures. Originally meaning "seat" (a stable seat for meditation), asana now refers to the wide repertoire of physical postures in modern yoga.' },
  { slug: 'kirtan', cat: 'practices', term: 'Kirtan', def: 'Devotional call-and-response chanting in the Bhakti tradition of yoga. A community practice of singing sacred names and phrases.' },
  { slug: 'satsang', cat: 'practices', term: 'Satsang', def: '"Company of truth" — gathering in the presence of teaching, often around a teacher or for shared spiritual practice.' },
  { slug: 'sangha', cat: 'practices', term: 'Sangha', def: 'The Buddhist community — one of the three jewels of Buddhism alongside the Buddha and the Dharma.' },
  { slug: 'metta', cat: 'practices', term: 'Metta (慈) — Loving-Kindness Meditation', def: 'A Buddhist meditation cultivating boundless friendliness toward all beings, beginning with oneself and extending outward.' },
  { slug: 'shamatha', cat: 'practices', term: 'Shamatha (止)', def: 'Calm-abiding meditation in the Buddhist tradition — concentration practices that develop mental stability and one-pointedness.' },
  { slug: 'vipassana', cat: 'practices', term: 'Vipassana (观)', def: 'Insight meditation in the Buddhist tradition — observing the changing nature of experience to realize impermanence, suffering, and non-self.' },
  { slug: 'zazen-prac', cat: 'practices', term: 'Zazen (坐禅)', def: '"Seated Zen" — the foundational meditation practice of Zen Buddhism. Stable, alert, attentive sitting.' },
  { slug: 'dao-yin', cat: 'practices', term: 'Dao Yin (导引)', def: '"Guiding and stretching" — a foundational Chinese movement-and-breath practice that predates and informs Qi Gong.' },
  // More feng-shui
  { slug: 'feishingstars', cat: 'feng-shui', term: 'Flying Stars (玄空飞星)', def: 'A complex Compass School Feng Shui system tracking nine numerical "stars" through 20-year cycles, applied to building floor plans.' },
  { slug: 'eight-mansions', cat: 'feng-shui', term: 'Eight Mansions (八宅)', def: 'A Compass School Feng Shui system assigning each person a "kua" number that aligns with auspicious and inauspicious directions.' },
  { slug: 'kua-number', cat: 'feng-shui', term: 'Kua Number', def: 'In the Eight Mansions Feng Shui system, a person\'s kua number is calculated from birth year and sex; it determines their personally favorable directions.' },
  { slug: 'east-west-group', cat: 'feng-shui', term: 'East and West Group', def: 'Eight Mansions divides people into "East Group" (kua 1, 3, 4, 9) and "West Group" (kua 2, 5, 6, 7, 8) — each with different favorable directions.' },
  { slug: 'water-feature', cat: 'feng-shui', term: 'Water Feature', def: 'A Feng Shui enhancement — small fountain or aquarium — used to activate wealth or career sectors. Must be sized appropriately to the room and well-maintained.' },
  { slug: 'wind-chime', cat: 'feng-shui', term: 'Wind Chime', def: 'A Feng Shui adjustment that breaks up rushing qi and adds gentle metal-element sound. Best in metal-element sectors or where qi flow is too fast.' },
  // More iching
  { slug: 'eight-trigrams', cat: 'iching', term: 'Eight Trigrams (八卦 Bagua)', def: 'The eight foundational three-line figures of the I Ching: Qian, Dui, Li, Zhen, Xun, Kan, Gen, Kun. Combined to form the 64 hexagrams.' },
  { slug: 'sixty-four-hexagrams', cat: 'iching', term: '64 Hexagrams (六十四卦)', def: 'The 64 six-line figures of the I Ching, each formed by stacking two trigrams. Each carries a name, judgment, image, and line interpretations.' },
  { slug: 'king-wen-sequence', cat: 'iching', term: 'King Wen Sequence', def: 'The traditional ordering of the 64 hexagrams attributed to King Wen of the Zhou dynasty (c. 1100 BCE). Used in nearly all I Ching translations.' },
  { slug: 'ten-wings', cat: 'iching', term: 'Ten Wings (十翼)', def: 'Ten commentarial appendices to the Yijing, traditionally associated with Confucius. They form the *Yi Zhuan* (Commentaries on the Changes).' },
  { slug: 'judgment', cat: 'iching', term: 'Judgment (彖辞)', def: 'The brief overall statement attached to each hexagram in the I Ching, summarizing its essential meaning.' },
  { slug: 'image', cat: 'iching', term: 'Image (象辞)', def: 'A short commentary attached to each hexagram describing the symbolic image of its trigram structure and what it suggests for the noble person.' },
  { slug: 'line-statements', cat: 'iching', term: 'Line Statements (爻辞)', def: 'Brief interpretations attached to each of the six lines of every hexagram, read when those lines are "changing" in a divination.' },
  { slug: 'yarrow-method', cat: 'iching', term: 'Yarrow Stalk Method', def: 'The classical method of consulting the I Ching using 50 yarrow stalks divided through a precise procedure repeated six times to generate a hexagram.' },
  { slug: 'three-coin-method', cat: 'iching', term: 'Three Coin Method', def: 'A simpler consultation method using three coins thrown six times. Each throw generates one line of the hexagram.' }
]

function genGlossaryExpanded() {
  for (const term of GLOSSARY_EXPANDED) {
    write(`01-glossary/${term.cat}/${term.slug}.md`, [
      brandHeader(term.term),
      `## Definition`, '', term.def, '',
      `## Category`, '', `This term belongs to the **${term.cat}** domain. For related terms, see the [${term.cat} glossary](.).`, '',
      `## Where to Learn More`, '', `For long-form treatment of this concept, see the relevant [Learn pillar](${SITE}/learn).`,
      brandFooter(SITE + '/learn')
    ].join('\n'))
  }
}

// =========================================================================
// RUN ALL
// =========================================================================

console.log('Phase 2: filling Feng Shui, Energy Practices, TCM, applications, and expanded glossary...')
genFengShui()
console.log(`✓ Feng Shui (${count})`)
genPractices()
console.log(`✓ Energy Practices (${count})`)
genTCM()
console.log(`✓ TCM expanded (${count})`)
genFEApps()
console.log(`✓ Five Elements applications (${count})`)
genMoreFoundations()
console.log(`✓ More Foundations (${count})`)
genGlossaryExpanded()
console.log(`✓ Glossary expanded (${count})`)

console.log(`\n=== Phase 2 added ${count} files ===`)
