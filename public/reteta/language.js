// The language choice is shared by the game and the pages, kept in this browser only (no cookie).
const toggle = document.getElementById('language')
toggle.hidden = false
function apply(lang) {
  document.documentElement.lang = lang
  toggle.setAttribute('aria-label', lang === 'ro' ? 'Switch to English' : 'Schimbă în română')
  for (const el of document.querySelectorAll('[data-ro]')) {
    if (el.tagName === 'META') el.content = el.dataset[lang]
    else el.textContent = el.dataset[lang]
  }
  document.dispatchEvent(new Event('languagechange'))
}
let saved = null
try { saved = localStorage.getItem('sarmale.lang') } catch { /* Storage may be blocked. */ }
if (saved === 'en' && document.documentElement.lang !== 'en') apply('en')
toggle.addEventListener('click', () => {
  const lang = document.documentElement.lang === 'ro' ? 'en' : 'ro'
  try { localStorage.setItem('sarmale.lang', lang) } catch { /* Memory only. */ }
  apply(lang)
})
