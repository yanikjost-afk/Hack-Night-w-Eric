export const styles = {
  practical: 'Practical',
  experience: 'Experiences',
  personal: 'Sentimental',
  handmade: 'Handmade',
  treat: 'Little luxuries',
}

const categories = [
  {
    match: /\b(coffee|espresso|barista|cappuccino|pour[- ]?over)\b/i,
    label: 'Coffee',
    ideas: [
      ['A local coffee tasting flight', 28, 'treat', 'Three small bags from a local roaster with different tasting notes.', 'It gives them a few new coffees to explore at home.'],
      ['A café tasting date', 18, 'experience', 'Pick two local cafés and compare their signature drinks together.', 'It makes their love of coffee an afternoon you can share.'],
      ['A ceramic espresso cup', 24, 'practical', 'Choose a small handmade cup from a local potter.', 'It gives their everyday coffee ritual a personal touch.'],
      ['A brew tasting journal', 12, 'personal', 'Make space to record beans, brew methods, and favorite cafés.', 'They can revisit the little details that make a great cup.'],
    ],
  },
  {
    match: /\b(hik\w*|camp\w*|outdoors|mountains?|trekk?\w*|trail\w*|walks?)\b/i,
    label: 'Outdoors',
    ideas: [
      ['An insulated trail mug', 26, 'practical', 'Look for a compact leakproof mug that fits in a daypack.', 'It keeps a drink warm on their next outdoor adventure.'],
      ['A sunrise hike and breakfast', 15, 'experience', 'Choose a familiar route and pack a thermos and breakfast.', 'It gives them a day outside with someone they love.'],
      ['A pocket trail snack kit', 12, 'handmade', 'Pack a few favorite snacks in a reusable pouch.', 'It is a small upgrade to their time on the trail.'],
      ['A framed map of a favorite trail', 22, 'personal', 'Mark the route and add a note about a memory from the trail.', 'It celebrates a place they love exploring.'],
    ],
  },
  {
    match: /\b(cook\w*|baking|bakes?|kitchen|foodie|recipes?|bread|sourdough|pasta|chocolate|food)\b/i,
    label: 'Food & cooking',
    ideas: [
      ['A finishing-salt sampler', 21, 'treat', 'Pick three small jars with distinct flavors, such as smoked, citrus, and flaky sea salt.', 'It gives them new ways to experiment in the kitchen.'],
      ['A family recipe booklet', 10, 'handmade', 'Write out a few family favorites and add who each recipe came from.', 'It connects their interest in food to family memories.'],
      ['A market-to-table lunch', 30, 'experience', 'Shop at a local market together and use the finds to make lunch.', 'They get to enjoy the cooking as much as the meal.'],
      ['A digital kitchen scale', 24, 'practical', 'Look for a compact scale with a clear display and tare button.', 'It makes their kitchen experiments easier to repeat.'],
    ],
  },
  {
    match: /\b(book\w*|read\w*|novels?|poetry|literature|fiction|fantasy|mystery|thrillers?)\b/i,
    label: 'Reading',
    ideas: [
      ['A bookseller’s surprise pick', 24, 'personal', 'Ask an independent bookseller to choose a title based on two books they loved.', 'It makes their next read feel chosen just for them.'],
      ['A rechargeable reading light', 17, 'practical', 'Choose a warm clip-on light with a dimmer.', 'They can keep reading comfortably after the room goes dark.'],
      ['A bookshop and café date', 22, 'experience', 'Let them browse for a paperback, then spend an hour reading together over coffee.', 'It gives them time to enjoy a favorite pastime.'],
      ['A hand-decorated bookmark', 4, 'handmade', 'Use a favorite quote, a pressed leaf, or an illustration.', 'It leaves a personal note inside whatever they read next.'],
    ],
  },
  {
    match: /\b(garden\w*|plants?|vegetables?|flowers?|houseplants?|botan\w*|succulents?)\b/i,
    label: 'Gardening',
    ideas: [
      ['A windowsill herb kit', 20, 'practical', 'Put together two pots, soil, and seeds for their favorite herbs.', 'It gives them something to grow even in winter.'],
      ['A botanical garden outing', 24, 'experience', 'Pick a date and look for a winter greenhouse or seasonal exhibition.', 'It builds a shared afternoon around their love of plants.'],
      ['A propagated plant cutting', 6, 'handmade', 'Root a cutting in a small pot and include a handwritten care card.', 'It gives them a new plant with a story attached.'],
      ['A seed collection for spring', 14, 'treat', 'Choose a few local varieties suited to their growing space.', 'It gives them something to look forward to planting.'],
    ],
  },
  {
    match: /\b(paint\w*|draw\w*|art|ceramics?|potter\w*|knit\w*|crochet\w*|sew\w*|craft\w*|embroid\w*)\b/i,
    label: 'Making things',
    ideas: [
      ['A studio workshop', 48, 'experience', 'Book a beginner-friendly session in a craft related to their interests.', 'They get time, materials, and a little help trying a new technique.'],
      ['A small artist’s supply upgrade', 25, 'practical', 'Choose one quality tool or material from the medium they already use.', 'It fits into a hobby they already make time for.'],
      ['A local makers’ market afternoon', 16, 'experience', 'Plan time to browse together and pick out a small handmade piece.', 'They can discover new makers and talk about their craft.'],
      ['A framed print of their own work', 20, 'personal', 'Ask for a favorite sketch or piece and have it printed and framed.', 'It gives something they made a place on the wall.'],
    ],
  },
  {
    match: /\b(music|concert\w*|vinyl|piano|guitar|record\w*|jazz|sing\w*|drums|choir)\b/i,
    label: 'Music',
    ideas: [
      ['Tickets to a small local show', 32, 'experience', 'Pick an intimate venue and an artist in a genre they love.', 'It gives them a live evening built around the music they enjoy.'],
      ['A record-shop voucher', 30, 'treat', 'Choose an indie shop and include a couple of artist recommendations.', 'It lets them pick something they will actually listen to.'],
      ['A playlist with liner notes', 0, 'handmade', 'Put together a short playlist and write why you picked each track.', 'It connects their love of music with your shared memories.'],
    ],
  },
  {
    match: /\b(game\w*|gaming|chess|puzzles?|lego|playstation|nintendo|xbox|steam)\b/i,
    label: 'Games',
    ideas: [
      ['A pocket-sized cooperative game', 20, 'practical', 'Pick a short co-op game suited to the number of people they normally play with.', 'It adds a fresh option to game night.'],
      ['A game night made for them', 12, 'experience', 'Plan a night around their favorite games and put together a snack tray.', 'They can enjoy the games while you handle the hosting.'],
      ['A game-store gift card', 25, 'treat', 'Choose their preferred platform or favorite local shop.', 'It lets them pick from the games already on their wishlist.'],
    ],
  },
  {
    match: /\b(run\w*|cycl\w*|bik\w*|gym|fitness|yoga|sport\w*|swim\w*|ski\w*|train\w*)\b/i,
    label: 'Sport & movement',
    ideas: [
      ['A recovery ball and mobility card', 16, 'practical', 'Pick a small massage ball and make a card with their favorite stretches.', 'It fits into the routine they already have after being active.'],
      ['A class they’ve been curious about', 35, 'experience', 'Look for a single introductory class near home and let them choose a date.', 'They can try something new alongside the activities they already enjoy.'],
      ['A lightweight activity towel', 19, 'practical', 'Choose a quick-drying towel that folds down small.', 'It is easy to keep in their training bag.'],
    ],
  },
  {
    match: /\b(travel\w*|trip\w*|cities|roadtrip|backpack\w*|vacation\w*|holiday\w*)\b/i,
    label: 'Travel',
    ideas: [
      ['A pocket guide to their next destination', 20, 'personal', 'Add a few bookmarks for places they would especially enjoy.', 'It gives them something to look forward to before the trip.'],
      ['A set of lightweight packing cubes', 27, 'practical', 'Choose a compact set that fits the kind of luggage they use.', 'It helps them find things quickly on the move.'],
      ['A mini photo book from a trip', 24, 'personal', 'Pick a dozen travel photos and add a short caption to each.', 'It lets them revisit a trip that mattered to them.'],
    ],
  },
  {
    match: /\b(photo\w*|camera\w*|film|cinema|movie\w*)\b/i,
    label: 'Photography & film',
    ideas: [
      ['A print shop voucher', 25, 'personal', 'Include a note suggesting they print a favorite photo from this year.', 'It gives one of their favorite images a life off-screen.'],
      ['An independent cinema evening', 26, 'experience', 'Choose a screening they would like and go together.', 'It turns their interest in images and stories into a night out.'],
      ['A pocket photo walk challenge', 5, 'handmade', 'Write a few photo prompts on cards and pick a route to try them on.', 'It makes an ordinary afternoon into a creative outing.'],
    ],
  },
]

