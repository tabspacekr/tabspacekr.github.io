/**
 * 스크립트가 화면에 넣는 문구(언어별). 맨 먼저 합쳐지며, 모르는 언어는 영어를 쓴다.
 * TS_TEXT.base 는 언어 폴더(en/ 등)에서 공용 파일(assets·data)로 가는 경로다.
 */
window.TS_TEXT = (function () {
  'use strict';
  var lang = document.documentElement.lang;
  var all = {
    ko: { copy: '복사', copied: '복사됨', copyManual: '직접 복사해 주세요', quickOpen: '빠른 메뉴 펴기', quickClose: '빠른 메뉴 접기', larger: '이미지 크게 보기', prev: '이전 이미지', next: '다음 이미지', close: '닫기', liveStarted: '실시간 업데이트가 시작되었습니다!' },
    en: { copy: 'Copy', copied: 'Copied', copyManual: 'Please copy it manually', quickOpen: 'Open quick menu', quickClose: 'Close quick menu', larger: 'Larger image', prev: 'Previous image', next: 'Next image', close: 'Close', liveStarted: 'Live updates have started.' },
    de: { copy: 'Kopieren', copied: 'Kopiert', copyManual: 'Bitte manuell kopieren', quickOpen: 'Schnellmenü öffnen', quickClose: 'Schnellmenü schließen', larger: 'Bild vergrößert', prev: 'Vorheriges Bild', next: 'Nächstes Bild', close: 'Schließen' },
    fr: { copy: 'Copier', copied: 'Copié', copyManual: 'Veuillez copier manuellement', quickOpen: 'Ouvrir le menu rapide', quickClose: 'Fermer le menu rapide', larger: 'Image agrandie', prev: 'Image précédente', next: 'Image suivante', close: 'Fermer' }
  };
  var text = all[lang] || all.en;
  text.base = lang === 'ko' ? './' : '../';
  return text;
})();
