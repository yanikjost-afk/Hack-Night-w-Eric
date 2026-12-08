import { recommend, styles } from './ideas.js'

const icons = {
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12m0-12c-8 0-6-7-2-5 1 1 2 3 2 5Zm0 0c8 0 6-7 2-5-1 1-2 3-2 5Z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-2-12a4 4 0 0 1 0 8"/><circle cx="9" cy="7" r="4"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1 7.8 7.8 7.8-7.8 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  sliders: '<path d="M4 7h16M4 17h16"/><circle cx="8" cy="7" r="2.5" fill="currentColor"/><circle cx="16" cy="17" r="2.5" fill="currentColor"/>',
  snow: '<path d="M12 2v20M4 7l16 10M4 17 20 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m15 9-4 1 1 4M3 14l4 1-1 4m15-9-4-1 1-4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4m-4 4v2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  edit: '<path d="m14 5 5 5M4 20l4-1L20 7a2 2 0 0 0-3-3L5 16l-1 4Z"/>',
  trash: '<path d="M4 7h16m-10 4v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
  sparkle: '<path d="M12 3c.5 5 3 7.5 8 8-5 .5-7.5 3-8 8-.5-5-3-7.5-8-8 5-.5 7.5-3 8-8Zm7 12v6m-3-3h6M4 3v4M2 5h4"/>',
  coffee: '<path d="M3 8h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm14 2h2a2 2 0 0 1 0 4h-2M2 22h18M7 2v3m5-3v3"/>',
  leaf: '<path d="M20 4c-1 8-2 14-10 14a5 5 0 0 1-5-5C5 6 13 4 20 4ZM4 21c4-5 7-8 12-12"/>',
  book: '<path d="M12 6v14M2 4h5a5 5 0 0 1 5 3 5 5 0 0 1 5-3h5v14h-5a5 5 0 0 0-5 3 5 5 0 0 0-5-3H2z"/>',
  mountain: '<path d="M2 20 9 7l4 7 3-5 6 11zm5-9 2 2 2-2"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
  refresh: '<path d="M20 10a8 8 0 1 0-2 8m2-13v5h-5"/>',
}
const categoryIcons = { Coffee: 'coffee', Outdoors: 'mountain', Reading: 'book', Gardening: 'leaf', 'Muse pick': 'sparkle' }
const icon = (name) => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
const escape = (value) => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character])

const defaults = { currency: 'CHF', styles: [], note: '' }
const examples = [
  { id: 'example-mom', name: 'Mum', relation: 'Mother', description: 'Loves coffee, gardening, and quiet mornings with a good book.', past: 'A coffee grinder, gardening gloves', budget: 65 },
  { id: 'example-dad', name: 'Dad', relation: 'Father', description: 'Always planning his next mountain hike. Makes fresh pasta on weekends.', past: 'A hiking guide', budget: 80 },
  { id: 'example-sister', name: 'Sophie', relation: 'Sister', description: 'Makes pottery, reads mystery novels, and loves a good game night.', past: 'A puzzle', budget: 45 },
].map(member => ({ ...member, saved: [], skipped: [], example: true }))
const storageKey = 'giftkeeper-v1'
const freshState = () => ({ members: structuredClone(examples), preferences: { ...defaults }, selected: examples[0].id })
let storageAvailable = true
function load() {
  try {
    const raw = localStorage.getItem(storageKey)
    return raw ? JSON.parse(raw) : freshState()
  } catch {
    storageAvailable = false
    return freshState()
  }
}

let state = load()
let editingId = null
let deletingId = null
let ideaIndex = 0
let toastTimer
const museLoading = new Set()
for (const member of state.members) member.muse ??= []
const view = document.querySelector('#view')
const form = document.querySelector('#member-form')
const memberDialog = document.querySelector('#member-dialog')
const deleteDialog = document.querySelector('#delete-dialog')
const currentMember = () => state.members.find(member => member.id === state.selected) ?? state.members[0]
const currentTab = () => ['saved', 'preferences'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'family'
const money = (amount) => new Intl.NumberFormat('en-CH', { style: 'currency', currency: state.preferences.currency, minimumFractionDigits: 0 }).format(amount)

function notify(message) {
  const toast = document.querySelector('#toast')
  toast.textContent = message
  toast.classList.add('visible')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2700)
}