const universal = [
  ['A handwritten year-in-review letter', 0, 'personal', 'Write down three moments you enjoyed together this year.', 'It gives them something they can keep and read again.'],
  ['An afternoon entirely of their choosing', 0, 'experience', 'Set aside a date and let them choose an activity you can do together.', 'It gives them time together and control over the plans.'],
  ['A homemade batch of their favorite treat', 5, 'handmade', 'Make a small batch and include a handwritten recipe card.', 'It shows you remember something they look forward to.'],
  ['A favorite photo in a small frame', 14, 'personal', 'Choose a photo tied to a shared memory and write the date on the back.', 'It lets them put a memory from this year on display.'],
  ['A local treat box', 25, 'treat', 'Pick two or three small specialties from shops near you.', 'It makes a festive gift they can enjoy over the holidays.'],
  ['A personal voucher for a helpful afternoon', 0, 'practical', 'Offer to help with an errand or household project they choose.', 'It gives them some time back during a busy season.'],
  ['A handwritten voucher for a hobby afternoon', 0, 'experience', 'Ask them to pick something they enjoy and spend an afternoon joining in.', 'They get to share an interest with you and decide how the time is spent.'],
  ['A jar of favorite memories', 4, 'handmade', 'Fill a cleaned jar with folded notes, each describing one shared memory.', 'It gives them a small reminder of time you’ve spent together.'],
  ['A family story recording', 0, 'personal', 'Record family members telling a favorite story or wishing them a merry Christmas.', 'They can listen to familiar voices whenever they want.'],
]

