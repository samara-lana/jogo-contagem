// Portuguese is the game's own language; English is for browsers outside Brazil that ask for it first. The title screen lets anyone switch.
const brazil = /^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Maceio|Araguaina|Belem|Santarem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Noronha)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)
const wanted = localStorage.getItem('language') ?? (brazil ? 'pt' : navigator.languages.find((tag) => /^(pt|en)\b/i.test(tag))) ?? 'pt'
export const english = wanted.toLowerCase().startsWith('en')
export const tr = (portuguese, inEnglish) => (english ? inEnglish : portuguese)
/** What people in the square call the runner. The name comes from the city's own character; the drawing here is ours. */
export const KID = 'Contagito'
export const count = (number) => number.toLocaleString(tr('pt-BR', 'en-US'))

export function switchLanguage() {
  localStorage.setItem('language', tr('en', 'pt'))
  location.reload()
}

if (english) {
  document.documentElement.lang = 'en'
  for (const el of document.querySelectorAll('[data-en]')) el.textContent = el.dataset.en
  for (const el of document.querySelectorAll('[data-en-label]')) el.setAttribute('aria-label', el.dataset.enLabel)
}
