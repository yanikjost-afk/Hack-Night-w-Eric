const photos = [
  { file: 'swim', alt: 'A swimming pool', match: /weiher|schwimm|swim|cold plunge|bathing/i },
  { file: 'coffee', alt: 'A café counter', match: /coffee|espresso|café|kaffee|barista/i },
  { file: 'food', alt: 'A kitchen counter set up for cooking', match: /bratwurst|food|cooking|cook|baking|chocolate|tasting|recipe|brunch/i },
  { file: 'outdoors', alt: 'Hikers on a mountain trail', match: /outdoor|hik\w*|camp\w*|ski\w*|mountain|travel|sport|garden|trail/i },
  { file: 'books', alt: 'A library filled with books', match: /book|read\w*|mystery|novel|poetry|abbey|bibliothek/i },
]
const gift = { file: 'gift', alt: 'Wrapped gifts' }

export function photoFor(idea) {
  if (idea.image) return { src: idea.image, alt: idea.title }
  const photo = [idea.title, idea.category, idea.description]
    .map(field => photos.find(item => item.match.test(field))).find(Boolean) ?? gift
  return { src: `assets/gift-photos/${photo.file}.webp`, alt: photo.alt }
}

export function swipeTitle(idea) {
  if (idea.shortTitle) return idea.shortTitle
  const words = idea.title.replace(/^(?:a|an|the)\s+/i, '').split(/\s+/)
  if (words.length <= 6) return words.join(' ')
  const brief = words.slice(0, 6)
  while (brief.length > 3 && /^(and|or|in|of|with|for|to|from|at)$/i.test(brief.at(-1))) brief.pop()
  return brief.join(' ')
}

const stGallen = [
  {
    id: 'stgallen-bratwurst',
    title: 'An OLMA bratwurst tasting menu',
    shortTitle: 'OLMA bratwurst tasting',
    price: 30,
    style: 'experience',
    description: 'Pick two St. Gallen butcher shops or grills. Split a bratwurst and Bürli at each and make a scorecard for snap, juiciness, and bread.',
    reason: 'A local food lover gets an afternoon out and the deciding vote.',
    interest: /cook|food|grill|bbq|bratwurst|olma|restaurants?|tasting|pasta/i,
  },
  {
    id: 'stgallen-weihern',
    title: 'A swim lesson at Drei Weieren',
    shortTitle: 'Drei Weieren swim lesson',
    price: 65,
    style: 'experience',
    description: 'Wrap a homemade voucher for a summer swim lesson. Ask a local instructor about an outdoor session at the ponds when they’re open for swimming.',
    reason: 'It gives a swimmer or outdoor enthusiast a skill to practice at a place they know.',
    interest: /swim|lake|weiher|schwimm|outdoor|fitness|sports?\b/i,
  },
  {
    id: 'stgallen-race-day',
    title: 'An OLMA piglet race day for two',
    shortTitle: 'OLMA piglet races',
    price: 50,
    style: 'experience',
    description: 'Give them a voucher for the next OLMA. Pick a race to watch, make friendly predictions, and get a fair snack afterward.',
    reason: 'It makes a day at the fair into a shared outing with a little friendly competition.',
    interest: /olma|fair|game|animal|pig|family outing/i,
  },
  {
    id: 'stgallen-abbey',
    title: 'An Abbey Library afternoon',
    shortTitle: 'Abbey Library afternoon',
    price: 28,
    style: 'experience',
    description: 'Treat them to a Stiftsbibliothek visit and a café stop. Write your gift note as if it were a manuscript from the collection.',
    reason: 'A reader or history fan gets an afternoon with the city’s oldest books.',
    interest: /read|books?|novels?|history|culture|art\b|museums?/i,
  },
  {
    id: 'stgallen-hill-walk',
    title: 'A Drei Weieren photo walk and thermos picnic',
    shortTitle: 'Drei Weieren photo walk',
    price: 16,
    style: 'experience',
    description: 'Walk up from the old town, bring a thermos, and give them five funny photo prompts to complete along the ponds.',
    reason: 'It pairs time outside with a small creative challenge you can do together.',
    interest: /hike|trail|photo|walk|outdoor|mountains?|garden/i,
  },
  {
    id: 'stgallen-robot',
    title: 'A solar mini-rover and a build afternoon',
    shortTitle: 'Solar mini-rover kit',
    price: 35,
    style: 'practical',
    description: 'Buy a small solar rover kit, tuck a picture of it into a homemade OLMA-style voucher, and set aside an afternoon to assemble it together.',
    reason: 'A tinkerer gets a hands-on project and someone to help with the fiddly bits.',
    interest: /solar|tech|robot|tinker|mak(?:e|ing)|lego|engineer|build/i,
  },
]

export function stGallenIdeas(member, preferences) {
  const history = member.past.toLowerCase()
  return stGallen.filter(idea => idea.price <= member.budget && !history.includes(idea.title.toLowerCase()))
    .map(({ interest, ...idea }) => ({
      ...idea,
      category: 'St. Gallen',
      score: Number(interest.test(member.description)) * 2 + Number(preferences.styles.includes(idea.style)),
    }))
    .sort((a, b) => b.score - a.score)
}