const ignoredWords = new Set(['a', 'an', 'and', 'for', 'the', 'of', 'in', 'from', 'with', 'to', 'their'])
const words = (text) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.filter(word => !ignoredWords.has(word)) ?? []
const slug = (text) => words(text).join('-')

function overlapsPastGift(title, past) {
  const titleWords = words(title)
  return past.some(gift => {
    const giftWords = words(gift)
    return giftWords.length > 0 && giftWords.every(word => titleWords.includes(word))
  })
}

export function recommend(member, preferences) {
  const categoriesForMember = categories.filter(category => category.match.test(member.description))
  const past = member.past.split(/[,;\n]/).map(gift => gift.trim()).filter(Boolean)
  const preferenceWords = words(preferences.note).filter(word => word.length > 3)
  const options = categoriesForMember.flatMap(category => category.ideas.map(idea => ({ idea, category: category.label })))
  options.push(...universal.map(idea => ({ idea, category: 'Thoughtful gifts' })))
  return options
    .map(({ idea: [title, price, style, description, reason], category }, order) => {
      const searchable = words(`${title} ${description} ${styles[style]}`)
      const preferenceScore = Math.min(3, preferenceWords.filter(word => searchable.includes(word)).length)
      return {
        id: slug(title), title, price, style, description, reason, category, order,
        score: (category === 'Thoughtful gifts' ? 0 : 8) + (preferences.styles.includes(style) ? 4 : 0) + preferenceScore,
      }
    })
    .filter(idea => idea.price <= member.budget && !overlapsPastGift(idea.title, past))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map(({ score, order, ...idea }) => idea)
}
