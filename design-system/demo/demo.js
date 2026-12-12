const panels = [...document.querySelectorAll('[data-panel]')]
const componentNav = document.querySelector('.demo-component-nav')
const sourcePanel = document.getElementById('source-panel')
const exampleCode = document.getElementById('example-code')
const copyStatus = document.getElementById('copy-status')
let activePanel

function refreshSource() {
  const copy = activePanel.querySelector('[data-example]').cloneNode(true)
  const formCopy = copy.querySelector('#example-form')
  if (formCopy) {
    formCopy.removeAttribute('novalidate')
    formCopy.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid')
    formCopy.querySelector('[role="status"]').textContent = ''
  }

  const lines = copy.innerHTML.replace(/^\s*\n|\n\s*$/g, '').split('\n')
  const indent = Math.min(...lines.filter(line => line.trim()).map(line => line.match(/^\s*/)[0].length))
  exampleCode.textContent = lines.map(line => line.slice(indent)).join('\n')
  copyStatus.textContent = ''
}

function showPanel(id) {
  activePanel = panels.find(panel => panel.id === id) || panels[0]
  for (const panel of panels) panel.hidden = panel !== activePanel
  for (const link of componentNav.querySelectorAll('a')) {
    if (link.hash === '#' + activePanel.id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
  refreshSource()
}

componentNav.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]')
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  showPanel(link.hash.slice(1))
  if (location.hash !== link.hash) history.pushState(null, '', link.hash)
})

function restorePanel() {
  const id = location.hash.slice(1)
  if (!id || panels.some(panel => panel.id === id)) showPanel(id)
}

window.addEventListener('popstate', restorePanel)
window.addEventListener('hashchange', restorePanel)
showPanel(location.hash.slice(1))
sourcePanel.hidden = false

document.getElementById('copy-example').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(exampleCode.textContent)
    copyStatus.textContent = 'HTML copied.'
  } catch {
    const selection = window.getSelection()
    const range = document.createRange()
    range.selectNodeContents(exampleCode)
    selection.removeAllRanges()
    selection.addRange(range)
    copyStatus.textContent = 'HTML selected. Use your keyboard to copy it.'
  }
})

const saveExample = document.getElementById('save-example')
const actionStatus = document.getElementById('action-status')

document.getElementById('action-state').addEventListener('change', event => {
  const state = event.target.value
  saveExample.disabled = state !== 'ready'
  saveExample.textContent = state === 'busy' ? 'Saving…' : 'Save example'
  if (state === 'busy') saveExample.setAttribute('aria-busy', 'true')
  else saveExample.removeAttribute('aria-busy')
  actionStatus.textContent = {
    ready: '',
    busy: 'The example is saving. Choose Ready to try it again.',
    unavailable: 'Open an editable example before saving.',
  }[state]
  refreshSource()
})

saveExample.addEventListener('click', () => {
  actionStatus.textContent = 'Example saved.'
})

const form = document.getElementById('example-form')
const email = document.getElementById('example-email')
const formStatus = document.getElementById('form-status')
form.noValidate = true

form.addEventListener('submit', event => {
  event.preventDefault()
  if (!email.validity.valid) {
    email.setAttribute('aria-invalid', 'true')
    formStatus.textContent = 'Enter an email address like name@example.com.'
    email.focus()
    return
  }
  email.removeAttribute('aria-invalid')
  formStatus.textContent = 'Saved for this demo session.'
})

email.addEventListener('input', () => {
  if (!email.validity.valid) return
  email.removeAttribute('aria-invalid')
  formStatus.textContent = ''
})

document.getElementById('surface-style').addEventListener('change', event => {
  document.getElementById('surface-card').classList.toggle('dw-glass', event.target.value === 'glass')
  refreshSource()
})

const approveExample = document.getElementById('approve-example')
approveExample.addEventListener('click', () => {
  if (approveExample.getAttribute('aria-disabled') === 'true') return
  approveExample.setAttribute('aria-disabled', 'true')
  approveExample.textContent = 'Approved'
  document.getElementById('approval-status').textContent = 'Suggestion approved in this demo.'
})

function updateTokenValues() {
  const styles = getComputedStyle(document.documentElement)
  for (const swatch of document.querySelectorAll('[data-token]')) {
    swatch.textContent = styles.getPropertyValue('--project-' + swatch.dataset.token).trim()
  }
}

new MutationObserver(updateTokenValues).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateTokenValues)
updateTokenValues()
