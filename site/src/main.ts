import { initHero } from './ts/hero';
import {
  initAccordions, initAutoVideos, initCalc, initCompare, initEmail, initFaqTabs, initFilmSamples, initHeader, initLedger, initLightbox,
  initMenu, initPhone, initReveal, initScrub, initWorkLoops, initAccents, initLogo, initDecode, initDemos,
} from './ts/ui';
import { initConsult } from './ts/consult';
import { initTransition } from './ts/transition';
import { initTrack } from './ts/track';

declare global { interface Window { __ps?: boolean } }
window.__ps = true; // index.html의 안전장치: 스크립트가 실행됐음을 알림

const safe = (name: string, f: () => void) => {
  try { f(); } catch (err) { console.error(`[${name}]`, err); }
};

safe('track', initTrack);
safe('header', initHeader);
safe('transition', initTransition);
safe('menu', initMenu);
safe('consult', initConsult);
safe('lightbox', initLightbox);
safe('calc', initCalc);
safe('ledger', initLedger);
safe('email', initEmail);
safe('phone', initPhone);
safe('work', initWorkLoops);
safe('compare', initCompare);
safe('film', initFilmSamples);
safe('videos', initAutoVideos);
safe('accordion', initAccordions);
safe('faq', initFaqTabs);
safe('scrub', initScrub);
safe('logo', initLogo);
safe('accents', initAccents);
safe('decode', initDecode);
safe('demos', initDemos);
safe('reveal', initReveal);
safe('hero', () => initHero(() => { /* 인트로가 끝나면 html.intro-done */ }));
// 히어로에서 오류가 나도 내용이 가려진 채로 남지 않게
setTimeout(() => document.documentElement.classList.add('intro-done'), 6000);
