// Portuguese is the game's own language; English is for browsers that ask for it first. The title screen lets anyone switch.
const wanted = localStorage.getItem('language') ?? navigator.languages.find((tag) => /^(pt|en)\b/i.test(tag)) ?? 'pt'
export const english = wanted.toLowerCase().startsWith('en')
export const tr = (portuguese, inEnglish) => (english ? inEnglish : portuguese)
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
