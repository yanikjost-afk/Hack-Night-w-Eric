const negated = /\b(?:no longer|not (?:a fan of|into|interested in)|(?:doesn['’]t|does not|don['’]t|do not) (?:like|enjoy|want)|not|never|dislikes?|hates?|avoids?|kein(?:e[nr]?)?|mag nicht|nicht gerne)\b/i

export function positiveInterests(description) {
  return description.split(/[.!?;,\n]|\b(?:but|however|whereas|aber)\b/i)
    .map(part => part.split(negated)[0].trim())
    .filter(Boolean)
    .join('. ')
}

const normalize = (text) => text.toLowerCase().normalize('NFKC').match(/[\p{L}\p{N}]+/gu)?.join(' ') ?? ''

const genericEvidence = new Set(['i', 'he', 'she', 'they', 'my', 'their', 'brother', 'sister', 'family', 'person', 'likes', 'loves', 'enjoys', 'really', 'often', 'very', 'go', 'to', 'the', 'a', 'an', 'and', 'is', 'it', 'into'])

export function matchesProfile(description, evidence) {
  const exact = normalize(evidence)
  return exact.split(' ').some(word => word.length >= 2 && !genericEvidence.has(word))
    && ` ${normalize(positiveInterests(description))} `.includes(` ${exact} `)
}

const ignored = new Set(['a', 'an', 'and', 'for', 'the', 'of', 'in', 'from', 'with', 'to', 'their', 'my'])
const words = (text) => normalize(text).split(' ').filter(word => word && !ignored.has(word))

export function repeatsPastGift(title, past) {
  const titleWords = words(title)
  return past.split(/[,;\n]/).some(gift => {
    const given = words(gift.replace(/^(?:last year|previously)\s*[:—-]?\s*/i, ''))
    return given.length > 0 && given.every(word => titleWords.includes(word))
  })
}

export function fitScore(value, fallback = 3) {
  return Number.isFinite(value) ? Math.max(1, Math.min(10, Math.round(value))) : fallback
}

export function rankGiftIdeas(ideas, member, preferences) {
  const candidates = ideas.filter(idea => idea.price <= member.budget && !repeatsPastGift(idea.title, member.past))
  const grounded = candidates.filter(idea => idea.fit >= 7)
  const pool = grounded.length ? grounded : candidates
  const preference = (idea) => Number(preferences.styles.includes(idea.style))
  const ranked = pool.sort((a, b) => b.fit - a.fit || preference(b) - preference(a))
  const seen = new Set()
  const firstByInterest = []
  const remaining = []
  for (const idea of ranked) {
    if (idea.fit >= 7 && idea.interest && !seen.has(idea.interest)) {
      seen.add(idea.interest)
      firstByInterest.push(idea)
    } else {
      remaining.push(idea)
    }
  }
  return [...firstByInterest, ...remaining]
}
