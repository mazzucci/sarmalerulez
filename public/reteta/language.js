const toggle = document.getElementById('language')
toggle.hidden = false
toggle.addEventListener('click', () => {
  const lang = document.documentElement.lang === 'ro' ? 'en' : 'ro'
  document.documentElement.lang = lang
  toggle.setAttribute('aria-label', lang === 'ro' ? 'Switch to English' : 'Schimbă în română')
  for (const el of document.querySelectorAll('[data-ro]')) {
    if (el.tagName === 'META') el.content = el.dataset[lang]
    else el.textContent = el.dataset[lang]
  }
  document.dispatchEvent(new Event('languagechange'))
})