function persist(message) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state))
    storageAvailable = true
    if (message) notify(message)
  } catch {
    storageAvailable = false
    notify('Browser storage is unavailable. Changes will last until you close this page.')
  }
}

function updateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach(element => {
    element.innerHTML = icon(element.dataset.icon)
  })
}
const now = new Date()
const giftYear = now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear()
document.querySelector('#season-label').textContent = `Christmas ${giftYear}`

function personAvatar(member) {
  const initials = member.name.split(/\s+/).slice(0, 2).map(part => Array.from(part)[0]).join('')
  const tone = Array.from(member.name).reduce((sum, char) => sum + char.codePointAt(0), 0) % 4
  return `<span class="avatar tone-${tone}">${escape(initials.toLocaleUpperCase())}</span>`
}

function familyView() {
  const member = currentMember()
  const savedCount = state.members.filter(person => person.saved.length).length
  const totalBudget = state.members.reduce((sum, person) => sum + person.budget, 0)
  const examplesPresent = state.members.some(person => person.example)
  return `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-content">
        <p class="eyebrow">${icon('snow')} The Christmas gift planner</p>
        <h1 id="hero-title">Good gifts.<br>Better Christmas.</h1>
        <p>Thoughtful ideas for everyone on your list.</p>
      </div>
    </section>
    <section class="metrics" aria-label="Gift plan summary">
      <div class="metric"><span class="metric-icon mint">${icon('users')}</span><div><strong>${state.members.length}</strong><span>Family members</span></div></div>
      <div class="metric"><span class="metric-icon blush">${icon('heart')}</span><div><strong>${savedCount} <small>of ${state.members.length}</small></strong><span>With a saved idea</span></div></div>
      <div class="metric"><span class="metric-icon sand">${icon('gift')}</span><div><strong>${money(totalBudget)}</strong><span>Total gift budget</span></div></div>
    </section>
    <div class="dashboard">
      <section class="people-panel" aria-labelledby="family-title">
        <div class="section-heading"><h2 id="family-title">My family</h2><button class="icon-button add-small" type="button" data-action="add" aria-label="Add family member">${icon('plus')}</button></div>
        ${state.members.length ? `<div class="roster">${state.members.map(person => `
          <button class="person ${person.id === member.id ? 'active' : ''}" type="button" data-action="select" data-id="${person.id}" aria-pressed="${person.id === member.id}">
            ${personAvatar(person)}
            <span class="person-info"><strong>${escape(person.name)}</strong><small>${escape(person.relation || 'Family')}</small></span>
            <span class="person-budget">${money(person.budget)}</span>
            <span class="chevron">${icon('right')}</span>
          </button>`).join('')}</div>` : `
          <div class="empty small-empty"><p>Add someone to find their first gift idea.</p><button class="button primary" data-action="add">${icon('plus')} Add family member</button></div>`}
        ${examplesPresent ? '<div class="example-note"><span>Sample profiles</span><button class="text-button" data-action="clear-examples">Clear samples</button></div>' : ''}
      </section>
      <section class="gift-panel" aria-labelledby="ideas-title">
        <div class="section-heading"><h2 id="ideas-title">Gift ideas</h2>${member ? `<span class="subheading">For ${escape(member.name)}</span>` : ''}</div>
        ${member ? memberView(member) : `<div class="empty panel"><span class="empty-icon">${icon('gift')}</span><h3>Who are you shopping for?</h3><p>Add a family member with a few interests and a budget to see ideas here.</p></div>`}
      </section>
    </div>`
}

function suggestions(member) {
  const excluded = new Set([...member.saved.map(idea => idea.id), ...member.skipped])
  const muse = member.muse.filter(idea => idea.price <= member.budget)
  return [...muse, ...recommend(member, state.preferences)].filter(idea => !excluded.has(idea.id))
}

function museButton(member) {
  const loading = museLoading.has(member.id)
  return `<div class="muse-bar">
    <button class="button secondary muse-button" data-action="muse" ${loading ? 'disabled aria-busy="true"' : ''}>${icon('sparkle')} ${loading ? 'Asking Muse…' : member.muse.length ? 'Ask Muse for more' : 'Find personalized ideas with Muse'}</button>
    <small>Sends ${escape(member.name)}’s profile to Meta’s Muse AI.</small>
  </div>`
}

const ideaSlug = (title) => title.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.join('-') ?? 'idea'

