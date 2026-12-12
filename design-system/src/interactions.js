;(() => {
  if (typeof document === 'undefined') return

  const key = 'designwhich-library-theme'
  let preference = 'system'

  try {
    const saved = localStorage.getItem(key)
    if (saved === 'light' || saved === 'dark') preference = saved
  } catch {
    // Storage is optional, including when the demo runs from an extracted archive.
  }

  function applyTheme(next) {
    if (next !== 'system' && next !== 'light' && next !== 'dark') return
    preference = next
    if (next === 'system') delete document.documentElement.dataset.theme
    else document.documentElement.dataset.theme = next

    document.querySelectorAll('.dw select[data-dw-theme]').forEach(select => {
      select.value = next
    })
  }

  function initialize() {
    if (document.querySelector('.dw select[data-dw-theme]')) applyTheme(preference)

    document.addEventListener('change', event => {
      const select = event.target
      if (!(select instanceof HTMLSelectElement) || !select.matches('.dw select[data-dw-theme]')) return
      applyTheme(select.value)
      try {
        localStorage.setItem(key, preference)
      } catch {
        // The setting still applies for the current page.
      }
    })

    document.addEventListener('click', event => {
      if (!(event.target instanceof Element)) return
      const opener = event.target.closest('.dw button[data-dw-open]')
      if (!opener) return
      const dialog = document.getElementById(opener.dataset.dwOpen)
      if (!(dialog instanceof HTMLDialogElement) || dialog.open || !dialog.closest('.dw')) return
      dialog.showModal()
    })
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true })
  else initialize()
})()
