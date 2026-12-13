import { handoffs, sampleReviews } from './catalog.js'

const prefix = 'designwhich-handoff.review.'
const previousKey = 'designwhich-handoff-release-14'
const sessionRecords = new Map()
let recordSequence = 0

function isReview(record) {
  return record && typeof record.id === 'string'
    && handoffs.some(item => item.id === record.handoffId)
    && (record.decision === 'approved' || record.decision === 'changes')
    && typeof record.reviewer === 'string' && typeof record.note === 'string'
    && (record.date === null || Number.isFinite(Date.parse(record.date)))
}

export function getReviews() {
  const records = new Map(sampleReviews.map(record => [record.id, record]))
  try {
    const previousReviewer = localStorage.getItem(previousKey)?.trim()
    if (previousReviewer) {
      records.set('legacy-checkout', {
        id: 'legacy-checkout', handoffId: 'checkout-receipt', decision: 'approved',
        reviewer: previousReviewer, note: '', date: null,
      })
    }
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index)
      if (!key?.startsWith(prefix)) continue
      try {
        const record = JSON.parse(localStorage.getItem(key))
        if (isReview(record)) records.set(record.id, record)
      } catch {
        // A damaged record does not affect the rest of the history.
      }
    }
  } catch {
    // The workspace remains usable when browser storage is unavailable.
  }
  for (const [id, record] of sessionRecords) records.set(id, record)
  return [...records.values()].sort((first, second) => {
    const order = (second.date || '').localeCompare(first.date || '')
    return order || second.id.localeCompare(first.id)
  })
}

export function recordReview(handoffId, draft) {
  const id = globalThis.crypto?.randomUUID?.() ?? 'review-' + Date.now() + '-' + (recordSequence += 1)
  const record = { id, handoffId, ...draft, date: new Date().toISOString() }
  try {
    localStorage.setItem(prefix + record.id, JSON.stringify(record))
  } catch {
    record.sessionOnly = true
    sessionRecords.set(record.id, record)
  }
  return record
}
