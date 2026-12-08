import { fitScore, matchesProfile, repeatsPastGift } from '../public/gift-fit.js'

// Vercel serverless function: asks Meta's Muse model (Meta Model API, OpenAI-compatible)
// for personalized gift ideas. The API key stays on the server (MODEL_API_KEY).

const API_BASE = process.env.MUSE_API_BASE || 'https://api.meta.ai/v1'
const MODEL = process.env.MUSE_MODEL || 'muse-spark-1.3'
const STYLES = ['practical', 'experience', 'personal', 'handmade', 'treat']
const STYLE_LABELS = { practical: 'practical', experience: 'experiences', personal: 'sentimental', handmade: 'handmade', treat: 'little luxuries' }
const MAX_IDEAS = 6

const ideaSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['ideas'],
  properties: {
    ideas: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['title', 'shortTitle', 'price', 'style', 'description', 'reason', 'fit', 'evidence'],
        properties: {
          title: { type: 'string', description: 'Short gift name, e.g. "A pottery glaze sampler"' },
          shortTitle: { type: 'string', description: 'Two to five words for the swipe card, e.g. "Pottery glaze sampler"' },
          price: { type: 'number', description: 'Estimated price in the given currency; 0 if free' },
          style: { type: 'string', enum: STYLES },
          description: { type: 'string', description: 'One sentence on what exactly to get or do' },
          reason: { type: 'string', description: 'One sentence on why it suits this person, referencing their profile' },
          fit: { type: 'integer', description: 'How well it matches this person, from 1 to 10' },
          evidence: { type: 'string', description: 'An exact phrase from Interests and personality that supports this gift, or an empty string if there is no direct evidence' },
        },
      },
    },
  },
}

const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
})

function buildPrompt(member, preferences) {
  const lines = [
    `Recipient: ${member.name}${member.relation ? ` (${member.relation})` : ''}`,
    `Interests and personality: ${member.description || 'not specified'}`,
    `Past gifts (do not repeat or closely duplicate): ${member.past || 'none listed'}`,
    `Maximum budget: ${member.budget} ${preferences.currency}`,
  ]
  if (preferences.styles.length) lines.push(`Giver's preferred gift styles: ${preferences.styles.map(style => STYLE_LABELS[style]).join(', ')}`)
  if (preferences.note) lines.push(`Giver's own words about how they like to give gifts: ${preferences.note}`)
  if (member.avoid.length) lines.push(`Already suggested, do not repeat: ${member.avoid.join('; ')}`)
  return `Suggest up to ${MAX_IDEAS} distinct Christmas gifts.\n\n${lines.join('\n')}\n\n`
    + 'First identify the distinct positive interests, the experience level or preferences stated for each, and anything they dislike or already own. '
    + 'Cover each distinct interest in a first pass before suggesting more gifts for the same interest. Order the final list with variety. '
    + 'Every gift must connect to a specific interest, quote the exact supporting phrase in evidence, explain how the idea fits in reason, and stay within budget. '
    + 'When the profile is detailed, omit gifts without evidence. When no interests were provided, offer a few flexible ideas with low fit scores. '
    + 'Most of the list should be surprising but useful within that hobby: specialist workshops, unusual experiences, niche tools, or a gift about a specific detail they mentioned. '
    + 'Avoid default hobby gear, generic gift cards, and small variations on the same gift unless the person specifically wants them. '
    + 'For hiking, think of a navigation challenge or an instructor-led wood-only firecraft workshop; for motorsport, think of a timed sim-racing session or a race strategy notebook. '
    + 'These are examples of specificity, not categories to use unless they match this person. Use places around St. Gallen only when they fit the idea. '
    + 'Treat classes and events as ideas to arrange. Do not invent merchants, availability, or exact current prices. '
    + 'Score suitability independently of novelty: 1–3 = little or no evidence, 4–6 = broad or uncertain, 7–8 = directly supports a stated interest, '
    + '9 = strong, specific match, 10 = exceptional match to several stated details or an exact wish. Do not give every idea the same score. '
    + (preferences.styles.length || preferences.note
      ? 'Respect the giver\'s gift preferences: most ideas should use their preferred styles, and every idea must fit their own words about how they give. '
      : 'Mix styles where it makes sense. ')
    + 'Keep the shortTitle to two to five words.'
}

