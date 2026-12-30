// 언어별 공용 문구 — 머리·메뉴·푸터·카드·상세 페이지 틀(pages.mjs)이 쓴다. 본문은 여기 두지 않는다:
// 한국어 본문은 _src/pages·_src/areas.json·data/, 영어 본문은 _src/en/ 아래 같은 이름의 파일에 있다.
// 두 언어의 키 구성은 같아야 한다(checkKeys 가 빌드 때 확인).

const EMAIL_LAW_COMMENT = '<!-- 이메일 무단수집 거부 고지(정보통신망법 제50조의2): 법적 보호는 "수집을 거부하는 의사가 명시된" 홈페이지에서만 성립하므로 모든 페이지 본문에 상시 노출한다 -->';

const ko = {
  lang: 'ko',
  prefix: '',               // 저장소 루트
  ldLang: 'ko-KR',
  ogLocale: 'ko_KR',
  ogImage: 'og-image.jpg',
  brand: '탭스페이스',
  legalName: '주식회사 탭스페이스',
  alternateName: 'TabSpace',
  orgDescription: 'AI와 IoT를 융합해 무인매장·상업시설·스마트빌딩 자동화 솔루션을 제공하는 IoT 전문기업',
  address: { '@type': 'PostalAddress', streetAddress: '매봉산로 18, 405호', addressLocality: '마포구', addressRegion: '서울특별시', addressCountry: 'KR' },
  homeTitle: '탭스페이스 - AI 시대의 IoT 자동화 솔루션',
  ogImageAlt: '탭스페이스 — AI 시대의 IoT',
  groups: { company: '회사 소개', areas: '사업 분야', solutions: '솔루션', work: '구축 사례', support: '고객 지원', policy: '사이트 정책', links: '바로가기' },
  menu: {
    about: '회사 개요', technology: '기술 역량',
    business: '사업 분야', 'area-zeb': '제로에너지 건축물', 'area-smart-city': '스마트홈·시티', 'area-smart-farm': '스마트팜·농업', 'area-embedded': '임베디드 시스템', 'area-unmanned': '무인매장 관리',
    solutions: 'AI 솔루션', 'product-development': 'IoT 제품 개발', 'reverse-engineering': '리버스 엔지니어링',
    projects: '프로젝트', 'live-demo': '라이브 데모',
    insights: '기술 인사이트', contact: '문의하기',
    'email-policy': '이메일무단수집거부', blog: '네이버 블로그', store: '네이버 스마트스토어', github: '깃허브 저장소',
  },
  home: '홈',
  newWindowTitle: '새 창에서 열립니다',
  newWindow: '(새 창)',
  skip: '본문 바로가기',
  topline: '탭스페이스는 AI와 IoT를 융합해 무인매장·상업시설·스마트빌딩 자동화 솔루션을 만드는 IoT 전문기업입니다.',
  langName: '한국어',
  langGroup: '언어 선택',
  theme: { group: '화면 테마', auto: '자동', light: '라이트', dark: '다크' },
  logoLabel: '탭스페이스(tabspace)',
  logoTag: 'AI 시대의 IoT 자동화 솔루션',
  storeShort: '스마트스토어',
  mainNav: '주 메뉴',
  allMenu: '전체 메뉴',
  allMenuOpen: '전체 메뉴 보기',
  allMenuClose: '전체 메뉴 닫기',
  subNav: (name) => `${name} 하위 메뉴`,
  crumb: '현재 위치',
  foot: {
    quick: '바로가기', inquiry: '솔루션 도입 문의', work: '구축 사례',
    company: '주식회사 탭스페이스', address: '서울특별시 마포구 매봉산로 18, 405호',
    main: '대표번호', mainTel: '050713997864', mainNo: '0507-1399-7864', office: '사무실(주간)', officeTel: '07077805577', officeNo: '070-7780-5577',
    registration: '통신판매업신고번호 제 2026-서울마포-0456 호',
    guide: '안내', registrations: '등록·인증 현황', links: '사이트 링크',
    blog: '탭스페이스 네이버 블로그', store: '탭스페이스 네이버 스마트스토어', github: '탭스페이스 깃허브 저장소',
    emailComment: EMAIL_LAW_COMMENT,
    email: '본 웹사이트에 게시된 이메일 주소가 전자우편 수집 프로그램이나 그 밖의 기술적 장치를 이용하여 무단으로 수집되는 것을 거부하며, 이를 위반 시 1년 이하의 징역 또는 1천만원 이하의 벌금에 처해질 수 있습니다. (정보통신망 이용촉진 및 정보보호 등에 관한 법률 제50조의2, 제74조)',
  },
  quick: { label: '빠른 메뉴', inquiry: '도입 문의', work: '구축 사례', demo: '라이브 데모', blog: '블로그', open: '빠른 메뉴 펴기', top: '맨 위로' },
  logoAlt: (title) => `${title} — 공식 로고`,
  photoAlt: (title) => `${title} 구축 사진`,
  filterGroup: '분류',
  filterAll: '전체',
  blogOpens: '(새 창에서 블로그 글이 열립니다)',
  readTime: (t) => `읽는 시간 ${t}`,
  enlarge: '크게 보기',
  enlargeSr: '(크게 보기)',
  area: {
    more: '자세히 보기', projects: '구축 사례', count: (n) => `${n}건`, all: '전체 보기', intro: (m) => `${m} 소개`,
    issues: '현장의 문제와 해법', features: '주요 기능', tech: '적용 기술', related: '함께 보면 좋은 내용',
    ctaTitle: (m) => `${m} 도입을 검토하고 계신가요?`, ctaText: '현장 환경과 기존 설비를 알려 주시면 맞춤 구성을 제안해 드립니다.', cta: '도입 문의',
  },
};

