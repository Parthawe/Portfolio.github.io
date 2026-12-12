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

document.querySelector('[data-demo-action]').addEventListener('click', () => {
  document.getElementById('action-status').textContent = 'Example saved.'
})