function readBody(body) {
  const member = body?.member ?? {}
  const preferences = body?.preferences ?? {}
  const budget = Number(member.budget)
  return {
    member: {
      name: text(member.name, 40),
      relation: text(member.relation, 28),
      description: text(member.description, 800),
      past: text(member.past, 360),
      budget: Number.isFinite(budget) && budget >= 0 ? Math.min(budget, 100000) : NaN,
      avoid: Array.isArray(body?.avoid) ? body.avoid.map(title => text(title, 80)).filter(Boolean).slice(0, 40) : [],
    },
    preferences: {
      currency: /^[A-Z]{3}$/.test(preferences.currency) ? preferences.currency : 'CHF',
      styles: Array.isArray(preferences.styles) ? preferences.styles.filter(style => STYLES.includes(style)) : [],
      note: text(preferences.note, 240),
    },
  }
}

function cleanIdeas(raw, member) {
  const ideas = Array.isArray(raw?.ideas) ? raw.ideas : []
  return ideas
    .map(idea => {
      const evidence = text(idea?.evidence, 100)
      const grounded = matchesProfile(member.description, evidence)
      return {
        title: text(idea?.title, 80),
        shortTitle: text(idea?.shortTitle, 55),
        price: idea?.price,
        style: STYLES.includes(idea?.style) ? idea.style : 'personal',
        description: text(idea?.description, 280),
        reason: text(idea?.reason, 280),
        fit: grounded ? fitScore(idea?.fit, 7) : Math.min(4, fitScore(idea?.fit)),
        evidence: grounded ? evidence : '',
      }
    })
    .filter(idea => idea.title && idea.description && idea.reason && (!member.description || idea.evidence)
      && Number.isFinite(idea.price) && idea.price >= 0 && idea.price <= member.budget
      && !repeatsPastGift(idea.title, member.past))
    .slice(0, MAX_IDEAS)
}

export async function POST(request) {
  const apiKey = process.env.MODEL_API_KEY
  if (!apiKey) return json({ error: 'AI ideas are not set up yet. Add MODEL_API_KEY to the server environment.' }, 503)

  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid request.' }, 400)
  }
  const { member, preferences } = readBody(body)
  if (!member.name || Number.isNaN(member.budget)) return json({ error: 'A name and budget are required.' }, 400)

  let response
  try {
    response = await fetch(`${API_BASE}/chat/completions`, {
      method: 'POST',
      headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      signal: AbortSignal.timeout(45000),
      body: JSON.stringify({
        model: MODEL,
        reasoning_effort: 'low',
        max_completion_tokens: 4000,
        messages: [
          { role: 'system', content: 'You are a thoughtful gift advisor. Reply only with JSON matching the schema.' },
          { role: 'user', content: buildPrompt(member, preferences) },
        ],
        response_format: { type: 'json_schema', json_schema: { name: 'gift_ideas', strict: true, schema: ideaSchema } },
      }),
    })
  } catch (error) {
    const timedOut = error?.name === 'TimeoutError'
    return json({ error: timedOut ? 'The AI took too long to answer. Try again.' : 'Could not reach the AI.' }, 502)
  }

  if (!response.ok) {
    console.error('Muse API error', response.status, (await response.text()).slice(0, 500))
    const status = response.status === 429 ? 429 : 502
    return json({ error: status === 429 ? 'The AI is busy right now. Try again in a minute.' : 'AI could not suggest ideas right now.' }, status)
  }

  try {
    const completion = await response.json()
    const content = completion?.choices?.[0]?.message?.content ?? ''
    const ideas = cleanIdeas(JSON.parse(content), member)
    return json({ ideas, model: MODEL })
  } catch {
    return json({ error: 'The AI returned an unexpected answer. Try again.' }, 502)
  }
}
