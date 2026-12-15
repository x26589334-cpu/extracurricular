/*
 * Generates static landing pages under /areas/:
 *  - 1 hub page listing all 16 regions
 *  - 16 region pages x 12 grades (초1~고3) = 192 region-grade pages
 *  - ~230 district pages x 12 grades = ~2,750 district-grade pages
 * Also (re)writes sitemap-areas.xml with every URL from this run.
 * Re-run this script (`node scripts/generate-areas.js`) whenever region/
 * grade copy needs to change - do not hand-edit the generated files.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const AREAS_DIR = path.join(ROOT, 'areas');
const SITE = 'https://extracurricular.co.kr';

// Copied verbatim from vansuccess.co.kr's scripts/generate-areas.js REGIONS
// dataset (real KR administrative divisions), reused here for the same
// nationwide-targeting approach already used on vansuccess/vendmachine.
const REGIONS = [
  { name: '서울특별시', districts: ['종로구', '중구', '용산구', '성동구', '광진구', '동대문구', '중랑구', '성북구', '강북구', '도봉구', '노원구', '은평구', '서대문구', '마포구', '양천구', '강서구', '구로구', '금천구', '영등포구', '동작구', '관악구', '서초구', '강남구', '송파구', '강동구'] },
  { name: '부산광역시', districts: ['중구', '서구', '동구', '영도구', '부산진구', '동래구', '남구', '북구', '강서구', '해운대구', '사하구', '금정구', '연제구', '수영구', '사상구', '기장군(기장읍 · 장안읍 · 정관읍 · 일광읍)'] },
  { name: '대구광역시', districts: ['중구', '동구', '서구', '남구', '북구', '수성구', '달서구', '달성군(화원읍 · 논공읍 · 다사읍 · 유가읍 · 옥포읍 · 현풍읍)', '군위군(군위읍)'] },
  { name: '인천광역시', districts: ['미추홀구', '연수구', '남동구', '부평구', '계양구', '제물포구', '영종구', '서해구', '검단구', '강화군(강화읍)', '옹진군'] },
  { name: '대전광역시', districts: ['동구', '중구', '서구', '유성구', '대덕구'] },
  { name: '울산광역시', districts: ['중구', '남구', '동구', '북구', '울주군(언양읍 · 온산읍 · 온양읍 · 범서읍 · 청량읍 · 삼남읍)'] },
  { name: '세종특별자치시', districts: [] },
  { name: '전남광주통합특별시', districts: ['동구', '서구', '남구', '북구', '광산구', '목포시', '여수시', '순천시', '나주시', '광양시', '담양군(담양읍)', '곡성군(곡성읍)', '구례군(구례읍)', '고흥군(고흥읍 · 도양읍)', '보성군(보성읍 · 벌교읍)', '화순군(화순읍)', '장흥군(장흥읍 · 관산읍 · 대덕읍)', '강진군(강진읍)', '해남군(해남읍)', '영암군(영암읍 · 삼호읍)', '무안군(무안읍 · 일로읍 · 삼향읍)', '함평군(함평읍)', '영광군(영광읍 · 백수읍 · 홍농읍)', '장성군(장성읍)', '완도군(완도읍 · 금일읍 · 노화읍)', '진도군(진도읍)', '신안군(압해읍 · 지도읍)'] },
  { name: '경기도', districts: ['수원시', '성남시', '의정부시', '안양시', '부천시', '광명시', '평택시', '안산시', '고양시', '구리시', '남양주시', '오산시', '시흥시', '군포시', '과천시', '의왕시', '하남시', '용인시', '파주시', '이천시', '안성시', '김포시', '화성시', '광주시', '동두천시', '양주시', '포천시', '여주시', '양평군(양평읍)', '가평군(가평읍)', '연천군(연천읍 · 전곡읍)'] },
  { name: '강원특별자치도', districts: ['춘천시', '원주시', '강릉시', '동해시', '태백시', '속초시', '삼척시', '홍천군(홍천읍)', '횡성군(횡성읍)', '영월군(영월읍 · 상동읍)', '평창군(평창읍)', '정선군(정선읍 · 고한읍 · 사북읍 · 신동읍)', '철원군(철원읍 · 김화읍 · 갈말읍 · 동송읍)', '화천군(화천읍)', '양구군(양구읍)', '인제군(인제읍)', '고성군(간성읍 · 거진읍)', '양양군(양양읍)'] },
  { name: '충청북도', districts: ['청주시', '충주시', '제천시', '보은군(보은읍)', '옥천군(옥천읍)', '영동군(영동읍)', '증평군(증평읍)', '진천군(진천읍 · 덕산읍)', '괴산군(괴산읍)', '음성군(음성읍 · 금왕읍 · 대소읍)', '단양군(단양읍 · 매포읍)'] },
  { name: '충청남도', districts: ['천안시', '공주시', '보령시', '아산시', '서산시', '논산시', '계룡시', '당진시', '금산군(금산읍)', '부여군(부여읍)', '서천군(서천읍 · 장항읍)', '청양군(청양읍)', '홍성군(홍성읍 · 광천읍 · 홍북읍)', '예산군(예산읍 · 삽교읍)', '태안군(태안읍 · 안면읍)'] },
  { name: '전북특별자치도', districts: ['전주시', '익산시', '군산시', '정읍시', '남원시', '김제시', '완주군(봉동읍 · 삼례읍 · 용진읍)', '진안군(진안읍)', '무주군(무주읍)', '장수군(장수읍)', '임실군(임실읍)', '순창군(순창읍)', '고창군(고창읍)', '부안군(부안읍)'] },
  { name: '경상북도', districts: ['포항시', '경주시', '김천시', '안동시', '구미시', '영주시', '영천시', '상주시', '문경시', '경산시', '의성군(의성읍)', '청송군(청송읍)', '영양군(영양읍)', '영덕군(영덕읍)', '청도군(청도읍 · 화양읍)', '고령군(대가야읍)', '성주군(성주읍)', '칠곡군(왜관읍 · 북삼읍 · 석적읍)', '예천군(예천읍 · 호명읍)', '봉화군(봉화읍)', '울진군(울진읍 · 평해읍)', '울릉군(울릉읍)'] },
  { name: '경상남도', districts: ['창원시', '김해시', '양산시', '진주시', '거제시', '통영시', '사천시', '밀양시', '의령군(의령읍)', '함안군(가야읍 · 칠원읍)', '창녕군(창녕읍 · 남지읍)', '고성군(고성읍)', '남해군(남해읍)', '하동군(하동읍)', '산청군(산청읍)', '함양군(함양읍)', '거창군(거창읍)', '합천군(합천읍)'] },
  { name: '제주특별자치도', districts: ['제주시', '서귀포시'] },
];

// Genuine, differentiated copy per grade - matches the real curriculum
// facts already used on index.html/curriculum.html (자유학기제, 상대평가
// 첫 내신, 진로·융합선택과목, 성취평가제, 학생부종합전형) plus the elementary
// facts used on roadmap.html/index.html (초5 사교육 참여율 증가폭 최대,
// korea.kr 2025-03-13 공식브리핑). No fabricated region-specific claims -
// only the region/district name changes per page.
const GRADES = {
  elem1: { label: '초1', title: '학교 적응과 학습 습관 형성', body: '입학 초기에는 선행보다 매일 일정 시간 책상에 앉는 습관을 만드는 것이 더 중요한 시기입니다. 한글과 기초 연산을 무리 없이 다지며 학습 습관의 기초 체력을 준비합니다.', tags: ['학습 습관', '한글·기초연산', '입학 적응'] },
  elem2: { label: '초2', title: '읽기·쓰기 자립과 연산 정확도', body: '혼자 읽고 쓰는 힘이 자리 잡는 시기로, 두 자리 수 연산의 정확도와 속도를 함께 끌어올립니다.', tags: ['읽기·쓰기 자립', '연산 정확도'] },
  elem3: { label: '초3', title: '교과 학습 본격화, 어휘력 다지기', body: '국어·수학·사회·과학 등 과목이 세분화되는 시기입니다. 어휘력과 곱셈·나눗셈 개념을 탄탄히 다져 이후 학년의 서술형 문제에 대비합니다.', tags: ['교과 세분화', '어휘력', '곱셈·나눗셈'] },
  elem4: { label: '초4', title: '분수·소수와 서술형 대비', body: '분수·소수 등 추상적 개념이 등장하고 서술형 문항 비중이 늘어나는 시기입니다. 개념을 말로 설명할 수 있는지 확인하며 학습 결손을 조기에 잡습니다.', tags: ['분수·소수', '서술형 대비'] },
  elem5: { label: '초5', title: '사교육 참여가 늘어나는 전환점', body: '교육부 공식 통계상 사교육 참여율 증가폭이 전 학년 중 가장 큰 시기로 꼽힙니다. 도형·비율 등 수학 개념 확장과 함께 영어 문법 학습을 시작합니다.', tags: ['수학 개념 확장', '영어 문법 시작'] },
  elem6: { label: '초6', title: '중등 대비, 결손 없는 마무리', body: '초등 6년을 총정리하며 중등 수학의 기초를 점검하는 시기입니다. 무리한 선행보다 결손 없는 마무리가 우선이며, 중1 자유학기제 이후 첫 내신을 대비하는 습관을 함께 준비합니다.', tags: ['중등 대비', '결손 없는 마무리'] },
  mid1: { label: '중1', title: '자유학기제 활용, 기초 개념 다지기', body: '자유학기제로 지필시험 부담이 없는 학기를 활용해, 중등 교과의 기초 개념을 여유 있게 다지는 시기입니다.', tags: ['자유학기제 활용', '기초 개념', '학습 습관'] },
  mid2: { label: '중2', title: '첫 내신 시작, 시험 대비 습관 잡기', body: '자유학기제가 끝나고 본격적으로 지필고사가 시작되는 시기로, 과목별 시험 대비 습관을 처음부터 바르게 잡는 것이 중요합니다.', tags: ['첫 내신', '시험 대비 습관', '과목별 학습법'] },
  mid3: { label: '중3', title: '고교 대비, 고교학점제 구조 이해', body: '고등학교 입학을 앞두고 고교학점제 과목 체계를 미리 이해하고, 진로 방향을 함께 탐색하는 시기입니다.', tags: ['고교학점제 이해', '진로 탐색', '고교 대비'] },
  high1: { label: '고1', title: '첫 내신 상대평가, 과목 선택 준비', body: '고등학교 상대평가 등급이 처음 매겨지는 시기로, 첫 내신을 관리하며 2학년 선택과목을 위한 진로 방향을 함께 잡습니다.', tags: ['첫 내신', '등급 관리', '과목 선택 준비'] },
  high2: { label: '고2', title: '진로·융합선택과목, 성취평가제 대비', body: '진로선택·융합선택과목이 본격적으로 시작되는 시기로, 성취평가제(절대평가) 과목의 학습법을 상대평가 과목과 구분해 지도합니다.', tags: ['진로선택과목', '융합선택과목', '성취평가제'] },
  high3: { label: '고3', title: '등급 마무리, 학생부 연계 정리', body: '남은 과목의 등급을 마무리하고, 그동안 선택한 과목 이수 현황을 학생부종합전형 등 대입 전형과 연계해 정리하는 시기입니다.', tags: ['등급 마무리', '학생부 연계', '대입 전형'] },
};
const GRADE_LIST = Object.values(GRADES);

function baseName(district) {
  return district.replace(/\(.*\)$/, '');
}
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function topicParticle(name) {
  const code = name.charCodeAt(name.length - 1) - 0xac00;
  if (code < 0 || code > 11171) return '은';
  return code % 28 === 0 ? '는' : '은';
}
function isElem(grade) { return grade.label.charAt(0) === '초'; }

function regionSlug(region, grade) { return `${region.name}-${grade.label}과외`; }
function districtSlug(region, district, grade) { return `${region.name}-${baseName(district)}-${grade.label}과외`; }

function head(title, desc, canonical, keywords) {
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#14213A">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta name="keywords" content="${esc(keywords)}">
<link rel="canonical" href="${canonical}">
<link rel="stylesheet" href="/assets/site.css">
<link href="https://fonts.googleapis.com/css2?family=Pretendard:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<meta property="og:type" content="website">
<meta property="og:site_name" content="1등급만들기">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:url" content="${canonical}">`;
}
function header() {
  return `<header>
  <div class="wrap nav">
    <a class="logo" href="/"><span class="logo-mark">1</span>1등급만들기</a>
    <a class="nav-cta" href="/#apply">무료 진단 신청</a>
  </div>
</header>
<div class="mobile-cta-bar">
  <a class="mobile-cta-call" href="https://open.kakao.com/o/svHm7W8b" data-chat>🎧 채팅</a>
  <a class="mobile-cta-kakao" href="https://open.kakao.com/o/svHm7W8b" target="_blank" rel="noopener">💬 카톡</a>
  <a class="mobile-cta-apply" href="/#apply">진단 신청</a>
</div>`;
}
function footer() {
  return `<footer>
  <div class="wrap">
    <p>© 2026 1등급만들기. All rights reserved. · <a href="/" style="color:#fff;">홈으로</a></p>
  </div>
</footer>`;
}
function faqMini() {
  return `  <section class="section-alt">
    <div class="wrap" style="max-width:640px;">
      <div class="section-head"><h2>자주 묻는 질문</h2></div>
      <div class="faq-item open">
        <div class="faq-q">방문 수업도 가능한가요?<span class="plus">+</span></div>
        <div class="faq-a"><p>별도의 방문 수업 없이 전국 어디서나 실시간 화상 수업으로만 진행됩니다. 지역에 상관없이 서울과 동일한 선생님, 동일한 커리큘럼으로 수업받을 수 있습니다.</p></div>
      </div>
      <div class="faq-item">
        <div class="faq-q">상담이나 학습 진단에 비용이 드나요?<span class="plus">+</span></div>
        <div class="faq-a"><p>아니요, 상담과 학습 진단은 무료이며 등록을 강요하지 않습니다.</p></div>
      </div>
    </div>
  </section>`;
}

function regionPageTemplate(region, grade) {
  const elem = isElem(grade);
  const title = `${region.name} ${grade.label}과외 | 1등급만들기`;
  const desc = elem
    ? `${region.name} 지역 ${grade.label} 학생을 위한 1:1 맞춤과외 안내. ${grade.title} 시기에 맞춰 지도합니다.`
    : `${region.name} 지역 ${grade.label} 학생을 위한 고교학점제 맞춤과외 안내. ${grade.title} 시기에 맞춰 지도합니다.`;
  const canonical = `${SITE}/areas/${encodeURIComponent(regionSlug(region, grade))}.html`;
  const keywords = elem
    ? `${region.name}${grade.label}과외, ${region.name} ${grade.label} 과외, ${grade.label}과외, ${region.name} 초등과외, ${region.name} 초등 화상과외`
    : `${region.name}${grade.label}과외, ${region.name} ${grade.label} 과외, ${grade.label}과외, ${region.name} 고교학점제, ${region.name} 중고등과외`;
  const otherGrades = GRADE_LIST.filter(g => g.label !== grade.label)
    .map(g => `<a href="/areas/${encodeURIComponent(regionSlug(region, g))}.html">${region.name} ${g.label}과외</a>`).join('\n        ');
  const districtLinks = region.districts.length
    ? region.districts.map(d => `<a href="/areas/${encodeURIComponent(districtSlug(region, d, grade))}.html">${region.name} ${baseName(d)} ${grade.label}과외</a>`).join('\n          ')
    : '';

  return `<!DOCTYPE html>
<html lang="ko">
<head>
${head(title, desc, canonical, keywords)}
</head>
<body>
${header()}
<div class="breadcrumb"><a href="/">홈</a><span class="sep">/</span><a href="/areas/">지역별 과외</a><span class="sep">/</span><span>${esc(region.name)} ${esc(grade.label)}</span></div>
<section class="subpage-hero" style="padding:44px 0;">
  <div class="wrap">
    <h1>${esc(region.name)} ${esc(grade.label)}과외</h1>
    <p>1등급만들기가 ${esc(region.name)} 지역 ${esc(grade.label)} 학생을 위한 ${elem ? '1:1 맞춤과외' : '고교학점제 맞춤과외'}를 안내합니다.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="cat-grid" style="grid-template-columns:1fr;">
      <div class="cat-card"><div class="cat-tag">${esc(grade.label)}</div><h3>${esc(grade.title)}</h3><p>${esc(grade.body)}</p></div>
    </div>
  </div>
</section>
${faqMini()}
${districtLinks ? `<section class="section-alt">
  <div class="wrap">
    <div class="section-head"><h2>${esc(region.name)} 시/군/구별 ${esc(grade.label)}과외</h2></div>
    <div class="cat-grid" style="grid-template-columns:repeat(3,1fr);">
          ${districtLinks}
    </div>
  </div>
</section>` : ''}
<section class="cta-section" id="apply">
  <div class="wrap" style="max-width:520px;">
    <h2>${esc(region.name)} ${esc(grade.label)}과외, 지금 문의하세요</h2>
    <p>상담과 학습 진단은 무료이며, 등록을 강요하지 않습니다.</p>
    <div class="hero-actions" style="justify-content:center; display:flex; gap:12px;">
      <a class="btn-primary" style="background:var(--navy);" href="/#apply">무료 학습 진단 신청</a>
      <a class="btn-ghost" style="border-color:var(--navy); color:var(--navy);" href="https://open.kakao.com/o/svHm7W8b" data-chat>🎧 채팅 상담</a>
    </div>
    <p style="margin-top:20px;">
      <a href="#" onclick="return false;" style="color:var(--slate-2);">${esc(region.name)}의 다른 학년: </a>
      ${otherGrades}
    </p>
    <p style="margin-top:12px;"><a href="/areas/" style="color:var(--crimson); font-weight:700;">전국 지역별 과외 전체 보기 →</a></p>
  </div>
</section>
${footer()}
<script src="/assets/site.js"></script>
</body>
</html>
`;
}

function districtPageTemplate(region, district, grade) {
  const elem = isElem(grade);
  const district_ = baseName(district);
  const title = `${region.name} ${district_} ${grade.label}과외 | 1등급만들기`;
  const desc = elem
    ? `${region.name} ${district_} 지역 ${grade.label} 학생을 위한 1:1 맞춤과외 안내. ${grade.title} 시기에 맞춰 지도합니다.`
    : `${region.name} ${district_} 지역 ${grade.label} 학생을 위한 고교학점제 맞춤과외 안내. ${grade.title} 시기에 맞춰 지도합니다.`;
  const canonical = `${SITE}/areas/${encodeURIComponent(districtSlug(region, district, grade))}.html`;
  const parentUrl = `/areas/${encodeURIComponent(regionSlug(region, grade))}.html`;
  const keywords = elem
    ? `${district_}${grade.label}과외, ${district_} ${grade.label} 과외, ${region.name}${district_}과외, ${grade.label}과외, ${district_} 초등과외`
    : `${district_}${grade.label}과외, ${district_} ${grade.label} 과외, ${region.name}${district_}과외, ${grade.label}과외, ${district_} 고교학점제`;
  const hasSub = /\(.*\)$/.test(district);
  const subNote = hasSub ? district.match(/\((.*)\)$/)[1] : '';

  return `<!DOCTYPE html>
<html lang="ko">
<head>
${head(title, desc, canonical, keywords)}
</head>
<body>
${header()}
<div class="breadcrumb"><a href="/">홈</a><span class="sep">/</span><a href="/areas/">지역별 과외</a><span class="sep">/</span><a href="${parentUrl}">${esc(region.name)} ${esc(grade.label)}</a><span class="sep">/</span><span>${esc(district_)}</span></div>
<section class="subpage-hero" style="padding:44px 0;">
  <div class="wrap">
    <h1>${esc(district_)} ${esc(grade.label)}과외</h1>
    <p>1등급만들기가 ${esc(district_)} 지역 ${esc(grade.label)} 학생을 위한 ${elem ? '1:1 맞춤과외' : '고교학점제 맞춤과외'}를 안내합니다.</p>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="cat-grid" style="grid-template-columns:1fr;">
      <div class="cat-card"><div class="cat-tag">${esc(grade.label)}</div><h3>${esc(grade.title)}</h3><p>${esc(grade.body)}</p></div>
    </div>
    <p style="margin-top:20px; font-size:13.5px; color:var(--slate);">${esc(district_)}${topicParticle(district_)} <a href="${parentUrl}" style="color:var(--crimson); font-weight:700;">${esc(region.name)}</a> 소속 지역으로, 전국 어디서나 동일한 기준으로 화상 수업이 진행됩니다.${hasSub ? ` ${esc(district_)} 관내 ${esc(subNote)} 등 모든 읍 지역도 동일하게 상담 가능합니다.` : ''}</p>
  </div>
</section>
${faqMini()}
<section class="cta-section" id="apply">
  <div class="wrap" style="max-width:520px;">
    <h2>${esc(district_)} ${esc(grade.label)}과외, 지금 문의하세요</h2>
    <p>상담과 학습 진단은 무료이며, 등록을 강요하지 않습니다.</p>
    <div class="hero-actions" style="justify-content:center; display:flex; gap:12px;">
      <a class="btn-primary" style="background:var(--navy);" href="/#apply">무료 학습 진단 신청</a>
      <a class="btn-ghost" style="border-color:var(--navy); color:var(--navy);" href="https://open.kakao.com/o/svHm7W8b" data-chat>🎧 채팅 상담</a>
    </div>
    <p style="margin-top:20px;"><a href="${parentUrl}" style="color:var(--crimson); font-weight:700;">${esc(region.name)} 전체 보기 →</a> · <a href="/areas/" style="color:var(--crimson); font-weight:700;">전국 지역별 과외 전체 보기 →</a></p>
  </div>
</section>
${footer()}
<script src="/assets/site.js"></script>
</body>
</html>
`;
}

function hubTemplate() {
  const groups = REGIONS.map(region => {
    const links = GRADE_LIST.map(g => `<a href="/areas/${encodeURIComponent(regionSlug(region, g))}.html">${region.name} ${g.label}과외</a>`).join('\n          ');
    return `      <div style="margin-bottom:28px;">
        <h3 style="margin-bottom:12px;">${esc(region.name)}</h3>
        <div class="cat-grid" style="grid-template-columns:repeat(3,1fr); gap:10px;">
          ${links}
        </div>
      </div>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="ko">
<head>
${head('전국 지역별 과외 전체 목록 | 1등급만들기', '전국 16개 광역지자체, 시/군/구, 초1~고3 학년별 1등급만들기 초중고 과외 안내 페이지 모음입니다.', `${SITE}/areas/`, '전국 초중고 과외, 지역별 고교학점제 과외, 지방 초등과외, 학년별 과외')}
</head>
<body>
${header()}
<div class="breadcrumb"><a href="/">홈</a><span class="sep">/</span><span>지역별 과외</span></div>
<section class="subpage-hero" style="padding:44px 0;">
  <div class="wrap">
    <h1>전국 지역별 과외 전체 목록</h1>
    <p>전국 16개 광역지자체, 시/군/구, 초1~고3 학년별로 안내 페이지를 정리했습니다. 특목고·학원이 가까이 없는 지방·읍면 지역도 서울과 동일한 커리큘럼으로 화상 수업을 받을 수 있습니다.</p>
  </div>
</section>
<section>
  <div class="wrap">
${groups}
  </div>
</section>
${footer()}
<script src="/assets/site.js"></script>
</body>
</html>
`;
}

fs.mkdirSync(AREAS_DIR, { recursive: true });

let regionCount = 0;
let districtCount = 0;
const sitemapEntries = [];

for (const region of REGIONS) {
  for (const grade of GRADE_LIST) {
    const filename = `${regionSlug(region, grade)}.html`;
    fs.writeFileSync(path.join(AREAS_DIR, filename), regionPageTemplate(region, grade), 'utf8');
    sitemapEntries.push({ loc: `${SITE}/areas/${encodeURIComponent(filename)}`, priority: '0.6' });
    regionCount++;
    for (const district of region.districts) {
      const dFilename = `${districtSlug(region, district, grade)}.html`;
      fs.writeFileSync(path.join(AREAS_DIR, dFilename), districtPageTemplate(region, district, grade), 'utf8');
      sitemapEntries.push({ loc: `${SITE}/areas/${encodeURIComponent(dFilename)}`, priority: '0.5' });
      districtCount++;
    }
  }
}
fs.writeFileSync(path.join(AREAS_DIR, 'index.html'), hubTemplate(), 'utf8');
sitemapEntries.unshift({ loc: `${SITE}/areas/`, priority: '0.7' });

const today = new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(e => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap-areas.xml'), sitemapXml, 'utf8');

console.log(`Generated ${regionCount} region-grade pages + ${districtCount} district-grade pages + 1 hub page.`);
console.log(`Wrote sitemap-areas.xml with ${sitemapEntries.length} URLs.`);