async function askMuse(member) {
  const id = member.id
  if (museLoading.has(id)) return
  museLoading.add(id)
  render()
  try {
    const avoid = [...member.muse, ...member.saved].map(idea => idea.title)
    const response = await fetch('/api/muse-ideas', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ member, preferences: state.preferences, avoid }),
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(result.error || 'Muse could not suggest ideas right now.')
    member = state.members.find(person => person.id === id)
    if (!member) return
    const known = new Set([...member.muse.map(idea => idea.id), ...member.saved.map(idea => idea.id)])
    const fresh = result.ideas
      .map(idea => ({ ...idea, id: `muse-${ideaSlug(idea.title)}`, category: 'Muse pick' }))
      .filter(idea => !known.has(idea.id))
    if (!fresh.length) throw new Error('Muse didn’t find anything new. Try updating their profile.')
    member.muse = [...fresh, ...member.muse]
    if (state.selected === id) ideaIndex = 0
    persist(`Muse found ${fresh.length} new idea${fresh.length === 1 ? '' : 's'} for ${member.name}`)
  } catch (error) {
    notify(error instanceof TypeError ? 'Could not reach Muse. Check your connection.' : error.message)
  } finally {
    museLoading.delete(id)
    render()
    if (state.selected === id) view.querySelector('[data-action="muse"]')?.focus({ preventScroll: true })
  }
}

function memberView(member) {
  const ideas = suggestions(member)
  const idea = ideas[ideaIndex] ?? ideas[0]
  return `
    <div class="panel gift-workbench">
      <div class="recipient">
        <div class="recipient-info"><strong>${escape(member.name)}’s profile</strong><p>${escape(member.description || 'Add a few interests to make these ideas more personal.')}</p>
        ${member.past ? `<p class="past-gifts"><strong>Past gifts</strong> ${escape(member.past)}</p>` : ''}</div>
        <button type="button" class="icon-button" data-action="edit" aria-label="Edit ${escape(member.name)}">${icon('edit')}</button>
        <button type="button" class="icon-button delete-member" data-action="delete" aria-label="Remove ${escape(member.name)}">${icon('trash')}</button>
      </div>
      ${idea ? `
      <div class="idea-card" id="idea-card" aria-label="Current gift idea">
        <div class="idea-top"><span class="idea-icon">${icon(categoryIcons[idea.category] ?? 'gift')}</span><span class="price">${idea.price ? `Est. ${money(idea.price)}` : 'Free'}</span></div>
        <span class="idea-category">${escape(idea.category)} <span>·</span> ${styles[idea.style]}</span>
        <h3>${escape(idea.title)}</h3>
        <p>${escape(idea.description)}</p>
        <div class="reason">${icon('sparkle')}<p>${escape(idea.reason)}</p></div>
      </div>
      <div class="idea-controls">
        <div class="browse-controls" aria-label="Browse ideas">
          <button class="icon-button" data-action="previous" aria-label="Previous idea" ${ideaIndex === 0 ? 'disabled' : ''}>${icon('left')}</button>
          <span>${ideaIndex + 1} / ${ideas.length}</span>
          <button class="icon-button" data-action="next" aria-label="Next idea" ${ideaIndex + 1 >= ideas.length ? 'disabled' : ''}>${icon('right')}</button>
        </div>
        <div class="vote-actions">
          <button class="button secondary" data-action="skip">${icon('x')} Skip</button>
          <button class="button primary" data-action="save">${icon('heart')} Save idea</button>
        </div>
      </div>` : `<div class="empty no-ideas"><span class="empty-icon">${icon('gift')}</span><h3>You’re all caught up</h3><p>${member.skipped.length ? 'Revisit skipped ideas, ask Muse, or update their profile for different matches.' : 'Ask Muse or update their interests or budget to look for more matches.'}</p>${member.skipped.length ? `<button class="button secondary" data-action="reset-skipped">${icon('refresh')} Revisit skipped ideas</button>` : ''}</div>`}
      ${museButton(member)}
    </div>`
}

