import { I18N } from './i18n.js';

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}
scrollToTop();
window.addEventListener('pageshow', scrollToTop);
window.addEventListener('beforeunload', () => window.scrollTo(0, 0));

function applyLang(lang) {
  if (!I18N[lang]) lang = 'pt';
  document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es' }[lang];
  const translations = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (translations[el.dataset.i18n] != null) el.textContent = translations[el.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    if (translations[el.dataset.i18nHtml] != null) el.innerHTML = translations[el.dataset.i18nHtml];
  });
  window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === lang);
  });
  try { localStorage.setItem('lang', lang); } catch {}
}

const curtain = document.querySelector('.lang-curtain');
let switching = false;
function setLang(lang) {
  if (switching || document.documentElement.lang.startsWith(lang)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return applyLang(lang);
  switching = true;
  curtain.querySelector('span').textContent = lang.toUpperCase();
  curtain.classList.remove('leave');
  void curtain.offsetWidth;
  curtain.classList.add('enter');
  setTimeout(() => {
    applyLang(lang);
    curtain.classList.replace('enter', 'leave');
    setTimeout(() => { curtain.classList.remove('leave'); switching = false; }, 600);
  }, 850);
}

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => setLang(button.dataset.lang));
});
try { applyLang(localStorage.getItem('lang') || 'pt'); } catch { applyLang('pt'); }

const themeButton = document.querySelector('.theme-toggle');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch {}
}
themeButton.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});
try { setTheme(localStorage.getItem('theme') || 'dark'); } catch { setTheme('dark'); }

const heroVideo = document.querySelector('.hero-video');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
function syncHeroVideoMotion() {
  if (motionPreference.matches) {
    heroVideo.pause();
    return;
  }
  heroVideo.play().catch((error) => console.warn('A reprodução do vídeo do hero falhou.', error));
}
syncHeroVideoMotion();
motionPreference.addEventListener('change', syncHeroVideoMotion);
