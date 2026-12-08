const photos = [
  { file: 'weihern', alt: 'A swimmer in a Santa hat regrets dipping a toe in an icy lake.', caption: 'Me after saying “it’s actually quite warm”', match: /weiher|schwimm|swim|cold plunge|bathing/i },
  { file: 'bratwurst', alt: 'A snooty waiter presents bratwurst and a bread roll with silver tongs.', caption: 'Fine dining. Hold the mustard.', match: /bratwurst|\bfood\b(?!-)|cook|baking|chocolate|coffee|espresso|tasting/i },
  { file: 'olma', alt: 'Three piglets race for the lead at a fair.', caption: 'Me racing my siblings to the last present', match: /olma|piglet|games?\b|fair|concert/i },
  { file: 'outdoors', alt: 'A hiker braces as a green umbrella pulls them into the air.', caption: 'The forecast said “a light breeze”', match: /outdoor|hik\w*|camp\w*|ski\w*|mountain|travel|sport|garden/i },
  { file: 'books', alt: 'A proud reader hugs a huge book in front of the St. Gallen Abbey towers.', caption: 'Just a little holiday reading', match: /book|read\w*|mystery|novel|poetry|abbey|bibliothek/i },
]
const surprise = { file: 'surprise', alt: 'A shocked gift recipient opens an envelope containing a tiny solar-powered cart.', caption: 'When the gift card needs assembly' }

export const photoSources = [...photos, surprise].map(photo => `assets/swipe/${photo.file}.webp`)

export function photoFor(idea) {
  const { file, alt, caption } = photos.find(photo => photo.file === idea.illustration)
    ?? photos.find(photo => photo.match.test(idea.title))
    ?? photos.find(photo => photo.match.test(idea.category))
    ?? photos.find(photo => photo.match.test(idea.description))
    ?? surprise
  return { src: `assets/swipe/${file}.webp`, alt, caption }
}

const stGallen = [
  {
    id: 'stgallen-bratwurst',
    title: 'An OLMA bratwurst tasting menu',
    price: 30,
    style: 'experience',
    illustration: 'bratwurst',
    description: 'Pick two St. Gallen butcher shops or grills. Split a bratwurst and Bürli at each and make a scorecard for snap, juiciness, and bread.',
    reason: 'A local food lover gets an afternoon out and the deciding vote.',
    interest: /cook|food|grill|bbq|bratwurst|olma|restaurants?|tasting|pasta/i,
  },
  {
    id: 'stgallen-weihern',
    title: 'A swim lesson at Drei Weieren',
    price: 65,
    style: 'experience',
    illustration: 'weihern',
    description: 'Wrap a homemade voucher for a summer swim lesson. Ask a local instructor about an outdoor session at the ponds when they’re open for swimming.',
    reason: 'It gives a swimmer or outdoor enthusiast a skill to practice at a place they know.',
    interest: /swim|lake|weiher|schwimm|outdoor|fitness|sports?\b/i,
  },
  {
    id: 'stgallen-race-day',
    title: 'An OLMA piglet race day for two',
    price: 50,
    style: 'experience',
    illustration: 'olma',
    description: 'Give them a voucher for the next OLMA. Pick a race to watch, make friendly predictions, and get a fair snack afterward.',
    reason: 'It makes a day at the fair into a shared outing with a little friendly competition.',
    interest: /olma|fair|game|animal|pig|family outing/i,
  },
  {
    id: 'stgallen-abbey',
    title: 'An Abbey Library afternoon',
    price: 28,
    style: 'experience',
    illustration: 'books',
    description: 'Treat them to a Stiftsbibliothek visit and a café stop. Write your gift note as if it were a manuscript from the collection.',
    reason: 'A reader or history fan gets an afternoon with the city’s oldest books.',
    interest: /read|books?|novels?|history|culture|art\b|museums?/i,
  },
  {
    id: 'stgallen-hill-walk',
    title: 'A Drei Weieren photo walk and thermos picnic',
    price: 16,
    style: 'experience',
    illustration: 'outdoors',
    description: 'Walk up from the old town, bring a thermos, and give them five funny photo prompts to complete along the ponds.',
    reason: 'It pairs time outside with a small creative challenge you can do together.',
    interest: /hike|trail|photo|walk|outdoor|mountains?|garden/i,
  },
  {
    id: 'stgallen-robot',
    title: 'A solar mini-rover and a build afternoon',
    price: 35,
    style: 'practical',
    illustration: 'surprise',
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