function shortlistView() {
  const people = state.members.filter(member => member.saved.length)
  return `
    <section class="page-heading"><h1>Shortlist</h1><p>Your favorite gift ideas, organized by person.</p></section>
    ${people.length ? people.map(person => `
      <section class="shortlist-group">
        <div class="shortlist-person">${personAvatar(person)}<h2>${escape(person.name)}</h2><span class="subheading">${money(person.budget)} budget</span></div>
        <div class="shortlist-grid">${person.saved.map(idea => `
          <article class="panel saved-card">
            <div class="idea-top"><span class="price">${idea.price ? `Est. ${money(idea.price)}` : 'Free'}</span><button class="icon-button" data-action="unsave" data-id="${person.id}" data-idea="${escape(idea.id)}" aria-label="Remove ${escape(idea.title)} from shortlist">${icon('trash')}</button></div>
            <h3>${escape(idea.title)}</h3><p>${escape(idea.description)}</p>
            ${idea.price ? `<a class="text-button search-link" href="https://www.google.com/search?q=${encodeURIComponent(idea.title.replace(/^an?\s+/i, ''))}" target="_blank" rel="noopener noreferrer">${icon('search')} Search for this gift ${icon('arrow')}</a>` : ''}
          </article>`).join('')}</div>
      </section>`).join('') : `
      <div class="panel empty"><span class="empty-icon">${icon('heart')}</span><h3>No saved ideas yet</h3><p>Save any idea you like to keep it handy while you shop.</p><a href="#family" class="button primary">Browse gift ideas</a></div>`}`
}

function preferencesView() {
  return `
    <section class="page-heading"><h1>Gift preferences</h1><p>Shape the ideas around what you like to give.</p></section>
    <form id="preferences-form" class="panel preferences-form">
      <fieldset><legend>What kinds of gifts do you like giving?</legend>
        <div class="style-options">${Object.entries(styles).map(([key, label]) => `
          <label class="choice"><input type="checkbox" name="style" value="${key}" ${state.preferences.styles.includes(key) ? 'checked' : ''}><span>${label}</span></label>`).join('')}</div>
      </fieldset>
      <label>Anything else about your gifting style? <textarea name="note" rows="3" maxlength="240" placeholder="e.g. I like local shops and handmade gifts">${escape(state.preferences.note)}</textarea></label>
      <label>Budget currency <select name="currency" aria-describedby="currency-help">${['CHF', 'EUR', 'GBP', 'USD', 'CAD', 'AUD'].map(currency => `<option ${state.preferences.currency === currency ? 'selected' : ''}>${currency}</option>`).join('')}</select></label>
      <p class="field-hint" id="currency-help">Changing the currency keeps the same budget numbers.</p>
      <button class="button primary" type="submit">${icon('check')} Save preferences</button>
    </form>`
}

