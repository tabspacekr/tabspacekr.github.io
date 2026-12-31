// 메뉴별 페이지 생성 — _src/pages/*.html(본문) + 공용 골격(머리·메뉴·푸터) -> 저장소 루트의 *.html
//
// GitHub Pages 는 정적 파일만 내보내므로 공용 머리·푸터를 빌드 때 각 페이지에 넣어 커밋한다.
// 생성 결과에는 Jekyll 머리말(---)이 없으므로 Jekyll 은 Liquid 처리 없이 그대로 복사한다.
//
// 본문 파일 첫 줄: <!--page {"key":"about","title":"회사 개요","description":"…","lead":"…"}-->
// 본문 안 자리표시: {{icon:이름}}, {{projects}}, {{project-filters}}, {{project-total}},
//                   {{posts}}, {{post-filters}}, {{post-total}}, {{recent-projects}}, {{recent-posts}}
import fs from 'node:fs';
import path from 'node:path';
import { STRINGS, LANGS } from './i18n.mjs';

export const ORIGIN = 'https://www.tabspace.kr';
const GA_ID = 'G-TNGS7LHP2X';

// 지금 만드는 언어의 문구. 렌더링은 모두 동기 함수라 모듈 상태 하나로 충분하다
let T = STRINGS.ko;
export function useLang(lang) {
  if (!STRINGS[lang]) throw new Error(`모르는 언어: ${lang}`);
  T = STRINGS[lang];
}
// 언어마다 있는 페이지가 다르다(독일어·프랑스어판은 고른 페이지만). build.mjs 가 원고를 읽은 뒤 알려 준다
const pageKeys = {};
export function registerPages(lang, keys) { pageKeys[lang] = new Set(keys); }
const has = (key, lang = T.lang) => pageKeys[lang].has(key);
const siteRoot = () => `${ORIGIN}/${T.prefix}`;
const pageUrl = (key, prefix = T.prefix) => `${ORIGIN}/${prefix}${key === 'home' ? '' : outName(key)}`;
// 같은 페이지의 다른 언어 주소(404 는 GitHub Pages 가 루트 것만 쓰므로 한국어만 있다)
export const alternates = (key) => (key === '404' ? [] : LANGS.filter((l) => has(key, l)).map((l) => ({ lang: l, url: pageUrl(key, STRINGS[l].prefix) })));

// 메인 메뉴 묶음: [묶음 키, [화면 키…]]. 이름은 i18n.mjs, 주소는 <화면 키>.html 또는 LINKS(바깥 주소는 새 창)
const GROUP_KEYS = [
  ['company', ['about', 'technology']],
  ['areas', ['business', 'area-zeb', 'area-smart-city', 'area-smart-farm', 'area-embedded', 'area-unmanned']],
  ['solutions', ['solutions', 'product-development', 'reverse-engineering']],
  ['work', ['projects', 'live-demo']],
  ['support', ['insights', 'contact']],
];
const EXTRA_GROUP_KEYS = [
  ['policy', ['email-policy']],
  ['links', ['blog', 'store', 'github']],
];
// 언어별로 다른 메뉴 구성은 i18n.mjs 의 nav·extraNav 에 둔다
const LINKS = { blog: 'https://blog.naver.com/tabspacekr', store: 'https://smartstore.naver.com/tabspace', github: 'https://github.com/tabspacekr' };
// [묶음 이름, [[화면 키, 이름, 주소]…]]
const named = (groups) => groups.map(([g, keys]) => [T.groups[g], keys.map((k) => [k, T.menu[k], LINKS[k] || outName(k)])]);
const GROUPS = () => named(T.nav || GROUP_KEYS);
const ALL_GROUPS = () => named((T.nav || GROUP_KEYS).concat(T.extraNav || EXTRA_GROUP_KEYS));