const en = {
  lang: 'en',
  prefix: 'en/',
  ldLang: 'en',
  ogLocale: 'en_US',
  ogImage: 'og-image-en.jpg',
  brand: 'TabSpace',
  legalName: 'TabSpace Co., Ltd.',
  alternateName: '탭스페이스',
  orgDescription: 'An IoT company combining AI and IoT to automate unmanned stores, commercial facilities and smart buildings',
  address: { '@type': 'PostalAddress', streetAddress: '405, 18 Maebongsan-ro', addressLocality: 'Mapo-gu', addressRegion: 'Seoul', addressCountry: 'KR' },
  homeTitle: 'TabSpace - IoT Automation Solutions for the AI Era',
  ogImageAlt: 'TabSpace — IoT for the AI era',
  groups: { company: 'Company', areas: 'Business Areas', solutions: 'Solutions', work: 'Our Work', support: 'Resources', policy: 'Site Policy', links: 'Links' },
  menu: {
    about: 'About Us', technology: 'Technology',
    business: 'Business Areas', 'area-zeb': 'Zero-Energy Buildings', 'area-smart-city': 'Smart Home & City', 'area-smart-farm': 'Smart Farming', 'area-embedded': 'Embedded Systems', 'area-unmanned': 'Unmanned Stores',
    solutions: 'AI Solutions', 'product-development': 'IoT Product Development', 'reverse-engineering': 'Reverse Engineering',
    projects: 'Projects', 'live-demo': 'Live Demo',
    insights: 'Insights', contact: 'Contact',
    'email-policy': 'Email Collection Refusal', blog: 'Naver Blog (Korean)', store: 'Naver Smart Store (Korean)', github: 'GitHub',
  },
  home: 'Home',
  newWindowTitle: 'Opens in a new window',
  newWindow: '(new window)',
  skip: 'Skip to main content',
  topline: 'TabSpace combines AI and IoT to automate unmanned stores, commercial facilities and smart buildings.',
  langName: 'English',
  langGroup: 'Language',
  theme: { group: 'Color theme', auto: 'Auto', light: 'Light', dark: 'Dark' },
  logoLabel: 'TabSpace',
  logoTag: 'IoT automation for the AI era',
  storeShort: 'Smart Store (Korean)',
  mainNav: 'Main menu',
  allMenu: 'All menus',
  allMenuOpen: 'Open all menus',
  allMenuClose: 'Close all menus',
  subNav: (name) => `${name} submenu`,
  crumb: 'You are here',
  foot: {
    quick: 'Quick links', inquiry: 'Talk to us', work: 'Projects',
    company: 'TabSpace Co., Ltd.', address: '405, 18 Maebongsan-ro, Mapo-gu, Seoul, Republic of Korea',
    main: 'Main', mainTel: '+8250713997864', mainNo: '+82-507-1399-7864', office: 'Office (daytime, KST)', officeTel: '+827077805577', officeNo: '+82-70-7780-5577',
    registration: 'Mail-order business registration no. 2026-Seoul Mapo-0456',
    guide: 'Information', registrations: 'Registrations & certifications', links: 'Elsewhere',
    blog: 'TabSpace on Naver Blog (Korean)', store: 'TabSpace on Naver Smart Store (Korean)', github: 'TabSpace on GitHub',
    emailComment: '<!-- Statutory refusal notice, shown on every page (Network Act, Article 50-2) -->',
    email: 'We refuse the unauthorized collection of email addresses published on this website by email-harvesting programs or any other technical means. Violations are punishable by up to one year in prison or a fine of up to KRW 10 million. (Articles 50-2 and 74 of the Korean Act on Promotion of Information and Communications Network Utilization and Information Protection)',
  },
  quick: { label: 'Quick menu', inquiry: 'Contact', work: 'Projects', demo: 'Live demo', blog: 'Blog', open: 'Open quick menu', top: 'Back to top' },
  logoAlt: (title) => `${title} — official logo`,
  photoAlt: (title) => `Image for ${title}`,
  filterGroup: 'Category',
  filterAll: 'All',
  blogOpens: '(opens a Korean blog post in a new window)',
  readTime: (t) => `${t} read`,
  enlarge: 'View larger',
  enlargeSr: '(view larger)',
  area: {
    more: 'Read more', projects: 'Projects', count: (n) => `${n}`, all: 'View all', intro: (m) => `About ${m}`,
    issues: 'Problems on site, and how we solve them', features: 'Key features', tech: 'Technology', related: 'Related pages',
    ctaTitle: (m) => `Thinking about ${m}?`, ctaText: 'Tell us about your site and the equipment you have, and we will propose a setup that fits.', cta: 'Contact us',
  },
};

function checkKeys(a, b, at = '') {
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (!(k in a) || !(k in b)) throw new Error(`i18n.mjs: ${at}${k} 가 한 언어에만 있다`);
    if (a[k] && typeof a[k] === 'object') checkKeys(a[k], b[k], `${at}${k}.`);
  }
}
checkKeys(ko, en);

export const STRINGS = { ko, en };
export const LANGS = Object.keys(STRINGS);