function render() {
  const tab = currentTab()
  for (const link of document.querySelectorAll('[data-tab]')) {
    if (link.dataset.tab === tab) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
  const count = state.members.reduce((total, member) => total + member.saved.length, 0)
  document.querySelector('#nav-count').textContent = count || ''
  document.querySelector('#top-add').hidden = tab !== 'family'
  document.querySelector('.sidebar-footer span:last-child').textContent = storageAvailable ? 'Stored on this device' : 'Changes last until reload'
  view.innerHTML = { family: familyView, saved: shortlistView, preferences: preferencesView }[tab]()
}

function openMember(member) {
  editingId = member?.id ?? null
  form.reset()
  document.querySelector('#member-title').textContent = member ? `Edit ${member.name}` : 'Add a family member'
  document.querySelector('#budget-currency').textContent = state.preferences.currency
  for (const key of ['name', 'relation', 'description', 'past', 'budget']) form.elements[key].value = member?.[key] ?? ''
  memberDialog.showModal()
  form.elements.name.focus()
}

form.addEventListener('submit', event => {
  event.preventDefault()
  const fields = new FormData(form)
  const name = fields.get('name').trim()
  if (!name) {
    form.elements.name.setCustomValidity('Enter a name.')
    form.elements.name.reportValidity()
    return
  }
  const previous = state.members.find(member => member.id === editingId)
  const member = {
    id: editingId ?? crypto.randomUUID(),
    name,
    relation: fields.get('relation').trim(),
    description: fields.get('description').trim(),
    past: fields.get('past').trim(),
    budget: Number(fields.get('budget')),
    saved: previous?.saved ?? [],
    skipped: previous?.skipped ?? [],
  }
  const profileChanged = previous && (previous.description !== member.description || previous.past !== member.past || previous.relation !== member.relation)
  member.muse = profileChanged ? [] : previous?.muse ?? []
  if (previous) state.members = state.members.map(person => person.id === editingId ? member : person)
  else state.members.push(member)
  state.selected = member.id
  ideaIndex = 0
  persist(previous ? 'Profile updated' : 'Family member added')
  memberDialog.close()
  render()
  view.querySelector('.person.active')?.focus({ preventScroll: true })
})
form.elements.name.addEventListener('input', () => form.elements.name.setCustomValidity(''))

deleteDialog.addEventListener('close', () => {
  if (deleteDialog.returnValue !== 'remove') return
  state.members = state.members.filter(member => member.id !== deletingId)
  state.selected = currentMember()?.id ?? null
  ideaIndex = 0
  persist('Family member removed')
  render()
  const nextFocus = view.querySelector('.person.active') ?? document.querySelector('#top-add')
  nextFocus.focus({ preventScroll: true })
})

function vote(action) {
  const member = currentMember()
  if (!member) return
  const ideas = suggestions(member)
  const idea = ideas[ideaIndex]
  if (!idea) return
  if (action === 'save') member.saved.push(idea)
  else member.skipped.push(idea.id)
  ideaIndex = Math.min(ideaIndex, Math.max(0, ideas.length - 2))
  persist(action === 'save' ? 'Added to your shortlist' : 'Idea skipped')
  render()
  view.querySelector(`[data-action="${action}"]`)?.focus({ preventScroll: true })
}

document.querySelector('#top-add').addEventListener('click', () => openMember())
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => {
  document.getElementById(button.dataset.close).close()
}))
view.addEventListener('click', event => {
  const button = event.target.closest('[data-action]')
  if (!button) return
  const { action, id, idea } = button.dataset
  const member = currentMember()
  if (action === 'add') return openMember()
  if (action === 'edit') return openMember(member)
  if (action === 'delete') {
    deletingId = member.id
    deleteDialog.returnValue = 'cancel'
    document.querySelector('#delete-description').textContent = `This removes ${member.name}’s profile and any saved gift ideas.`
    return deleteDialog.showModal()
  }
  if (action === 'save' || action === 'skip') return vote(action)
  if (action === 'muse') return askMuse(member)
  if (action === 'previous' || action === 'next') {
    ideaIndex += action === 'next' ? 1 : -1
    render()
    const nextFocus = view.querySelector(`[data-action="${action}"]:enabled`) ?? view.querySelector('.browse-controls button:enabled')
    nextFocus?.focus({ preventScroll: true })
    return
  }
  if (action === 'select') state.selected = id
  if (action === 'reset-skipped') member.skipped = []
  if (action === 'clear-examples') {
    state.members = state.members.filter(person => !person.example)
    state.selected = currentMember()?.id ?? null
  }
  if (action === 'unsave') {
    const person = state.members.find(person => person.id === id)
    person.saved = person.saved.filter(saved => saved.id !== idea)
  }
  ideaIndex = 0
  persist(action === 'unsave' ? 'Removed from your shortlist' : undefined)
  render()
  if (action === 'select') {
    view.querySelector('.person.active')?.focus({ preventScroll: true })
    if (matchMedia('(max-width: 720px)').matches) view.querySelector('#ideas-title').scrollIntoView({ block: 'start' })
  }
})

view.addEventListener('submit', event => {
  if (event.target.id !== 'preferences-form') return
  event.preventDefault()
  const fields = new FormData(event.target)
  state.preferences = { styles: fields.getAll('style'), currency: fields.get('currency'), note: fields.get('note').trim() }
  ideaIndex = 0
  persist('Gift preferences saved')
  render()
  view.querySelector('#preferences-form button[type="submit"]').focus({ preventScroll: true })
})

let swipe
view.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.pointerType === 'mouse' || !event.target.closest('#idea-card')) return
  swipe = { x: event.clientX, y: event.clientY, pointer: event.pointerId }
  event.target.setPointerCapture(event.pointerId)
})
view.addEventListener('pointercancel', () => { swipe = undefined })
view.addEventListener('pointerup', event => {
  if (swipe?.pointer !== event.pointerId) return
  const horizontal = event.clientX - swipe.x
  const vertical = event.clientY - swipe.y
  swipe = undefined
  if (Math.abs(horizontal) > 70 && Math.abs(horizontal) > Math.abs(vertical) * 1.5) vote(horizontal > 0 ? 'save' : 'skip')
})

window.addEventListener('hashchange', () => {
  ideaIndex = 0
  render()
  window.scrollTo(0, 0)
  document.querySelector('#main').focus({ preventScroll: true })
})
updateIcons()
render()