// 선 아이콘(24px, stroke=currentColor). 장식용이라 aria-hidden.
const ICONS = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  building: '<rect x="4" y="3" width="10" height="18" rx="1"/><path d="M14 9h6v12h-6"/><path d="M7 7h1M10 7h1M7 11h1M10 11h1M7 15h1M10 15h1M17 13h1M17 17h1"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  store: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9h16v2a3 3 0 0 1-5.3 1.9A3 3 0 0 1 12 14a3 3 0 0 1-2.7-1.1A3 3 0 0 1 4 11z"/><path d="M5 13.5V20h14v-6.5"/><path d="M10 20v-4h4v4"/>',
  leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l7-7"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  chart: '<path d="M4 4v16h16"/><path d="M8 15l4-5 3 3 5-6"/>',
  pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 6.7-6.7"/><path d="M14.7 6.3L13 4.6a4 4 0 0 0-5.4 5.4L3 14.6 6.4 18l4.6-4.6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ext: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M8 7h7M8 11h5"/>',
  bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 8.5a4.8 4.8 0 0 1-.5 9.5z"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0"/><path d="M5.5 12.5a10 10 0 0 1 13 0"/><path d="M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r=".8"/>',
  cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  server: '<rect x="4" y="4" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><path d="M8 7.5h.01M8 16.5h.01"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  badge: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
  auto: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
  light: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',
  dark: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  left: '<path d="M15 6l-6 6 6 6"/>',
};
export const icon = (name, cls = 'ico') => {
  if (!ICONS[name]) throw new Error(`알 수 없는 아이콘: ${name}`);
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isExternal = (href) => /^https?:/.test(href);
const newWin = () => ` target="_blank" rel="noopener" title="${T.newWindowTitle}"`;
const newMark = (href) => (isExternal(href) ? ` ${icon('ext', 'ico ext')}<span class="sr-only">${T.newWindow}</span>` : '');
const link = (href, label, current, extraAttr = '') =>
  `<a href="${isExternal(href) ? href : './' + href}"${isExternal(href) ? newWin() : ''}${current ? ' aria-current="page"' : ''}${extraAttr}>${esc(label)}${newMark(href)}</a>`;

const groupOf = (key) => ALL_GROUPS().find(([, items]) => items.some(([k]) => k === key));

/* ── 머리 ── */
// 언어 선택: 같은 페이지의 각 언어판(그 언어에 없는 페이지와 404 는 첫 화면). 지금 언어는 선택된 상태로 보인다. 좁은 화면은 KO·EN·DE·FR 만 보인다(site.css)
const langLinks = (key) => LANGS.map((l) => `<a href="${T.prefix ? '../' : './'}${STRINGS[l].prefix}${outName(key !== '404' && has(key, l) ? key : 'home')}" hreflang="${l}" lang="${l}"${l === T.lang ? ' aria-current="true"' : ''}><span class="full">${STRINGS[l].langName}</span><span class="code" aria-hidden="true">${l.toUpperCase()}</span></a>`).join('');
function renderHeader(key) {
  const current = groupOf(key);
  const gnb = GROUPS().map(([name, items]) => {
    const isCur = current && current[0] === name;
    return `<li>
          <a class="gnb-main${isCur ? ' is-current' : ''}" href="./${items[0][2]}" aria-expanded="false">${esc(name)}</a>
          <ul class="gnb-sub">${items.map(([k, label, href]) => `<li>${link(href, label, k === key)}</li>`).join('')}</ul>
        </li>`;
  }).join('\n        ');

  const all = ALL_GROUPS().map(([name, items]) => `<section>
            <h3>${esc(name)}</h3>
            <ul>${items.map(([k, label, href]) => `<li>${link(href, label, k === key)}</li>`).join('')}</ul>
          </section>`).join('\n          ');

  return `<a class="skip-link" href="#main">${T.skip}</a>
  <div class="topline">
    <div class="inner">
      <p class="svc">${T.topline}</p>
      <div class="lang-switch" role="group" aria-label="${T.langGroup}">${langLinks(key)}</div>
      <div class="theme-switch" role="group" aria-label="${T.theme.group}">
        <button type="button" data-theme-set="auto" aria-pressed="true">${icon('auto')}<span class="full">${T.theme.auto}</span></button>
        <button type="button" data-theme-set="light" aria-pressed="false">${icon('light')}<span class="full">${T.theme.light}</span></button>
        <button type="button" data-theme-set="dark" aria-pressed="false">${icon('dark')}<span class="full">${T.theme.dark}</span></button>
      </div>
    </div>
  </div>
  <header class="site-header">
    <div class="inner branding">
      <a class="logo" href="./index.html"><span class="mark" role="img" aria-label="${T.logoLabel}"></span><span class="tag">${T.logoTag}</span></a>
      <ul class="util">
${T.koreanLinks ? `        <li>${link(LINKS.blog, T.menu.blog)}</li>
        <li>${link(LINKS.store, T.storeShort)}</li>
` : `        <li>${link(LINKS.github, T.menu.github)}</li>
`}        <li>${link('contact.html', T.menu.contact, key === 'contact')}</li>
      </ul>
    </div>
    <nav class="gnb-bar" aria-label="${T.mainNav}">
      <div class="inner">
        <ul class="gnb">
        ${gnb}
        </ul>
        <button type="button" class="allmenu-btn" aria-expanded="false" aria-controls="allmenu">${icon('menu')}<span class="sr-only">${T.allMenuOpen}</span></button>
      </div>
    </nav>
    <div class="allmenu" id="allmenu" role="dialog" aria-modal="true" aria-labelledby="allmenuTitle" hidden>
      <div class="allmenu-dim"></div>
      <div class="allmenu-box">
        <div class="allmenu-hd"><h2 id="allmenuTitle">${T.allMenu}</h2><button type="button" class="allmenu-x">${icon('close')}<span class="sr-only">${T.allMenuClose}</span></button></div>
        <div class="allmenu-grid">
          ${all}
        </div>
      </div>
    </div>
  </header>`;
}

/* ── 하위 화면 머리(경로 + 묶음 탭) ── */
function renderSubhead(key, title) {
  const group = groupOf(key);
  if (!group) return '';
  const [name, items] = group;
  const tabs = items.length > 1
    ? `<nav class="subnav" aria-label="${esc(T.subNav(name))}"><div class="inner"><ul>${items.map(([k, label, href]) => `<li>${link(href, label, k === key)}</li>`).join('')}</ul></div></nav>`
    : '';
  return `<div class="subhead">
    <div class="inner">
      <ol class="crumb" aria-label="${T.crumb}">
        <li class="home"><a href="./index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z"/></svg>${T.home}</a></li>
${items.length > 1 ? `        <li><a href="./${items[0][2]}">${esc(name)}</a></li>\n` : ''}        <li aria-current="page">${esc(title)}</li>
      </ol>
    </div>
  </div>
  ${tabs}`;
}

/* ── 푸터 ── */
function renderFooter() {
  return `<nav class="foot-quick" aria-label="${T.foot.quick}">
    <div class="inner">
      <ul>
        <li><a href="./contact.html">${icon('mail')}${T.foot.inquiry}</a></li>
        <li><a href="./projects.html">${icon('grid')}${T.foot.work}</a></li>
${T.koreanLinks ? `        <li><a href="https://blog.naver.com/tabspacekr"${newWin()}>${icon('book')}${T.menu.blog}${newMark('https://')}</a></li>
        <li><a href="https://smartstore.naver.com/tabspace"${newWin()}>${icon('bag')}${T.storeShort}${newMark('https://')}</a></li>
` : ''}      </ul>
    </div>
  </nav>
  <footer class="site-footer">
    <div class="inner">
      <div class="foot-top">
        <div>
          <span class="foot-logo" role="img" aria-label="${T.logoLabel}"></span>
          <address class="foot-info">
            <span>${T.foot.company}</span><span>${T.foot.address}</span><br>
            ${T.foot.main ? `<span>${T.foot.main} <a href="tel:${T.foot.mainTel}">${T.foot.mainNo}</a></span>` : ''}<span>${T.foot.office} <a href="tel:${T.foot.officeTel}">${T.foot.officeNo}</a></span><br>
            <span>${T.foot.registration}</span>
          </address>
        </div>
        <div class="foot-links">
          <section>
            <h2>${T.foot.guide}</h2>
            <ul>
${T.koreanLinks ? `              <li><a class="strong" href="./email-policy.html">${T.menu['email-policy']}</a></li>
              <li><a href="./about.html#registrations">${T.foot.registrations}</a></li>
` : `              <li><a class="strong" href="./impressum.html">${T.menu.impressum}</a></li>
              <li><a class="strong" href="./privacy.html">${T.menu.privacy}</a></li>
`}              <li><a href="./contact.html">${T.menu.contact}</a></li>
            </ul>
          </section>
          <section>
            <h2>${T.foot.links}</h2>
            <ul>
${T.koreanLinks ? `              <li><a href="https://blog.naver.com/tabspacekr"${newWin()}>${T.foot.blog}${newMark('https://')}</a></li>
              <li><a href="https://smartstore.naver.com/tabspace"${newWin()}>${T.foot.store}${newMark('https://')}</a></li>
` : ''}              <li><a href="https://github.com/tabspacekr"${newWin()}>${T.foot.github}${newMark('https://')}</a></li>
            </ul>
          </section>
        </div>
      </div>
      <div class="foot-bottom">
${T.foot.email ? `        ${T.foot.emailComment}
        <p class="email-collect-refusal">${T.foot.email}</p>
` : ''}        <p class="copyright">© 2021-<span id="current-year"></span> TabSpace. All rights reserved.</p>
      </div>
    </div>
  </footer>
  <aside class="quickmenu" aria-label="${T.quick.label}">
    <ul class="quickmenu-list" id="quickmenuList">
      <li><a href="./contact.html">${icon('mail')}${T.quick.inquiry}</a></li>
      <li><a href="./projects.html">${icon('grid')}${T.quick.work}</a></li>
${T.koreanLinks ? `      <li><a href="./live-demo.html">${icon('pulse')}${T.quick.demo}</a></li>
      <li><a href="https://blog.naver.com/tabspacekr"${newWin()}>${icon('book')}${T.quick.blog}<span class="sr-only">${T.newWindow}</span></a></li>
` : ''}    </ul>
    <button type="button" class="quickmenu-btn quickmenu-tog" aria-expanded="false" aria-controls="quickmenuList">${icon('grid')}<span class="sr-only">${T.quick.open}</span></button>
    <button type="button" class="quickmenu-btn to-top">${icon('up')}<span class="sr-only">${T.quick.top}</span></button>
  </aside>`;
}

/* ── SEO: 공유 카드(OG·트위터), 구조화 데이터(JSON-LD) ── */
const org = () => ({
  '@type': 'Organization',
  '@id': `${ORIGIN}/#organization`,
  name: T.brand,
  legalName: T.legalName,
  alternateName: T.alternateName,
  url: siteRoot(),
  logo: `${ORIGIN}/assets/img/favicon-192.png`,
  description: T.orgDescription,
  telephone: T.foot.mainNo || T.foot.officeNo,
  address: T.address,
  sameAs: T.koreanLinks ? Object.values(LINKS) : [LINKS.github],
});
const ORG_REF = { '@id': `${ORIGIN}/#organization` };
function jsonLd(meta, url) {
  if (meta.key === '404') return null;
  if (meta.key === 'home') {
    return { '@context': 'https://schema.org', '@graph': [org(), { '@type': 'WebSite', '@id': `${siteRoot()}#website`, url: siteRoot(), name: T.brand, inLanguage: T.ldLang, publisher: ORG_REF }] };
  }
  const group = groupOf(meta.key);
  const crumbs = [[T.home, siteRoot()]];
  if (group && group[1].length > 1) crumbs.push([group[0], pageUrl(group[1][0][0])]);
  crumbs.push([meta.title, url]);
  const service = meta.service
    ? [{ '@type': 'Service', '@id': `${url}#service`, name: meta.title, serviceType: meta.title, description: meta.description, provider: ORG_REF, areaServed: { '@type': 'Country', name: 'KR' } }]
    : [];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...service,
      { '@type': 'WebPage', '@id': url, url, name: meta.title, description: meta.description, inLanguage: T.ldLang, isPartOf: { '@id': `${siteRoot()}#website` }, publisher: ORG_REF },
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    ],
  };
}
function renderSeo(meta, url, fullTitle) {
  if (meta.key === '404') return '';
  const img = `${ORIGIN}/assets/img/${T.ogImage}`;
  const ld = jsonLd(meta, url);
  return `<meta property="og:type" content="website">
  <meta property="og:site_name" content="${T.brand}">
  <meta property="og:locale" content="${T.ogLocale}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(meta.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${img}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${T.ogImageAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(fullTitle)}">
  <meta name="twitter:description" content="${esc(meta.description)}">
  <meta name="twitter:image" content="${img}">${meta.keywords ? `\n  <meta name="keywords" content="${esc(meta.keywords)}">` : ''}
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
}

/* ── <head> ── */
// 검색엔진에 각 언어판이 짝임을 알린다. 맞는 언어가 없는 방문자(x-default)는 영어로 보낸다(영어판에 없는 페이지는 생략)
function hreflangLinks(key) {
  const alts = alternates(key);
  const en = alts.find((a) => a.lang === 'en');
  return alts.concat(en ? { lang: 'x-default', url: en.url } : [])
    .map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${a.url}">`).join('\n  ');
}
function renderHead(meta, refs) {
  const url = pageUrl(meta.key);
  const fullTitle = meta.key === 'home' ? T.homeTitle : `${meta.title} | ${T.brand}`;
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
  <meta name="author" content="${T.brand}">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(meta.description)}">
  ${meta.key === '404' ? '<base href="/">\n  <meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">\n  ${hreflangLinks(meta.key)}`}
  ${renderSeo(meta, url, fullTitle)}
  <!-- 테마: 첫 그리기 전에 정한다(깜빡임 방지). 선택은 shell.js 가 저장한다 -->
  <script>(function(){var t;try{t=localStorage.getItem('ts-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t)})();</script>
  <link rel="icon" type="image/png" sizes="48x48" href="./assets/img/favicon-48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="./assets/img/favicon-96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="./assets/img/favicon-192.png">
  <link rel="apple-touch-icon" href="./assets/img/apple-touch-icon.png">
  <!-- 스타일·스크립트는 _src/ 원본을 tools/build 로 묶은 결과물이다. 이 파일도 빌드 결과물이므로 _src/pages/ 를 고친 뒤 \`cd tools && npm run build\` -->
${T.fonts.map((f) => `  <link rel="preload" href="./assets/fonts/${f}" as="font" type="font/woff2" crossorigin>\n`).join('')}  <link rel="stylesheet" href="./assets/dist/${refs.css}">${T.analytics ? ANALYTICS : ''}`;
}
// 독일은 동의 없는 방문 통계를 금지하므로(TDDDG 25조) 독일어·프랑스어판에는 넣지 않는다(i18n.mjs 의 analytics)
const ANALYTICS = `
  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');</script>
  <!-- 실사용자 측정(RUM): 첫 화면 제목이 실제로 보인 시점. 전송은 body 끝 web-vitals 스크립트가 한다 -->
  <script>(function p(){var h=document.querySelector('main h1');if(h&&parseFloat(getComputedStyle(h).opacity)>=0.99){window.__heroVisible=Math.round(performance.now());return;}if(performance.now()<15000)requestAnimationFrame(p);})();</script>`;

const RUM = `<script type="module">
    const report = async () => {
      const { onLCP, onINP, onCLS, onFCP, onTTFB } = await import('./assets/vendor/web-vitals-5.3.0.attribution.js');
      const ct = navigator.connection?.effectiveType || 'na';
      const tgt = a => (a?.target || a?.interactionTarget || a?.largestShiftTarget || '').slice(0, 100);
      const send = m => window.gtag && gtag('event', m.name, {
        value: Math.round(m.name === 'CLS' ? m.delta * 1000 : m.delta),
        metric_id: m.id, metric_value: m.value, metric_rating: m.rating,
        debug_target: tgt(m.attribution),
        lcp_render_delay: m.name === 'LCP' ? Math.round(m.attribution.elementRenderDelay) : undefined,
        effective_type: ct, page_key: document.body.dataset.page
      });
      [onLCP, onINP, onCLS, onFCP, onTTFB].forEach(f => f(send));
      setTimeout(() => {
        const css = performance.getEntriesByType('resource')
          .find(e => e.name.startsWith(location.origin) && e.name.endsWith('.css') && e.transferSize > 0);
        const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0;
        window.gtag && gtag('event', 'hero_visible', {
          value: window.__heroVisible == null ? -1 : Math.round(Math.max(window.__heroVisible, fcp)),
          effective_type: ct, page_key: document.body.dataset.page,
          layout_overflow: document.documentElement.scrollWidth > innerWidth ? 1 : 0,
          css_wait: css ? Math.round(css.responseStart - css.requestStart) : -1
        });
      }, 3000);
    };
    document.readyState === 'complete' ? report() : addEventListener('load', report);
  </script>`;

/* ── 데이터 목록(빌드 때 그린다: 검색엔진이 읽고, 자리가 미리 잡혀 화면이 밀리지 않는다) ── */
function projectPicture(p, eager = false) {
  const size = p.imageWidth || 736;
  const sizes = '(min-width: 1200px) 280px, (min-width: 768px) 33vw, 50vw';
  const alt = /logo\.jpg$/.test(p.image) ? T.logoAlt(p.title) : T.photoAlt(p.title);
  const img = `<img src="${p.image}" alt="${esc(alt)}" width="${size}" height="${size}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
  if (!p.avif && !p.webp) return img;
  return `<picture>${p.avif ? `<source type="image/avif" srcset="${p.avif}" sizes="${sizes}">` : ''}${p.webp ? `<source type="image/webp" srcset="${p.webp}" sizes="${sizes}">` : ''}${img}</picture>`;
}

function renderData(data) {
  const { projects, blog } = data;
  const pc = projects.categories;
  const bc = blog.categories;
  const chips = (cats, listId) => `<div class="chips" role="group" aria-label="${T.filterGroup}" data-filter-for="${listId}">
        <button type="button" class="chip" data-filter="all" aria-pressed="true">${T.filterAll}</button>
        ${Object.entries(cats).map(([k, v]) => `<button type="button" class="chip" data-filter="${k}" aria-pressed="false">${esc(v)}</button>`).join('\n        ')}
      </div>`;
  // 블로그 후기(blogUrl)가 없는 사례는 링크 없는 카드로, 위치가 비어 있으면 분류만 적는다
  const projItems = projects.projects.map((p, i) => {
    const body = `
            <div class="ph">${projectPicture(p, i < 4)}<span class="badge solid">${esc(pc[p.category] || p.category)}</span></div>
            <div class="bd"><h3>${esc(p.title)}</h3><p class="loc">${icon('pin')}${p.location ? `${esc(p.location)} · ` : ''}${esc(p.subCategory)}</p>${p.blogUrl ? `<span class="sr-only">${T.blogOpens}</span>` : ''}</div>
          `;
    return `<li data-category="${p.category}">
          ${p.blogUrl ? `<a class="proj" href="${p.blogUrl}"${newWin()}>${body}</a>` : `<div class="proj">${body}</div>`}
        </li>`;
  }).join('\n        ');
  const posts = [...blog.posts].sort((a, b) => b.date.localeCompare(a.date));
  const postItems = posts.map((p) => `<li data-category="${p.category}" id="${p.id}">
          <article class="card post fx">
            <div class="head"><span class="badge">${esc(bc[p.category] || p.category)}</span><time datetime="${p.date}" class="meta">${p.date}</time></div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.excerpt)}</p>
            <p class="meta"><span>${esc(p.author)}</span><span>${T.readTime(esc(p.readTime))}</span></p>
            <ul class="tags">${p.tags.slice(0, 3).map((t) => `<li>#${esc(t)}</li>`).join('')}</ul>
          </article>
        </li>`).join('\n        ');
  // 최근 구축 사례: projects.json 의 순서(최신 사례가 앞)대로 5건. 블로그 링크가 없으면 누를 수 없는 줄로, 위치가 없으면 비운다
  const recentProjects = projects.projects.slice(0, 5)
    .map((p) => {
      const inner = `<span class="badge">${esc(pc[p.category] || p.category)}</span><span class="tit">${esc(p.title)}</span><span class="date">${esc(p.location || '')}</span>`;
      return p.blogUrl ? `<li><a href="${p.blogUrl}"${newWin()}>${inner}<span class="sr-only">${T.newWindow}</span></a></li>` : `<li><div class="row">${inner}</div></li>`;
    }).join('\n            ');
  const recentPosts = posts.slice(0, 5)
    .map((p) => `<li><a href="./insights.html#${p.id}"><span class="badge">${esc(bc[p.category] || p.category)}</span><span class="tit">${esc(p.title)}</span><time class="date" datetime="${p.date}">${p.date}</time></a></li>`).join('\n            ');
  return {
    'projects': projItems,
    'project-filters': chips(pc, 'project-list'),
    'project-total': String(projects.projects.length),
    'posts': postItems,
    'post-filters': chips(bc, 'post-list'),
    'post-total': String(posts.length),
    'recent-projects': recentProjects,
    'recent-posts': recentPosts,
  };
}


/* ── 사업 분야 하위 영역 페이지(_src/areas.json → area-*.html) ──
   다섯 영역이 같은 틀(소개 → 문제·해법 → 기능 → 구축 사례 → 기술 → 관련 사례 → 문의)을 쓴다. */
function relLink(href) {
  return /^https?:/.test(href) ? `href="${href}"${newWin()}` : `href="./${href}"`;
}
function areaShot(dir, name, big, alt, title, desc) {
  const sm = `./assets/img/${dir}/${name}-600`;
  const bg = `./assets/img/${dir}/${name}-${big}`;
  const sizes = '(min-width: 1024px) 285px, (min-width: 768px) 50vw, 100vw';
  return `<li><figure class="shot"><a href="${bg}.jpg" data-lightbox="area" title="${T.enlarge}"><picture>
          <source type="image/avif" srcset="${sm}.avif 600w, ${bg}.avif ${big}w" sizes="${sizes}">
          <source type="image/webp" srcset="${sm}.webp 600w, ${bg}.webp ${big}w" sizes="${sizes}">
          <img src="${sm}.jpg" width="600" height="375" alt="${esc(alt)}" loading="lazy" decoding="async"></picture><span class="sr-only">${T.enlargeSr}</span></a>
          <figcaption><b>${esc(title)}</b><span>${esc(desc)}</span></figcaption></figure></li>`;
}
// 언어별 원고 폴더: _src/en/ · _src/de/ · _src/fr/ (한국어는 _src/ 와 data/)
const langDir = () => (T.lang === 'ko' ? [] : [T.lang]);
const readJson = (...p) => JSON.parse(fs.readFileSync(path.join(...p), 'utf8'));
export function areaPages(root, data) {
  const file = path.join(root, '_src', ...langDir(), 'areas.json');
  const { areas } = JSON.parse(fs.readFileSync(file, 'utf8'));
  const pc = data.projects.categories;
  return areas.map((a) => {
    const meta = { key: a.key, title: a.menu, description: a.description, lead: a.lead, service: true };
    const issues = a.issues.map(([q, ans]) => `<li class="issue"><p class="q">${esc(q)}</p><p class="a">${esc(ans)}</p></li>`).join('\n        ');
    const features = a.features.map(([ic, t, d]) => `<li class="card"><span class="ic">${icon(ic)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n        ');
    const tech = a.tech.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('\n        ');
    const related = a.related.map(([t, d, href]) => `<li class="card link"><h3>${esc(t)}</h3><p>${esc(d)}</p><a class="btn-text more stretch" ${relLink(href)}>${T.area.more} ${icon('arrow')}${/^https?:/.test(href) ? `<span class="sr-only">${T.newWindow}</span>` : ''}</a></li>`).join('\n        ');
    let caseBlock = '';
    if (a.case) {
      const pts = a.case.points.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('\n          ');
      const shots = a.case.shots.map(([n, big, alt, t, d]) => areaShot('farm', n, big, alt, t, d)).join('\n        ');
      caseBlock = `
  <section class="sec" aria-labelledby="caseTitle">
    <h2 class="sec-title" id="caseTitle">${esc(a.case.title)}</h2>
    <p class="sec-desc">${esc(a.case.desc)}</p>
    <ul class="shots ui four">
        ${shots}
    </ul>
    <ul class="points" style="margin-top:32px">
          ${pts}
    </ul>
  </section>`;
    }
    let projBlock = '';
    if (a.projectCategories.length) {
      const list = data.projects.projects.filter((p) => a.projectCategories.includes(p.category));
      const cards = list.slice(0, 8).map((p) => {
        const body = `<div class="ph">${projectPicture(p)}<span class="badge solid">${esc(pc[p.category] || p.category)}</span></div><div class="bd"><h3>${esc(p.title)}</h3><p class="loc">${icon('pin')}${p.location ? `${esc(p.location)} · ` : ''}${esc(p.subCategory)}</p></div>`;
        return `<li>${p.blogUrl ? `<a class="proj" href="${p.blogUrl}"${newWin()}>${body}<span class="sr-only">${T.newWindow}</span></a>` : `<div class="proj">${body}</div>`}</li>`;
      }).join('\n        ');
      projBlock = `
  <section class="sec" aria-labelledby="projTitle">
    <div class="board-head"><h2 class="sec-title" id="projTitle" style="margin:0">${T.area.projects} <small class="count">${T.area.count(list.length)}</small></h2><a class="btn secondary sm" href="./projects.html#${a.projectCategories[0]}">${T.area.all}</a></div>
    <ul class="proj-grid" style="margin-top:24px">
        ${cards}
    </ul>
  </section>`;
    }
    const body = `<div class="inner">
  <section class="sec area-intro" aria-label="${esc(T.area.intro(a.menu))}">
    <div class="area-hero">
      <span class="ic"><img src="${a.icon}" width="60" height="60" alt=""></span>
      <div class="prose">${a.intro.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
    </div>
  </section>

  <section class="sec" aria-labelledby="issueTitle">
    <h2 class="sec-title" id="issueTitle">${esc(a.issuesTitle || T.area.issues)}</h2>
    <ul class="issues">
        ${issues}
    </ul>
  </section>

  <section class="sec" aria-labelledby="featTitle">
    <h2 class="sec-title" id="featTitle">${esc(a.featuresTitle || T.area.features)}</h2>
    ${a.featuresDesc ? `<p class="sec-desc">${esc(a.featuresDesc)}</p>` : ''}
    <ul class="cards">
        ${features}
    </ul>
  </section>
${caseBlock}${projBlock}
  <section class="sec" aria-labelledby="techTitle">
    <h2 class="sec-title" id="techTitle">${T.area.tech}</h2>
    <table class="info-table">
      <tbody>
        ${tech}
      </tbody>
    </table>
  </section>

  <section class="sec" aria-labelledby="relTitle">
    <h2 class="sec-title" id="relTitle">${T.area.related}</h2>
    <ul class="cards">
        ${related}
    </ul>
  </section>

  <div class="cta-box">
    <div><h2>${esc(T.area.ctaTitle(a.menu))}</h2><p>${T.area.ctaText}</p></div>
    <div class="btns"><a class="btn accent" href="./contact.html">${T.area.cta}</a></div>
  </div>
</div>`;
    return { meta, body };
  });
}

/* ── 페이지 조립 ── */
export function parsePage(src, file) {
  const m = src.match(/^<!--page (\{.*?\})-->\s*\n/);
  if (!m) throw new Error(`${file}: 첫 줄에 <!--page {...}--> 가 없다`);
  const meta = JSON.parse(m[1]);
  for (const k of ['key', 'title', 'description']) if (!meta[k]) throw new Error(`${file}: page.${k} 가 없다`);
  return { meta, body: src.slice(m[0].length) };
}

// en/ 같은 언어 폴더 아래 페이지는 한 단계 깊으므로 공용 파일(assets·data) 경로만 ../ 로 바꾼다. 페이지끼리의 ./x.html 은 그대로 맞는다
// 본문의 국내 전화 링크(tel:0…)도 해외에서 걸리도록 국가번호로 바꾼다
const rebase = (html) => (T.prefix ? html.replace(/(?<![\w.])\.\/(assets|data)\//g, '../$1/').replace(/href="tel:0/g, 'href="tel:+82') : html);
export const renderPage = (...args) => rebase(render(...args));
function render({ meta, body }, refs, data) {
  const fill = renderData(data);
  const content = body.replace(/\{\{([a-z-]+)(?::([a-z-]+))?\}\}/g, (all, name, arg) => {
    if (name === 'icon') return icon(arg);
    if (name === 'count') {
      const n = data.projects.projects.filter((p) => p.category === arg).length;
      if (!n) throw new Error(`${meta.key}: 분류 ${arg} 의 사례가 없다`);
      return String(n);
    }
    if (!(name in fill)) throw new Error(`${meta.key}: 알 수 없는 자리표시 ${all}`);
    return fill[name];
  });
  const isSub = !['home', '404'].includes(meta.key);
  const pageHead = isSub
    ? `<div class="inner page-head"><h1 class="page-title">${esc(meta.title)}</h1>${meta.lead ? `<p class="page-desc">${esc(meta.lead)}</p>` : ''}</div>\n`
    : '';
  return `<!DOCTYPE html>
<html lang="${T.lang}">
<head>
  ${renderHead(meta, refs)}
</head>
<body data-page="${meta.key}">
  ${renderHeader(meta.key)}
  ${isSub ? renderSubhead(meta.key, meta.title) : ''}
  <main id="main" tabindex="-1" class="${isSub ? 'page' : ''}">
${pageHead}${content.trim()}
  </main>
  ${renderFooter()}
  <script defer src="./assets/dist/${refs.js}"></script>
${T.analytics ? `  ${RUM}\n` : ''}</body>
</html>
`;
}

// 영어 데이터는 한국어 원장 위에 글만 덮는다: { 항목 id: { 바꿀 항목… } }. 빠진 id·모르는 id 가 있으면 멈춘다
function overlay(list, over, idOf, file) {
  const ids = new Set(list.map(idOf));
  const unknown = Object.keys(over).filter((k) => !ids.has(k));
  const missing = [...ids].filter((k) => !over[k]);
  if (unknown.length || missing.length) throw new Error(`${file}: 모르는 항목 [${unknown}] · 빠진 항목 [${missing}]`);
  return list.map((x) => ({ ...x, ...over[idOf(x)] }));
}
export function loadData(root) {
  const projects = readJson(root, 'data', 'projects.json');
  const blog = readJson(root, 'data', 'blog.json');
  // 독일어·프랑스어판은 77건 목록을 옮기지 않고 건수만 쓴다
  if (T.lang === 'ko' || !T.fullData) return { projects, blog };
  const own = (f) => readJson(root, '_src', T.lang, f);
  const [p, b] = ['projects.json', 'blog.json'].map(own);
  const byId = (x) => x.id;
  return {
    projects: { categories: p.categories, projects: overlay(projects.projects, p.projects, byId, `_src/${T.lang}/projects.json`) },
    blog: { categories: b.categories, posts: overlay(blog.posts, b.posts, byId, `_src/${T.lang}/blog.json`) },
  };
}

export const outName = (key) => (key === 'home' ? 'index.html' : `${key}.html`);
