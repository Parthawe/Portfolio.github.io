import { decisions, handoffs } from './catalog.js'
import { getReviews, recordReview } from './review-store.js'

const main = document.querySelector('main')
const drafts = new Map()
const dueFormat = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const reviewFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' })
let lastQueue = '#/queue'

const escaped = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const html = value => String(value).replace(/[&<>"']/g, character => escaped[character])
const reviewHref = item => '#/review/' + item.id
const findHandoff = id => handoffs.find(item => item.id === id)
const latestReview = (reviews, item) => reviews.find(review => review.handoffId === item.id)
const badge = decision => `<span class="dw-badge" data-decision="${decision}">${decisions[decision]}</span>`
const due = item => `<time datetime="${item.due}">${dueFormat.format(new Date(item.due))}</time>`
const reviewTime = review => review.date
  ? `<time datetime="${html(review.date)}">${reviewFormat.format(new Date(review.date))}</time>`
  : '<span>Date unavailable</span>'

function pageIntro(title, description, previous = '') {
  return `<header class="page-intro">
    ${previous}
    <h1 tabindex="-1">${title}</h1>
    <p>${description}</p>
  </header>`
}

function filters(options, type) {
  const label = type === 'queue' ? 'Search handoffs' : 'Search reviews'
  return `<form class="filters" id="filters" role="search" aria-label="${label}">
    <div class="dw-field"><label for="search">${label}</label><input type="search" id="search" name="q" placeholder="${type === 'queue' ? 'Title, release, or owner' : 'Title, reviewer, or note'}"></div>
    <div class="dw-field"><label for="status">Status</label><select id="status" name="status">
      <option value="all">Any status</option>${options.map(value => `<option value="${value}">${decisions[value]}</option>`).join('')}
    </select></div>
    <button class="dw-button" type="reset">Clear filters</button>
  </form>
  <p class="dw-note results-count" id="results-count" role="status"></p>
  <div id="results"></div>`
}

function wireFilters(type, accepted, query, getResults) {
  const filterForm = document.querySelector('#filters')
  const search = filterForm.elements.q
  const status = filterForm.elements.status
  const count = document.querySelector('#results-count')
  const results = document.querySelector('#results')
  search.value = query.get('q') || ''
  status.value = accepted.includes(query.get('status')) ? query.get('status') : 'all'

  function update(writeUrl = false) {
    if (writeUrl) {
      const next = new URLSearchParams()
      if (search.value.trim()) next.set('q', search.value.trim())
      if (status.value !== 'all') next.set('status', status.value)
      const params = next.toString()
      const href = '#/' + type + (params ? '?' + params : '')
      history.replaceState(history.state, '', href)
      if (type === 'queue') lastQueue = href
    }
    const { markup, length, noun } = getResults(search.value.trim().toLowerCase(), status.value)
    count.textContent = length + ' ' + noun + (length === 1 ? '' : 's')
    results.innerHTML = markup || `<div class="dw-callout empty"><h2>${type === 'history' ? 'No matching reviews' : 'No matching handoffs'}</h2><p>Clear the filters to see the full ${type === 'history' ? 'review history' : 'queue'}.</p><button class="dw-button" type="button" data-reset>Clear filters</button></div>`
  }

  filterForm.addEventListener('input', () => update(true))
  filterForm.addEventListener('submit', event => { event.preventDefault(); update(true) })
  filterForm.addEventListener('reset', event => {
    event.preventDefault()
    search.value = ''
    status.value = 'all'
    update(true)
  })
  results.addEventListener('click', event => {
    if (!event.target.closest('[data-reset]')) return
    filterForm.reset()
    search.focus()
  })
  update()
}

function renderQueue(query, reviews) {
  const items = handoffs.map(item => ({ ...item, status: latestReview(reviews, item)?.decision || 'ready' }))
  const next = items.find(item => item.status !== 'approved')
  const choices = ['ready', 'changes', 'approved']
  main.innerHTML = `<div class="queue-intro">
    ${pageIntro('Review queue', 'Inspect release changes, check the evidence, and leave a decision for the next handoff.')}
    <section class="dw-card next-review" aria-labelledby="next-title">
      <h2 id="next-title">${next ? 'Next to review' : 'Queue complete'}</h2>
      ${next ? `<p><strong>${next.title}</strong> <span class="dw-note">· Due ${due(next)}</span></p>
        <a class="dw-button" data-variant="primary" href="${reviewHref(next)}">Open handoff <span aria-hidden="true">→</span></a>`
        : '<p>Every handoff has an approval.</p><a class="dw-button" href="#/history">View review history</a>'}
    </section>
  </div>
  <dl class="queue-totals">
    ${choices.map(choice => `<div><dt>${decisions[choice]}</dt><dd>${items.filter(item => item.status === choice).length}</dd></div>`).join('')}
  </dl>
  ${filters(choices, 'queue')}`

  wireFilters('queue', choices, query, (search, status) => {
    const matches = items.filter(item => (status === 'all' || status === item.status)
      && `${item.title} ${item.area} ${item.summary} release ${item.release} ${item.owner}`.toLowerCase().includes(search))
    return {
      length: matches.length, noun: 'handoff',
      markup: matches.length ? `<ul class="dw-card queue-list">${matches.map(item => `<li class="queue-row">
        <div class="row-title"><p class="dw-note">${item.area} · Release ${item.release}</p><h2><a href="${reviewHref(item)}">${item.title}</a></h2><p>${item.summary}</p></div>
        <dl class="row-meta"><div><dt>Owner</dt><dd>${item.owner}</dd></div><div><dt>Due</dt><dd>${due(item)}</dd></div></dl>
        <div class="row-status">${badge(item.status)}</div>
      </li>`).join('')}</ul>` : '',
    }
  })
}

function historyList(reviews, includeHandoff = false) {
  return `<ol class="dw-card history-list">${reviews.map(review => {
    const item = findHandoff(review.handoffId)
    return `<li class="history-row">
      <div class="history-meta">
        ${badge(review.decision)}
        <span class="dw-note">${reviewTime(review)}</span>
        ${review.sample ? '<span class="dw-note">Sample review</span>' : ''}
        ${review.sessionOnly ? '<span class="dw-note">This session only</span>' : ''}
      </div>
      <div class="history-body">
        ${includeHandoff ? `<h2><a href="${reviewHref(item)}">${item.title}</a></h2>` : ''}
        <p><strong>${html(review.reviewer)}</strong>${includeHandoff ? ` <span class="dw-note">· Release ${item.release}</span>` : ''}</p>
        ${review.note ? `<p class="review-note">${html(review.note)}</p>` : ''}
      </div>
    </li>`
  }).join('')}</ol>`
}

function renderHistory(query, reviews) {
  const outcomes = ['changes', 'approved']
  main.innerHTML = `${pageIntro('Review history', 'Find decisions, reviewer notes, and the handoff each decision belongs to.')}
    ${filters(outcomes, 'history')}`
  wireFilters('history', outcomes, query, (search, status) => {
    const matches = reviews.filter(review => (status === 'all' || status === review.decision)
      && [findHandoff(review.handoffId).title, review.reviewer, review.note].join(' ').toLowerCase().includes(search))
    return { length: matches.length, noun: 'review', markup: matches.length ? historyList(matches, true) : '' }
  })
}

function renderDetail(item, reviews) {
  const prior = reviews.filter(review => review.handoffId === item.id)
  const status = prior[0]?.decision || 'ready'
  const draft = drafts.get(item.id) || { reviewer: '', decision: '', note: '' }
  main.innerHTML = `${pageIntro(item.title, item.summary, `<a class="back" href="${html(lastQueue)}"><span aria-hidden="true">←</span> Back to queue</a>`)}
  <div class="detail-grid">
    <section class="dw-card detail-card" aria-labelledby="change-title">
        <div class="card-title"><h2 id="change-title">What changed</h2><div id="handoff-status">${badge(status)}</div></div>
        <p>${item.change}</p>
        <dl class="handoff-meta">
          <div><dt>Release</dt><dd>${item.release}</dd></div><div><dt>Area</dt><dd>${item.area}</dd></div><div><dt>Owner</dt><dd>${item.owner}</dd></div><div><dt>Due</dt><dd>${due(item)}</dd></div>
        </dl>
        <div class="dw-callout"><strong>Review question</strong><p>${item.question}</p></div>
        <details class="dw-disclosure">
          <summary>Read the prepared evidence</summary>
          <p class="dw-note">Illustrative test cases</p>
          <dl class="evidence">${item.evidence.map(([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`).join('')}</dl>
        </details>
      </section>
    <section class="dw-card detail-card review-panel" aria-labelledby="decision-title">
      <h2 id="decision-title">Record a decision</h2>
      <p class="dw-note" id="review-scope">Reviews are saved in this browser.</p>
      <form id="review-form">
        <div class="dw-field">
          <label for="reviewer">Reviewer name</label><input id="reviewer" name="reviewer" required maxlength="70" autocomplete="name" value="${html(draft.reviewer)}" aria-describedby="reviewer-error">
          <p id="reviewer-error" class="dw-note field-error" hidden>Enter your name.</p>
        </div>
        <div class="dw-field">
          <label for="decision">Decision</label><select id="decision" name="decision" required aria-describedby="decision-error">
            <option value="">Choose a decision</option><option value="approved">Approve</option><option value="changes">Request changes</option>
          </select>
          <p id="decision-error" class="dw-note field-error" hidden>Choose a decision.</p>
        </div>
        <div class="dw-field">
          <label for="note">Review note <span class="dw-note" id="note-label"></span></label><textarea rows="4" maxlength="1000" id="note" name="note" aria-describedby="note-help note-error">${html(draft.note)}</textarea>
          <p class="dw-note" id="note-help"></p>
          <p id="note-error" class="dw-note field-error" hidden>Describe what needs to change before the handoff can be approved.</p>
        </div>
        <div class="dw-actions"><button class="dw-button" type="submit" data-variant="primary">Preview decision</button></div>
      </form>
    </section>
    <section class="item-history" aria-labelledby="prior-title">
      <div class="card-title"><h2 id="prior-title">Decisions for this handoff</h2><a href="#/history">All history</a></div>
      <div id="item-reviews">${prior.length ? historyList(prior) : '<p class="dw-note">No decisions have been recorded for this handoff.</p>'}</div>
    </section>
  </div>
  <dialog class="dw-dialog" id="confirm-dialog" aria-labelledby="confirm-title" aria-describedby="confirm-description">
    <h2 id="confirm-title">Confirm review decision</h2><p id="confirm-description"></p>
    <form method="dialog" class="dw-actions">
      <button class="dw-button" value="cancel" autofocus>Keep editing</button>
      <button class="dw-button" data-variant="primary" value="confirm">Record decision</button>
    </form>
  </dialog>`
  wireDecision(item, draft)
}

function wireDecision(item, draft) {
  const form = document.querySelector('#review-form')
  const { reviewer, decision, note } = form.elements
  const dialog = document.querySelector('#confirm-dialog')
  let pending
  let opener
  form.noValidate = true
  decision.value = draft.decision

  function updateNoteGuidance() {
    note.required = decision.value === 'changes'
    document.querySelector('#note-label').textContent = note.required ? '(required)' : '(optional)'
    document.querySelector('#note-help').textContent = note.required
      ? 'Explain what the owner should revise.' : 'Share context for the next reviewer.'
  }

  function valid(field) {
    if (field === decision) return ['approved', 'changes'].includes(decision.value)
    return !field.required || Boolean(field.value.trim())
  }

  function setFieldError(field, hasError) {
    document.querySelector('#' + field.id + '-error').hidden = !hasError
    if (hasError) field.setAttribute('aria-invalid', 'true')
    else field.removeAttribute('aria-invalid')
  }

  updateNoteGuidance()
  form.addEventListener('input', () => {
    updateNoteGuidance()
    drafts.set(item.id, { reviewer: reviewer.value, decision: decision.value, note: note.value })
    for (const field of [reviewer, decision, note]) if (valid(field)) setFieldError(field, false)
  })

  form.addEventListener('submit', event => {
    event.preventDefault()
    let firstInvalid
    for (const field of [reviewer, decision, note]) {
      const invalid = !valid(field)
      setFieldError(field, invalid)
      if (invalid && !firstInvalid) firstInvalid = field
    }
    if (firstInvalid) {
      firstInvalid.focus()
      return
    }
    opener = document.activeElement
    pending = { reviewer: reviewer.value.trim(), decision: decision.value, note: note.value.trim() }
    dialog.returnValue = ''
    dialog.querySelector('#confirm-description').textContent =
      (pending.decision === 'approved' ? 'Approve “' : 'Request changes for “')
      + item.title + '” as ' + pending.reviewer + '?'
    dialog.showModal()
  })

  dialog.addEventListener('close', () => {
    if (dialog.returnValue !== 'confirm' || !pending) {
      opener?.focus()
      return
    }
    const review = recordReview(item.id, pending)
    drafts.delete(item.id)
    reviewer.value = ''
    decision.value = ''
    note.value = ''
    updateNoteGuidance()
    const prior = getReviews().filter(entry => entry.handoffId === item.id)
    document.querySelector('#handoff-status').innerHTML = badge(prior[0].decision)
    document.querySelector('#item-reviews').innerHTML = historyList(prior)
    const panel = document.querySelector('.review-panel')
    panel.querySelector('.receipt')?.remove()
    panel.insertAdjacentHTML('afterbegin', `<div class="dw-callout receipt" tabindex="-1">
      <strong>${decisions[review.decision]}</strong>
      <p>${review.sessionOnly ? 'Browser storage is unavailable. This decision is available for this session.' : 'Decision recorded in review history.'}</p>
      <a href="#/history">View review history</a>
    </div>`)
    panel.querySelector('.receipt').focus()
  })
}

function render(focus = false) {
  const [path, search = ''] = location.hash.slice(1).split('?')
  const [, view, id] = path.split('/')
  const query = new URLSearchParams(search)
  const reviews = getReviews()
  const isQueue = !path || path === '/' || path === '/queue'
  const isHistory = path === '/history'
  const item = view === 'review' && path === '/review/' + id ? findHandoff(id) : null
  if (isQueue) {
    lastQueue = path ? location.hash : '#/queue'
    renderQueue(query, reviews)
  } else if (isHistory) renderHistory(query, reviews)
  else if (item) renderDetail(item, reviews)
  else main.innerHTML = `${pageIntro('Handoff unavailable', 'This address does not point to an available handoff.')}<a class="dw-button" href="#/queue">Return to review queue</a>`

  const active = isHistory ? 'history' : isQueue || item ? 'queue' : ''
  for (const link of document.querySelectorAll('[data-page]')) {
    const current = link.dataset.page === active
    if (current) link.setAttribute('aria-current', item ? 'location' : 'page')
    else link.removeAttribute('aria-current')
  }
  const title = main.querySelector('h1')
  document.title = title.textContent + ' · Handoff'
  if (focus) {
    title.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }
}

if (location.pathname.startsWith('/guidelines/try/handoff/')) {
  document.querySelector('#designwhich-guide').href = '../../#guidelines/handoff'
}
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault()
  main.focus()
  main.scrollIntoView()
})
window.addEventListener('hashchange', () => render(true))
render()
