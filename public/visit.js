// Anonymous visit counter shared by the game and the pages: no cookies, no identity.
// It sends the page, whether this device opened the site before, and where the visit came from
// (the referring site's name, or the app whose built-in browser opened the link).
export function visitSource() {
  const ua = navigator.userAgent
  const app = /BytedanceWebview|musical_ly|TikTok/i.test(ua) ? 'tiktok' : /Instagram/i.test(ua) ? 'instagram' :
    /FBAN|FBAV|FB_IAB/i.test(ua) ? 'facebook' : /LinkedInApp/i.test(ua) ? 'linkedin' : /WhatsApp/i.test(ua) ? 'whatsapp' : ''
  if (app) return app
  try {
    const host = new URL(document.referrer).hostname.replace(/^www\.|^m\.|^l\.|^lm\./, '')
    return host && host !== location.hostname ? host.slice(0, 40) : ''
  } catch { return '' }
}
export function countVisit(page) {
  let returning = false, test = false
  try {
    returning = localStorage.getItem('sarmale.seen') === '1'
    localStorage.setItem('sarmale.seen', '1')
    test = localStorage.getItem('sarmale.test') === '1'
  } catch { /* Storage may be blocked: count it as new. */ }
  try {
    navigator.sendBeacon('/api/e', JSON.stringify({ k: 'visit', l: test ? 'pmtest' : returning ? 'return' : 'new',
      p: page, r: visitSource(), lang: document.documentElement.lang === 'en' ? 'en' : 'ro' }))
  } catch { /* Counters are optional. */ }
}
