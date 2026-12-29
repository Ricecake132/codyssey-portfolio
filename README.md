<img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/profile-header.svg" width="100%" alt="김한강 · Hankang Kim | 경남대학교 경찰학과">

<p align="center">
  <strong>경찰학과 데이터사이언스를 연결해 공공안전 문제를 연구합니다.</strong>
</p>
<p align="center">
  <a href="https://ricecake132.github.io/Portfolio/"><strong>연구 포트폴리오</strong></a>　·　
  <a href="https://ricecake132.github.io/Portfolio/HankangKim_Academic_CV_KR_v22.pdf">국문 CV (PDF)</a>　·　
  <a href="https://www.linkedin.com/in/hankang-kim-888b81267/">LinkedIn</a>　·　
  <a href="mailto:hangang2221@gmail.com">Email</a>
</p>

| GPA | 전공 석차 | TOEIC | 수상·표창 |
| :---: | :---: | :---: | :---: |
| **4.43 / 4.50** | **1 / 72** | **915** | **13건** |

[코디세이 웹 미션 구현 및 설계 근거 바로가기](#codyssey-web-mission--나를-소개하는-웹페이지)

## 코디세이 과제 평가 근거 · 15개 항목

[배포 페이지](https://ricecake132.github.io/codyssey-portfolio/) · [HTML](index.html) · [CSS](css/style.css) · **[JavaScript (js/app.js)](js/app.js)**

| 항목 | 실제 구현 위치 및 설계 이유 |
| :--- | :--- |
| 1. 반응형 | `index.html` viewport, `css/style.css`의 768px·1024px 미디어쿼리 |
| 2. 다크 모드 | `js/app.js` — `classList.toggle('dark', isDark)`로 루트 다크 클래스 전환, `data-theme` 동기화, `localStorage.getItem()` / `setItem()`으로 설정 저장·복원 |
| 3. UX 인터랙션 | `js/app.js` — `renderMenu()`, `classList.toggle('active')`, `scrollIntoView()`, `handleScroll()`, `scrollTo()`, IntersectionObserver |
| 4. API | `js/app.js` — `loadProjects()`, `renderProjects()`: loading / success / error / empty, 재시도 버튼 |
| 5. 폼 | `js/app.js` — `validators`, input 이벤트 즉시 검증, submit 전체 검사, `renderFormField()`, `aria-invalid` |
| 6. 파일 분리 | `index.html`, `css/style.css`, `js/app.js`. HTML의 `<script defer src="js/app.js"></script>`로 로드 |
| 7. 시맨틱 HTML | `header`, `nav`, `main`, `section`, `article`, `footer`, 접근성 속성 |
| 8. CSS 변수 | `:root`의 색상, 폰트, 간격 변수와 다크 모드 재정의 |
| 9. addEventListener | HTML과 동작을 분리하고 고정 요소에는 한 번만 등록, 동적 필터는 이벤트 위임으로 중복 방지 |
| 10. DOM | 사용자 이벤트 → 상태 변경 → 필요한 DOM만 갱신 |
| 11. 비동기 | fetch → await → 응답 검증 → JSON 변환 → 렌더링, try/catch 오류 처리 |
| 12. 배열 | filter로 저장소 선택, map으로 카드 HTML 생성, forEach로 이벤트 연결 |
| 13. Flexbox / Grid | Flexbox는 메뉴·버튼의 1차원 정렬, Grid는 카드들의 2차원 행·열 배치에 적합 |
| 14. STATE | `const state`로 중앙관리하여 UI 일관성을 유지하고 변경된 부분만 렌더링 |
| 15. 모바일 퍼스트 | **적응 우선·성능 최적화·진입점 단순화**를 위해 작은 화면의 기본 레이아웃을 먼저 설계하고 min-width로 확장 |

### 모바일 퍼스트를 선택한 이유 (#15)

- **적응 우선:** 좁은 화면에서도 핵심 내용과 탐색을 먼저 사용할 수 있도록 1열 콘텐츠와 햄버거 메뉴를 기본으로 설계했습니다.
- **성능 최적화:** 작은 화면에 핵심 콘텐츠를 우선 배치하고 프로젝트·기관 이미지는 `loading="lazy"`로 초기 이미지 로딩 부담을 줄입니다. 모바일 퍼스트 자체가 CSS 다운로드 크기를 줄이는 것은 아닙니다.
- **진입점 단순화:** 하나의 모바일 기본 CSS에서 시작하여 `@media(min-width:768px)`와 `@media(min-width:1024px)`로 필요한 화면 배치만 추가합니다. 복잡한 데스크톱 스타일을 모바일용으로 덮어쓸 필요가 줄어듭니다.

### 실제 동작 증거 (#2–#5)

[다크 모드·API 성공](screenshots/api-success-current.jpg) · [모바일 화면](screenshots/mobile.jpg) · [햄버거 메뉴](screenshots/menu.jpg) · [로딩](screenshots/loading.jpg) · [403 오류](screenshots/error.jpg) · [빈 응답](screenshots/empty.jpg) · [폼 오류](screenshots/form-errors-current.jpg) · [폼 성공](screenshots/form-success-current.jpg)

### JavaScript 실제 구현 발췌 (#2–#5)

아래는 설명을 위한 가상 코드가 아니라 [js/app.js](js/app.js)에 있는 실행 코드의 발췌입니다. 전체 소스는 링크에서 확인할 수 있습니다.

#### #2 다크 모드 · 클래스 토글 및 테마 저장·복원

`state.theme`가 테마의 유일한 기준입니다. 버튼을 클릭하면 상태를 바꾸고 `localStorage`에 저장한 뒤 `renderTheme()`를 호출합니다. `root.classList.toggle('dark', isDark)`가 `<html>` 요소의 `dark` 클래스를 추가 또는 제거하고, 과제에서 지정한 `data-theme` 속성도 동일한 상태로 동기화합니다. CSS의 `:root.dark, [data-theme="dark"]`가 같은 변수 집합을 적용하므로 두 가지 표현이 서로 다른 테마를 만들지 않습니다. 새로고침할 때 `readTheme()`로 저장한 상태를 복원합니다.

```js
const readTheme = () => {
  try { return localStorage.getItem('codyssey-theme') === 'dark' ? 'dark' : 'light'; }
  catch { return 'light'; }
};
const renderTheme = () => {
  const isDark = state.theme === 'dark';
  const root = document.documentElement;
  root.classList.toggle('dark', isDark);
  root.dataset.theme = isDark ? 'dark' : 'light';
  themeIcon.textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드 켜기' : '다크 모드 켜기');
};
themeToggle.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('codyssey-theme', state.theme); } catch { /* Keep theme working if storage is blocked. */ }
  renderTheme();
});
renderTheme();
```

#### #3 햄버거와 스크롤

```js
const renderMenu = () => {
  navLinks.classList.toggle('active', state.menuOpen);
  menuToggle.setAttribute('aria-expanded', String(state.menuOpen));
  menuToggle.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
};
menuToggle.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});
const handleScroll = () => {
  if (window.scrollY >= 60) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
  if (window.scrollY >= 300) scrollTopButton.classList.add('visible');
  else scrollTopButton.classList.remove('visible');
};
window.addEventListener('scroll', handleScroll, { passive: true });
scrollTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
handleScroll();
```

#### #4 API 호출과 상태 변경

```js
const loadProjects = async () => {
  state.projectStatus = 'loading';
  renderProjects();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(API_URL, { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal });
    if (!response.ok) throw new Error(`GitHub API ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Unexpected GitHub response');
    // 공개 저장소 최대 100개 표시. 포크는 제외해 본인의 프로젝트 위주로 보여줌.
    state.projects = data.filter(({ fork, archived }) => !fork && !archived);
    state.projectStatus = state.projects.length ? 'success' : 'empty';
    state.projectFilter = 'All';
    renderFilters();
  } catch (error) {
    console.error('GitHub repositories could not be loaded:', error);
    state.projectStatus = 'error';
  } finally {
    clearTimeout(timeout);
  }
  renderProjects();
};
```

#### #5 폼 유효성 검사와 즉시 피드백

```js
const validators = {
  name: (value) => value.trim() ? '' : '이름을 입력해 주세요.',
  email: (value) => !value.trim() ? '이메일을 입력해 주세요.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : '올바른 이메일 형식으로 입력해 주세요.',
  message: (value) => value.trim() ? '' : '메시지를 입력해 주세요.'
};
const renderFormField = (name) => {
  const input = form.elements.namedItem(name);
  const error = document.querySelector(`#${name}-error`);
  error.textContent = state.formErrors[name];
  input.setAttribute('aria-invalid', String(Boolean(state.formErrors[name])));
};
['name', 'email', 'message'].forEach((name) => {
  const input = form.elements.namedItem(name);
  input.addEventListener('input', () => {
    state.formErrors[name] = validators[name](input.value);
    renderFormField(name);
    document.querySelector('#form-feedback').textContent = '';
    document.querySelector('#form-feedback').classList.remove('success');
  });
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = ['name', 'email', 'message'];
  fields.forEach((name) => {
    state.formErrors[name] = validators[name](form.elements.namedItem(name).value);
    renderFormField(name);
  });
  const feedback = document.querySelector('#form-feedback');
  const invalid = fields.find((name) => state.formErrors[name]);
  feedback.classList.toggle('success', !invalid);
  if (invalid) {
    feedback.textContent = '입력 내용을 다시 확인해 주세요.';
    form.elements.namedItem(invalid).focus();
    return;
  }
  feedback.textContent = '입력값 검증에 성공했습니다! 이 실습용 폼은 실제 메시지를 전송하지 않습니다. 이메일 링크로 연락해 주세요.';
});
```

## About Me · 김한강

경남대학교 경찰학과에서 범죄예방과 공공안전을 공부하고 있습니다. 경찰서 인턴과 현장 조사에서 발견한 문제를 데이터 분석, 공간정보(GIS), 인공지능 및 웹 기술을 활용해 해결하는 데 관심이 있습니다.

특히 지역 뉴스와 온라인 정보가 112 신고 수요를 예측하는 데 도움이 될 수 있는지 탐구하고 있습니다. 경찰학의 현장 지식과 프로그래밍을 결합하여 사회 문제를 분석하고, 실제 사용자가 활용할 수 있는 서비스를 만드는 것이 목표입니다.

- **학력:** 경남대학교 경찰학과 (2021~현재, 2027년 2월 졸업 예정)
- **연구 관심:** 범죄예방 환경설계(CPTED) · 공간 분석(GIS) · 자연어 처리(NLP) · 공공안전 AI
- **현재 학습:** 코디세이 AI 올인원 과정 · Python · Git/GitHub · 웹 개발 · 데이터 분석 및 머신러닝
- **주요 자격:** ADsP · AWS Certified AI Practitioner · Google Analytics · 3D프린터운용기능사

---

## Selected Projects · 대표 연구와 개발

### 최근 데이터 분석 프로젝트

#### 성동구 도시 센서 이상 탐지

센서 76대의 일주일 기록에서 고정값, 결측, 기록률, 기온 편차를 분석하고 장비 이상과 환경·수집망 문제를 구분했습니다.

**경보 개선안 사후 적용: 1,636건 → 27건 (98.35% 감소). 실제 고장 탐지 정확도는 미검증.**

![센서 습도 변화 및 경보 추이 그래프](https://raw.githubusercontent.com/Ricecake132/seongdong-sensor-monitoring/main/assets/Seongdong_Sensor_Humidity_2026-11-30_to_12-06.png)

`Python` · `Pandas` · `Matplotlib` · [분석 결과 및 코드](https://github.com/Ricecake132/seongdong-sensor-monitoring)

#### 전국·경남 범죄 발생률 분석

2023년 경찰청 공개 통계와 주민등록인구를 결합해 지역별 발생률과 범죄 유형별 구성비를 비교하고 대화형 지도를 제작했습니다.

**전국 17개 시·도 및 경남 18개 시·군 비교 · 범죄 유형 38개**

![경남 시군별 범죄 발생률과 발생 건수 비교](https://raw.githubusercontent.com/Ricecake132/korea-crime-heatmap/main/figures/gyeongnam_rate.png)

`Python` · `공공데이터` · `GIS` · [분석 결과 및 코드](https://github.com/Ricecake132/korea-crime-heatmap)

#### 교통안전 데이터 분석

교육용 음주운전 적발 기록과 공개 교통안전 통계를 정리해 요일별 시간대 분포, 교통사고 지표 및 경찰관서 구성비를 비교했습니다.

**개별 기록과 관서 주소 제외 · 공개용 집계 그래프만 제공**

![요일 집단별 시간대와 연령대별 적발 비중 집계 그래프](https://raw.githubusercontent.com/Ricecake132/korea-crime-heatmap/main/traffic-safety/figures/dui-2024.png)

`Python` · `Pandas` · `데이터 시각화` · [분석 결과 및 코드](https://github.com/Ricecake132/korea-crime-heatmap/tree/main/traffic-safety)


---

## 연구와 프로젝트

### 01. [창원시 뉴스 분석과 112 신고 예측 연구](https://ricecake132.github.io/Portfolio/#risk-signals)

<table>
<tr><td width="960">
<p><strong>뉴스 분석</strong><br>Python으로 지역별 기사 수를 집계해 최근 7일간의 보도량을 이전 4주의 주간 평균과 비교했습니다.<br>지역을 선택하면 주요 키워드와 관련 기사가 표시됩니다. 지도의 색은 기사를 검토할 순서를 나타냅니다.</p>
<p><strong>CRIMELESS 팀장 · 경남 유니(UNI)-콘(CORN) 아이디어 발굴 경진대회 우수상</strong><br>경찰서 범죄예방 담당자와의 인터뷰를 바탕으로, 보도량이 늘어난 지역을 지도에서 찾고 관련 기사 원문을 확인하는 서비스를 기획했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/changwon-news.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/changwon-news.webp" width="66%" alt="AI 기반 공공안전 약신호 조기탐지 플랫폼 v0.20.3"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>연관어 분석</strong><br>같은 기사에 등장한 지역과 기관, 인물을 선으로 연결했습니다.<br>아래 그래프에서 창원시와 함께 언급된 양덕동, 마산회원구, 마산소방서 등을 확인할 수 있습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-feed5bf32d8039.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-feed5bf32d8039.webp" width="38%" alt="창원시 주변에 마산회원구, 양덕동, 마산소방서 등이 표시된 연관어 그래프"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-4e3c8cf1e9785b.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-4e3c8cf1e9785b.webp" width="38%" alt="창원시, 경상남도, 창원시청, 창원대학교 등을 연결한 연관어 그래프"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>예측력 검증 계획</strong><br>과거 신고 기록만으로 112 신고 건수를 예측하는 모형을 만들 계획입니다.<br>같은 기간의 뉴스와 지역 커뮤니티 게시글을 추가해 예측 오차가 줄어드는지 확인합니다.</p>
</td></tr>
</table>

### 02. [대한민국 사회안전 통합 대시보드](https://ricecake132.github.io/Portfolio/#dashboard)

<table>
<tr><td width="960">
<p><strong>개발 중</strong><br>지역별로 어떤 범죄가 얼마나 발생하는지 비교하는 대시보드를 개발하고 있습니다.<br>범죄백서, 경찰청 범죄통계, 해양경찰백서, 해양범죄통계와 빅카인즈 뉴스를 활용합니다.</p>
</td></tr>
</table>

### 03. [캠퍼스 보행환경과 범죄 불안감](https://ricecake132.github.io/Portfolio/#campus)

<table>
<tr><td width="960">
<p><strong>범죄예방론 · 현장 조사</strong><br>교내 보행로 세 곳의 통행량과 주변 환경을 조사했습니다.<br>시야가 얼마나 트여 있는지, 숨을 곳이 있는지, 위급할 때 다른 길로 빠져나갈 수 있는지 살폈습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-5264bff1dc127b.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-5264bff1dc127b.webp" width="21%" alt="캠퍼스 조사 개요"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0d3a4ef5ec09af.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0d3a4ef5ec09af.webp" width="20%" alt="A · 4공학관 뒷길"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0c3cf525307145.jpg"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0c3cf525307145.jpg" width="24%" alt="B · 메카쉐콰이어길의 경사진 계단"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-53356d6e20c809.jpg"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-53356d6e20c809.jpg" width="24%" alt="C · 예술관 샛길"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>학생 20명 설문</strong><br>메카쉐콰이어길에서 범죄가 두렵다고 답한 학생이 20명 중 12명으로 가장 많았습니다.<br><strong>4공학관 뒷길 8명 · 메카쉐콰이어길 12명 · 예술관 샛길 2명</strong></p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/campus-survey.svg"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/campus-survey.svg" width="41%" alt="범죄가 두렵다고 답한 비율은 메카쉐콰이어길 60%, 4공학관 뒷길 40%, 예술관 샛길 10%"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-54e6426284305b.jpg"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-54e6426284305b.jpg" width="35%" alt="세 보행로의 5점 척도 응답 분포. 두려움을 느낀 비율은 순서대로 40%, 60%, 10%."></a></p>
</td></tr>
<tr><td width="960">
<p><strong>환경 평가와 개선안</strong><br>메카쉐콰이어길에서는 20명 중 19명이 시야가 나쁘다고 답했습니다.<br>이 구간의 가로등을 교체하고 비상벨 기둥을 눈에 잘 띄는 색으로 칠하는 방안을 제안했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-9ab0f3c5bed089.jpg"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-9ab0f3c5bed089.jpg" width="33%" alt="참여 학생 20명"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-6c0904dcab229c.jpg"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-6c0904dcab229c.jpg" width="43%" alt="같은 순서로 전망이 나쁘다고 답한 학생은 각각 17명, 19명, 3명. 모면이 나쁘다는 응답은 16명, 19명, 2명."></a></p>
</td></tr>
<tr><td width="960">
<p><strong>보행로 3D 스캔</strong><br>건물 옆 통로와 계단을 여러 각도에서 촬영해 입체로 재구성했습니다.<br>파란색 표시는 카메라의 위치와 촬영 방향을 나타냅니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-9c1942b7842f8d.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-9c1942b7842f8d.webp" width="15%" alt="드론 점검"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-5aa6b4782108c1.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-5aa6b4782108c1.webp" width="17%" alt="건물 모퉁이를 따라 파란 카메라 표식이 이어지는 3D 화면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-e49c90e79f3fb9.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-e49c90e79f3fb9.webp" width="21%" alt="건물과 담장 사이에서 꺾이는 길을 점으로 재구성한 장면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-237c721b56c5eb.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-237c721b56c5eb.webp" width="17%" alt="계단을 따라 파란 카메라 표식이 표시된 3D 화면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-724079d3e82c3c.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-724079d3e82c3c.webp" width="16%" alt="촬영 위치 표시를 끄고 위에서 본 계단과 주변의 나무"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>캠퍼스 지도와 지형모형</strong><br>목재 지도에 도로와 건물을 새기고, 등고선을 따라 자른 판을 겹쳐 지형의 높이 차를 표현했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-15e4782aaa56ac.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-15e4782aaa56ac.webp" width="30%" alt="건물 이름과 캠퍼스 경계선이 표시된 목재 지도"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-d66782deb384e1.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-d66782deb384e1.webp" width="32%" alt="캠퍼스의 높이 차를 나타내는 목재 지형모형"></a></p>
</td></tr>
</table>

### 04. [양덕동 안심지도와 3D 지형모형](https://ricecake132.github.io/Portfolio/#safe-map)

<table>
<tr><td width="960">
<p><strong>공간 분석 · 2025년</strong><br>AutoCAD로 수치지도를 편집하고 QGIS에서 도로와 건물을 구분해 양덕동 안심지도를 만들었습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/autocad-terrain.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/autocad-terrain.webp" width="40%" alt="등고선과 해안선, 시가지의 도로와 건물을 입체로 표현한 AutoCAD 도면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0e40fda14be7e4.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0e40fda14be7e4.webp" width="36%" alt="도로와 건물을 색으로 구분한 QGIS 지도"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>순찰 경로와 방범 시설</strong><br>112 신고 공공데이터와 생활안전지도를 참고해 순찰 경로와 범죄예방 시설의 배치를 검토했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-630b934b2d808f.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-630b934b2d808f.webp" width="42%" alt="QGIS 수치지도 편집"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-a230ddceede614.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-a230ddceede614.webp" width="18%" alt="마산회원구 경찰서 접근성"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>도시 모형 설계 · 2022년</strong><br>Rhino에서 건물의 윤곽을 다듬고 높이를 반영해 도시 모형을 설계했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-c94fd3eee320e3.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-c94fd3eee320e3.webp" width="20%" alt="Rhino 도시 공간 도면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-d118243de89841.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-d118243de89841.webp" width="24%" alt="Rhino 도면 기하 요소 편집"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-33649ff10c59d8.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-33649ff10c59d8.webp" width="26%" alt="Rhino 도시 건물 입체 모델"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-42e5d8d7d488f3.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-42e5d8d7d488f3.webp" width="19%" alt="도시 공간 3D 와이어프레임"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>3D 프린팅과 레이저 가공</strong><br>도시 모형을 3D 프린터로 출력하고, 도로와 건물의 윤곽을 레이저로 나무판에 새겼습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-f66a3efe50da54.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-f66a3efe50da54.webp" width="31%" alt="양덕동 건물과 도로를 3D 프린터용으로 변환한 화면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-838a870eda1127.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-838a870eda1127.webp" width="14%" alt="도시 모형을 흰색 필라멘트로 출력하는 모습"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-97f439fcc05b68.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-97f439fcc05b68.webp" width="14%" alt="저층 주거지와 고층 건물의 높이 차이를 나타낸 도시 모형"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-bfd3868cbbbff2.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-bfd3868cbbbff2.webp" width="14%" alt="도로와 건물 도면을 불러온 레이저 커팅기 조작 화면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-91a24a3d8049a3.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-91a24a3d8049a3.webp" width="13%" alt="레이저로 새긴 목재 지도"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>지형모형 설계 · 2022년</strong><br>등고선으로 지표면을 만들고 경사가 어떻게 달라지는지 확인했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-f3eed7a72abda1.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-f3eed7a72abda1.webp" width="15%" alt="높이별 등고선"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-contour-colors.png"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-contour-colors.png" width="15%" alt="등고선의 색상 구분"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-241f9812c03318.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-241f9812c03318.webp" width="21%" alt="등고선 데이터 구축"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-68be8612d3a2c8.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-68be8612d3a2c8.webp" width="16%" alt="등고선 구역 분리"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-6c30a7645a2f79.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-6c30a7645a2f79.webp" width="19%" alt="지형 표면 모델링"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>단면 설계와 조립</strong><br>지표면의 가로·세로 단면을 따라 부재를 설계하고 격자 모양으로 맞물리도록 조립도를 그렸습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-f6ca4c061a15fc.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-f6ca4c061a15fc.webp" width="18%" alt="지형 모델 정리"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-terrain-sections.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-terrain-sections.webp" width="19%" alt="격자 단면선 설계"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-c4c199afbb0c90.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-c4c199afbb0c90.webp" width="19%" alt="격자형 지지 구조"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-cut-plan.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-cut-plan.webp" width="13%" alt="부재별 가공 도면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-ec623ddd934ebd.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-ec623ddd934ebd.webp" width="17%" alt="지형모형 조립 설계"></a></p>
</td></tr>
</table>

### 05. [한국경찰학회 세미나 3D 지형지도](https://ricecake132.github.io/Portfolio/#seminar-map)

<table>
<tr><td width="960">
<p><strong>제작 지원 · 2022년</strong><br>보신각 타종 행사의 안전요원 배치안을 설명하기 위한 3D 지형지도 제작에 참여했습니다.</p>
</td></tr>
</table>

### 06. [Safe Reporter · 다국어 도난신고서 작성 웹 앱](https://ricecake132.github.io/Portfolio/#theft-report)

<table>
<tr><td width="960">
<p><strong>생성형 AI 고급 인재양성 최종 발표회 우수상</strong><br>경남대학교 RISE사업단 · 2025년</p>
<p><strong>기획과 화면 설계</strong><br>남해경찰서 인턴으로 근무하며 외국인이 도난신고서 작성에 어려움을 겪는 모습을 봤습니다.<br>해외 신고서 양식을 비교한 뒤 Figma로 피해 물품과 사건 경위를 입력하는 화면을 설계했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/safe-reporter.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/safe-reporter.webp" width="31%" alt="Safe Reporter의 시작, 로그인, 메인 메뉴 디자인 시안"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-theft-items.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-theft-items.webp" width="31%" alt="웹 시제품의 통화 선택과 피해 물품 입력 양식"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0de747008ca515.jpg"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0de747008ca515.jpg" width="31%" alt="웹 시제품의 사건 경위 입력 폼과 문장 미리보기"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>웹 앱 개발</strong><br>여행자가 입력한 내용을 현지 언어로 정리해 신고서 초안을 만드는 웹 앱을 개발했습니다.<br>Python과 Flask로 피해액 환산 기능을 구현하고, ReportLab으로 PDF를 생성했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-bd5d93e955850e.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-bd5d93e955850e.webp" width="41%" alt="신고서 저장 옵션과 통화 선택 HTML, Python의 Flask·ReportLab 등 사용 코드"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-pdf-options.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-pdf-options.webp" width="35%" alt="PDF 저장 방식 선택"></a></p>
</td></tr>
</table>

## 경찰학과 정책 연구

### 07. [자치경찰제와 지역 맞춤형 치안](https://ricecake132.github.io/Portfolio/#autonomous-policing)

<table>
<tr><td width="960">
<p><strong>경찰과 지역사회</strong><br>국가경찰과 자치경찰의 업무를 비교했습니다.<br>지휘·감독과 재정 등 운영 쟁점 5가지를 분석하고 개선안 7가지를 제시했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-9b9b4a44948164.png"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-9b9b4a44948164.png" width="39%" alt="국가경찰, 자치경찰, 수사사무의 지휘·감독과 주요 업무 비교"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-b202fb665d4b22.png"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-b202fb665d4b22.png" width="37%" alt="자치경찰제의 지휘·감독, 위원회 전문성, 사무 범위, 주민 참여, 재정과 인사에 관한 쟁점과 개선안"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>지역 자료 활용</strong><br>주민 의견과 지역별 신고 자료를 범죄예방 활동에 활용하는 방안을 제안했습니다.<br>보고서에는 직접 제작한 양덕동 안심지도를 사례로 실었습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-7e219242f6d3ca.jpg"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-7e219242f6d3ca.jpg" width="38%" alt="도로 및 건물 객체를 색으로 구분한 QGIS 지도"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-efe8429ef31be6.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-efe8429ef31be6.webp" width="38%" alt="AutoCAD에서 불러온 수치지도와 편집 화면"></a></p>
</td></tr>
</table>

### 08. [가상 세계의 범죄 예방 정책](https://ricecake132.github.io/Portfolio/#digital-crime-policy)

<table>
<tr><td width="960">
<p><strong>경찰학개론</strong><br>시스템 공격, 컴퓨터를 이용한 범죄, 콘텐츠 관련 범죄로 나눠 유형별 예방 교육을 제안했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0b6f7a61c3ea06.png"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0b6f7a61c3ea06.png" width="38%" alt="컴퓨터 무결성, 컴퓨터 이용, 컴퓨터 콘텐츠에 따라 예방 프로그램을 구분한 표"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-9eac6409c91a9e.png"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-9eac6409c91a9e.png" width="38%" alt="미신고, 기관 간 기능 중복, 범죄 수법 고도화, 국경을 넘는 범죄에 대응하는 정책 제안"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>신고 절차와 국제 공조</strong><br>피해자가 신고를 망설이는 이유와 기관 간 업무가 겹치는 문제를 살폈습니다.<br>단계별 신고 안내와 기관별 역할 조정, 국가 간 수사 정보 공유를 제안했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-813a4e114756a0.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-813a4e114756a0.webp" width="25%" alt="예방 프로그램"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-21139aef37f8a1.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-21139aef37f8a1.webp" width="25%" alt="국제협력과 신고의 한계"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-6d4f3698135845.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-6d4f3698135845.webp" width="24%" alt="경찰학개론 보고서 3쪽 원문. 신고를 독려하고 유관 기관의 협력을 강화하는 방안."></a></p>
</td></tr>
</table>

### 09. [한국·일본·미국의 해양사고 대응체계 비교](https://ricecake132.github.io/Portfolio/#maritime)

<table>
<tr><td width="960">
<p><strong>해양경찰학개론</strong><br>한국 해양경찰청, 일본 해상보안청, 미국 해안경비대의 구조체계를 비교했습니다.<br>구조 인력과 장비, 대응 속도, 통합지휘, 사후 조사, 민간 협력을 중심으로 사고 사례를 검토했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-bb43ebe89383ad.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-bb43ebe89383ad.webp" width="64%" alt="세 나라의 구조 자원, 대응 속도, 통합지휘, 후속 조사와 민간 협력을 정리한 비교표"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>개선안</strong><br>현장 지휘 일원화, 전문 구조인력 확충, 관계 기관 합동 모의훈련 확대를 제안했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-5258fd84155dfe.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-5258fd84155dfe.webp" width="38%" alt="지휘체계, 구조 전문성, 사후 분석, 매뉴얼 실행력과 통합 대응을 검토한 표"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-4ecfddb2e9ea49.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-4ecfddb2e9ea49.webp" width="38%" alt="통합지휘와 전문직군 확대, 스마트 구조 장비·훈련, 예방 및 투명성에 관한 제안"></a></p>
</td></tr>
</table>

### 10. [사형제 찬반 논거와 국가별 집행 방식](https://ricecake132.github.io/Portfolio/#death-penalty)

<table>
<tr><td width="960">
<p><strong>형사정책</strong><br>사형의 범죄 억제 효과를 둘러싼 주장과 오판·차별의 위험을 비교했습니다.<br>주요 단체의 입장과 사형 선고 분포, 국가별 집행 방식을 영문 마인드맵으로 정리했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-c8f4d6187ec11c.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-c8f4d6187ec11c.webp" width="66%" alt="사형제 찬반 단체와 쟁점, 사형 선고 분포, 국가별 집행 방식을 정리한 영문 마인드맵"></a></p>
</td></tr>
</table>

## 시제품과 디지털 제작

### 11. [Crimeless · 스마트 호신키링](https://ricecake132.github.io/Portfolio/#iot)

<table>
<tr><td width="960">
<p><strong>시제품 제작 · 2021년~2022년</strong><br>위급할 때 빛과 소리로 도움을 요청할 수 있는 호신키링을 기획하고 시제품을 제작해 보급했습니다.<br>이 프로젝트로 경남대학교 총장상을 받았고 학생 창업유망팀 300 실버리그에 진출했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-9274167db37299.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-9274167db37299.webp" width="16%" alt="경찰 모자를 쓴 인형에 호신키링을 부착한 모습"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-f19fd83e71e49b.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-f19fd83e71e49b.webp" width="16%" alt="호신키링 조립 사진"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-a88c8e44ec01d4.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-a88c8e44ec01d4.webp" width="15%" alt="남녀 경찰 캐릭터 엠폴과 원통형 케이스 내부 구조 스케치"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-28c7761ec7538b.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-28c7761ec7538b.webp" width="16%" alt="원통형 몸체와 덮개를 여러 방향에서 본 Rhino 설계 화면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-crimeless-2022.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-crimeless-2022.webp" width="23%" alt="2022 학생 창업유망팀 300+ Crimeless 팀 카드"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>회로 설계와 조립</strong><br>버튼으로 LED와 스피커를 제어하는 회로를 구상했습니다.<br>충전 모듈과 배터리를 LED 기판에 연결하고, 투명 케이스에 스피커와 기판을 고정했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-keyring-electronics.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-keyring-electronics.webp" width="26%" alt="ESP32 회로 구상도"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-072e455a26c9c4.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-072e455a26c9c4.webp" width="15%" alt="작업대에 놓인 스피커, LED, 배터리와 회로 기판"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-c8c8183c85a3e8.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-c8c8183c85a3e8.webp" width="11%" alt="회로도를 표시한 태블릿 옆에 납땜 도구와 전원 공급기가 놓인 작업대"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-e731f17501fa59.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-e731f17501fa59.webp" width="37%" alt="코일과 충전 회로, 배터리, LED 기판의 연결 상태"></a></p>
</td></tr>
</table>

### 12. [입체 문양과 전시용 받침대 설계](https://ricecake132.github.io/Portfolio/#cad-works)

<table>
<tr><td width="960">
<p><strong>3D 모델링</strong><br>방패 모양 바탕에 곰과 호랑이를 입체로 표현했습니다.<br>전시용 받침대에는 모형 12개를 한 줄에 여섯 개씩 놓을 수 있도록 홈을 만들었습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-cf52b8248ef545.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-cf52b8248ef545.webp" width="29%" alt="경찰 문양과 곰, 호랑이의 형상을 선으로 표현한 CAD 도면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-df86fec233d385.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-df86fec233d385.webp" width="16%" alt="곰과 호랑이"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-1b58828bdb482f.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-1b58828bdb482f.webp" width="20%" alt="인물 모형 전시대"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-968f62c21a6a94.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-968f62c21a6a94.webp" width="24%" alt="받침대 설계"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>부품 설계</strong><br>Inventor에서 스케치에 치수를 지정하고 돌출 기능으로 부품에 두께를 주었습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-61b4a44437e5e6.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-61b4a44437e5e6.webp" width="52%" alt="Autodesk Inventor의 부품 치수와 돌출 설정 화면"></a></p>
</td></tr>
<tr><td width="960">
<p><strong>개폐 구조</strong><br>여섯 조각이 경첩을 중심으로 펼쳐지도록 설계했습니다.<br>측면도와 평면도로 회전축과 각 조각의 위치를 확인했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-b1fb53c03d99e2.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-b1fb53c03d99e2.webp" width="19%" alt="여섯 조각의 결합부와 움직임을 표시한 스케치"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-hinge.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-hinge.webp" width="23%" alt="여섯 조각의 개폐 구조"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-hinge-side.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-hinge-side.webp" width="25%" alt="측면"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-hinge-top.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-hinge-top.webp" width="22%" alt="평면"></a></p>
</td></tr>
</table>

### 13. [굴LOCK · 굴 껍데기를 활용한 아스팔트 코팅제](https://ricecake132.github.io/Portfolio/#oyster)

<table>
<tr><td width="960">
<p><strong>대만 공동 프로젝트 · 2026년</strong><br>대만 정치대 학생들과 경남에서 버려지는 굴 껍데기로 아스팔트 코팅제를 만드는 방안을 제안했습니다.<br>타이베이에서 시장조사를 진행했고, G-STAR 글로컬 대장정에서 최우수상을 받았습니다.</p>
</td></tr>
</table>

## 2026년 하반기 출품작

### 14. [챙기고 · 항공 수하물 규정 확인 웹앱](https://github.com/He6venly/CWNU_SWDNA9)

<table>
<tr><td width="960">
<p><strong>CWNU SW-DNA² 챌린지 기술상 · 프런트엔드 개발</strong><br>여행 짐 사진을 올리면 항공사별 기내 반입과 위탁 수하물 규정을 확인할 수 있는 웹앱입니다.<br>사진을 올리고 인식된 물품 정보를 수정하는 화면을 구현했습니다. 규정 판정 API를 연결해 물품별 결과를 카드로 보여 줍니다.</p>
<p align="center"><a href="https://cheerful-sundae-3a0b77.netlify.app/"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/chaengigo.png" width="62%" alt="챙기고 첫 화면에서 사진으로 짐을 등록하고 항공사별 규정을 확인하는 과정"></a></p>
<p align="center"><a href="https://cheerful-sundae-3a0b77.netlify.app/">웹앱 열기</a> &nbsp;·&nbsp; <a href="https://github.com/He6venly/CWNU_SWDNA9">팀 저장소</a> &nbsp;·&nbsp; <a href="https://github.com/He6venly/CWNU_SWDNA9/commit/250f343270fd0eaded1a3a845970a4f15109ccb1">프런트엔드 기여 내역</a></p>
</td></tr>
</table>

### 15. [쿼드콥터 설계와 조립](https://ricecake132.github.io/Portfolio/#quadcopter)

<table>
<tr><td width="960">
<p><strong>고교-대학 연계 쿼드콥터 실무 경진대회 장려상 · 2026년 11월</strong><br>고등학생과 대학생이 한 팀을 이뤄 쿼드콥터를 설계하고 조립했습니다. 기체 중앙에 Pixhawk 비행제어기를 장착하고 GPS 모듈은 지지대 위에 배치했습니다.</p>
<p align="center"><a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/quad-built.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/quad-built.webp" width="15%" alt="조립한 쿼드콥터와 중앙의 Pixhawk 비행제어기, 상단의 GPS 모듈"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/quad-model.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/quad-model.webp" width="36%" alt="기체 중심부의 적층 구조와 착륙 다리를 보여 주는 3D 모델"></a> &nbsp;<a href="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/quad-wireframe.webp"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/quad-wireframe.webp" width="40%" alt="상판과 하판, 지지대와 착륙 다리의 결합 구조를 나타낸 와이어프레임"></a></p>
<p align="center"><sub>조립한 기체　·　3D 모델　·　와이어프레임</sub></p>
<p>대회에서 기체 제작 과정과 문제 해결 방법을 발표했습니다. <a href="https://inews.kyungnam.ac.kr/bbs/view.html?idxno=39923">경남대학교 대회 결과</a></p>
</td></tr>
</table>

### 16. [이동식 롤탑 테이블](https://blog.naver.com/world3600/224516551239)

<table>
<tr><td width="960">
<p><strong>유니버설 가구 디자인 개발 최종 발표회 장려상 · 2026년 12월</strong><br>경남대학교와 ㈜월드퍼니처의 산학협력 프로젝트에서 장애인과 비장애인이 함께 쓸 수 있는 가구를 설계했습니다.<br>필요한 곳으로 옮겨 펼쳐 쓸 수 있는 롤탑 테이블을 팀원들과 제작하고 시제품을 발표했습니다.</p>
</td></tr>
</table>

---

## Skills · 기술 및 도구

| 분야 | 기술·도구 | 활용 경험 |
| :--- | :--- | :--- |
| 데이터 분석 | `Python` · `Pandas` · `Matplotlib` · `NLP` | 센서 이상 탐지, 공공통계 시각화, 지역 뉴스 분석 |
| 공간 데이터 | `QGIS` · `AutoCAD` | 수치지도 편집, 공간 시각화 |
| 3D 설계·제작 | `Rhino` · `Inventor` · 3D 프린터 | 지형 모형과 시제품 제작 |
| UI/UX 및 웹 | `Figma` · `HTML` · `CSS` · `JavaScript` · `Flask` | 신고서 웹 앱, 프런트엔드 화면 설계 |
| 개발 환경 | `Visual Studio 2022` · `VS Code` · `Git` · `GitHub` | 코드 작성, 버전 관리 및 협업 |

## 학력과 교육

<table>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/kyungnam-emblem.svg" width="44" alt=""></td><td width="890"><strong>경남대학교 경찰학과</strong> &nbsp;·&nbsp; 2021&nbsp;~&nbsp;현재<br>2027년 2월 졸업 예정 · GPA 4.43/4.50 · 전공 석차 1/72</td></tr>
</table>

### 특강·비학위 교육

<table>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-gci.png" width="35" alt=""></td><td width="890"><strong>도쿄대학교 마츠오 연구실 · GCI World 2026</strong> &nbsp;·&nbsp; 2026.09&nbsp;~&nbsp;현재<br>Python 데이터 분석과 머신러닝을 수강하고 있습니다.<br>GCI 과정의 Kaggle Home Credit 과제에서 상위 8%를 기록했습니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-codyssey.png" width="35" alt=""></td><td width="890"><strong>코디세이 AI 올인원 과정 교육생 선발</strong> &nbsp;·&nbsp; 2026<br>Python으로 프로그래밍하고 Git으로 협업하는 방법을 배웁니다.<br>팀 프로젝트에서는 데이터 분석과 머신러닝을 활용해 AI 서비스를 개발합니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/kyungnam-emblem.svg" width="44" alt=""></td><td width="890"><strong>경남대학교 피지컬 AI 교육</strong> &nbsp;·&nbsp; 2026<br>센서 데이터 전처리·장비 이상 탐지·경보 체계 개선 프로젝트 실습</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/pusan-emblem.svg" width="36" alt=""></td><td width="890"><strong>부산대학교 R-School · CSI: PNU &amp; NFS</strong> &nbsp;·&nbsp; 2025<br>법의학, DNA 분석과 현장 증거 감정 실무 과정을 이수했습니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0669a57c69cad6.webp" width="35" alt=""></td><td width="890"><strong>경찰청 데이터 분석 교육</strong> &nbsp;·&nbsp; 2025<br>경찰청 자료와 유동인구를 활용해 범죄 유형별 위험지수를 설계했습니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-factory-ai.webp" width="42" alt=""></td><td width="890"><strong>Smart Factory를 위한 인공지능 중급과정</strong> &nbsp;·&nbsp; 2021.09.13&nbsp;~&nbsp;2021.11.12<br>한국에이아이블록체인융합원에서 스마트팩토리 데이터 처리와 AI 실습 과정 160시간을 이수했습니다.</td></tr>
</table>

### 해외 교육·단기 연수

<table>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/japan.png" width="35" alt=""></td><td width="890"><strong>일본 외무성 JENESYS 한국청년방일단(대학생) 선발</strong> &nbsp;·&nbsp; 2026.12<br><a href="https://www.busan.kr.emb-japan.go.jp/itpr_ko/11_000001_00368.html">주부산일본국총영사관 모집</a> · 2027년 1월 13일부터 19일까지 방일 예정입니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-bc078831821152.webp" width="35" alt=""></td><td width="890"><strong>홍광과학기술대학</strong> &nbsp;·&nbsp; 2026.08<br>대만 타이중 · 언어문화 연수</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-yamaguchi.jpg" width="35" alt=""></td><td width="890"><strong>야마구치현립대학</strong> &nbsp;·&nbsp; 2025.06&nbsp;~&nbsp;2025.07<br>일본 야마구치 · 일본어·문화 연수</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-f814184f508bd5.png" width="35" alt=""></td><td width="890"><strong>St Edmund’s Catholic School</strong> &nbsp;·&nbsp; 2016&nbsp;~&nbsp;2017<br>영국 포츠머스 · 중등과정</td></tr>
</table>

## 경력과 활동

<table>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/bpam.png" width="46" alt=""></td><td width="890"><strong>부산국제공연예술마켓(BPAM) 비파머즈 · 일본어·영어 통역</strong> &nbsp;·&nbsp; 2026.10.03&nbsp;~&nbsp;10.04<br>공연예술가와 기업 담당자, 해외 문화예술기관 관계자의 일대일 미팅을 주선했습니다.<br>미팅 현장에서 일본어와 영어로 통역했습니다. <a href="https://www.bpam.kr/board/newsko/read/67">비파머즈 안내</a></td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0669a57c69cad6.webp" width="35" alt=""></td><td width="890"><strong>남해경찰서 청문감사인권계 인턴</strong> &nbsp;·&nbsp; 2025.07&nbsp;~&nbsp;2025.11<br>정보공개 청구와 고소·고발장 작성을 보조하고 과태료 및 행정처분 업무를 지원했습니다.<br>우수 실습생으로 남해경찰서장 표창을 받았습니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-1f4ce9a624876b.webp" width="35" alt=""></td><td width="890"><strong>대한민국 공군 제35전대 군견병·분대장</strong> &nbsp;·&nbsp; 2023.04&nbsp;~&nbsp;2025.01<br>대통령 전용기 경호 및 해외귀빈 수송임무 전담</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-makers.webp" width="35" alt=""></td><td width="890"><strong>경남대학교 3D창의공작센터 학생전문메이커</strong> &nbsp;·&nbsp; 2021.05&nbsp;~&nbsp;2022.12<br>외부 의뢰 시제품을 설계·제작하고 3D 프린터와 레이저 커팅기 사용법을 교육했습니다. <a href="https://ricecake132.github.io/Portfolio/#cad-works">설계 작업</a></td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/kyungnam-emblem.svg" width="44" alt=""></td><td width="890"><strong>CES 2026 경남대학교 부스 운영·통역</strong> &nbsp;·&nbsp; 2026.01<br>미국 라스베이거스에서 4일간 해외 방문객에게 전시 내용을 안내하고 통역을 맡았습니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-pipc.png" width="35" alt=""></td><td width="890"><strong>개인정보보호위원회 대학생기자단 3·4기</strong> &nbsp;·&nbsp; 2025.03&nbsp;~&nbsp;현재<br>개인정보 보호 정책과 AI에 관한 기사를 쓰고 개인정보보호 모의재판 경연대회를 취재했습니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-science.webp" width="35" alt=""></td><td width="890"><strong>경남대학교 과학영재교육원 조교</strong> &nbsp;·&nbsp; 2022.03&nbsp;~&nbsp;2023.01<br>초·중등 융합과학반의 수업과 실험을 보조하고 교재 제작과 행사 운영을 맡았습니다.</td></tr>
</table>

### 위원회·사회공헌

<table>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-rehabilitation.webp" width="35" alt=""></td><td width="890"><strong>법무부 법무보호위원</strong> &nbsp;·&nbsp; 2025.03.01&nbsp;위촉<br>한국법무보호복지공단 경남지부 대학생위원회에서 활동했습니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-cyber-police.webp" width="35" alt=""></td><td width="890"><strong>경상남도경찰청 사이버명예경찰</strong> &nbsp;·&nbsp; 2025&nbsp;~&nbsp;2026</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-6c32def2c628b7.png" width="35" alt=""></td><td width="890"><strong>국제치안산업대전 품평위원</strong> &nbsp;·&nbsp; 2025<br>KPEX 2025에 출품된 치안 장비와 기술을 평가했습니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-forvictim.webp" width="35" alt=""></td><td width="890"><strong>범죄피해자지원동아리 ForVictim 회장</strong> &nbsp;·&nbsp; 2021&nbsp;~&nbsp;2023<br>블랙닷과 Signal for Help 캠페인을 기획하고 <a href="https://ricecake132.github.io/Portfolio/#iot">스마트 호신키링</a> 시제품을 제작해 보급했습니다.</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-law.svg" width="35" alt=""></td><td width="890"><strong>법무법인 서포터즈</strong> &nbsp;·&nbsp; 2022&nbsp;~&nbsp;2023<br>법무법인 JK(2022년) · 법무법인 창비(2023년)</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-un-peace.webp" width="42" alt=""></td><td width="890"><strong>유엔평화기념관 글로벌 서포터즈 7기</strong> &nbsp;·&nbsp; 2021<br>교육 행사와 국제 교류·봉사 활동에 참여했습니다.</td></tr>
</table>

### 봉사활동

<table>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-volunteer.svg" width="35" alt=""></td><td width="890"><strong>1365 인증 봉사활동 16회 · 79시간</strong> &nbsp;·&nbsp; 2022.10.06&nbsp;~&nbsp;2026.10.04</td></tr>
</table>

| 기관 및 활동 | 횟수 | 시간 |
|:---|---:|---:|
| **부산문화재단**<br>부산국제공연예술마켓 사전교육 2시간, 행사 운영 지원·통역 13시간 | 3회 | 15시간 |
| **한국법무보호복지공단 경남지부**<br>사무행정 보조 | 4회 | 16시간 |
| **경상남도자원봉사센터**<br>행사 지원, 흔들의자 제작, 봉사 교육 | 6회 | 32시간 |
| **마산함안의령범죄피해자지원센터**<br>피해자 보호·지원 제도 홍보, 유공자 표창 행사 지원 | 3회 | 16시간 |

## 수상과 표창

| 연도 | 수상·표창 내역 · 총 13건 |
|:---:|:---|
| 2026 | **제2회 유니버설 가구 디자인 개발 최종 발표회 장려상**<br>[이동식 롤탑 테이블](https://blog.naver.com/world3600/224516551239) · 경남대학교·㈜월드퍼니처 |
| 2026 | **고교-대학 연계 차세대 미래차 및 UAM 쿼드콥터 실무 경진대회 장려상**<br>[경남대학교 지역교육지원센터장상](https://www.hansbiz.co.kr/news/articleView.html?idxno=889750) |
| 2026 | **경남 앵커사업단 연계 유니(UNI)-콘(CORN) 아이디어 발굴 경진대회 우수상**<br>CRIMELESS · 지역 뉴스 보도량 변화 분석 서비스 |
| 2026 | **CWNU SW-DNA² 챌린지 대학생 AI·SW 경진대회 기술상**<br>[챙기고](https://github.com/He6venly/CWNU_SWDNA9) · 국립창원대학교 SW중심대학사업단 |
| 2026 | **G-STAR 글로컬 대장정 최우수상** · 한국창업교육협의회장상 |
| 2025 | **융합 일머리사관학교 경진대회 대상** · 경남대 RISE사업단 |
| 2025 | **남해경찰서장 표창** · 우수 실습생 |
| 2025 | **상반기 학생전문메이커 프로그램 우수상** |
| 2025 | **생성형 AI 고급 인재양성 최종 발표회 우수상** · [Safe Reporter](https://ricecake132.github.io/Portfolio/#theft-report) · 경남대 RISE사업단 |
| 2023 | **창원지방검찰청 마산지청 범죄피해자지원센터 이사장 표창** |
| 2022 | **스타트업 피칭 경진대회 장려상** · LINC 3.0 |
| 2021 | **창업교육 우수성과 경진대회 총장상** · 스마트 호신키링 · 경남대학교 |
| 2021 | **창업노마드 캠프 & 아이디어 경진대회 우수상** |

## 자격과 어학

### 데이터·AI 및 전문 자격

<table>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-kdata.png" width="42" alt=""></td><td width="890"><strong>데이터분석 준전문가(ADsP)</strong> &nbsp;·&nbsp; 2024.09<br>한국데이터산업진흥원</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-e57b489da3a4d4.png" width="35" alt=""></td><td width="890"><strong>AWS Certified AI Practitioner</strong> &nbsp;·&nbsp; 2025.11<br>Amazon Web Services · 2028년 11월 만료</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-analytics.svg" width="42" alt=""></td><td width="890"><strong>Google Analytics 자격증</strong> &nbsp;·&nbsp; 2025.11<br>Google</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-hrdk.png" width="35" alt=""></td><td width="890"><strong>3D프린터운용기능사</strong> &nbsp;·&nbsp; 2025.12<br>한국산업인력공단</td></tr>
</table>

### 기타 자격

<table>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-maekyung.gif" width="42" alt=""></td><td width="890"><strong>매경TEST 우수</strong> &nbsp;·&nbsp; 2024.12<br>매일경제신문사</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-tesat.png" width="42" alt=""></td><td width="890"><strong>TESAT 3급</strong> &nbsp;·&nbsp; 2024.11<br>한국경제신문사</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-ea2cb042910671.png" width="35" alt=""></td><td width="890"><strong>군견훈련사 2급</strong> &nbsp;·&nbsp; 2024.11<br>대한민국 공군</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-ca82a63d8f7497.jpg" width="35" alt=""></td><td width="890"><strong>제한무선통신사</strong> &nbsp;·&nbsp; 2024.04<br>한국방송통신전파진흥원</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-gtq.png" width="42" alt=""></td><td width="890"><strong>GTQ포토샵 2급</strong> &nbsp;·&nbsp; 2015.12.18<br>한국생산성본부</td></tr>
</table>

### 수료·어학

<table>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-86dfc5192d39dc.webp" width="35" alt=""></td><td width="890"><strong>Google AI Essentials 수료</strong> &nbsp;·&nbsp; 2025.08<br>Google</td></tr>
<tr><td width="68" align="center" valign="middle"><img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-toeic.svg" width="42" alt=""></td><td width="890"><strong>TOEIC 915점</strong> &nbsp;·&nbsp; 2025.11.09<br>듣기 480점 · 읽기 435점 · YBM 한국 TOEIC 위원회</td></tr>
</table>

---

## 장학금

**9개 학기 총 36회 수혜** (성적우수 3회, 모범 2회, 어학 2회 포함)

<table>
<thead><tr><th width="148" align="left">학기</th><th width="615" align="left">장학 내역</th><th width="78" align="center">건수</th></tr></thead>
<tbody>
<tr><td>2026년 2학기</td><td>성적우수 C · 교내 장학 · 경남대학교 재경총동창회 장학금</td><td align="center">3건</td></tr>
<tr><td>2026년 1학기</td><td>교내 장학</td><td align="center">1건</td></tr>
<tr><td>2025년 2학기</td><td>외국어(영)능력우수장학 · 성적우수 C · 교내 장학</td><td align="center">3건</td></tr>
<tr><td>2025년 1학기</td><td>대학혁신지원사업장학금 (2회) · 특별장학(비교과마일리지)</td><td align="center">3건</td></tr>
<tr><td>2023년 1학기</td><td>성적우수 C · 교내 장학</td><td align="center">2건</td></tr>
<tr><td>2022년 2학기</td><td>특별활동장학 · 대학혁신지원사업장학금 · 모범장학 A · 교내 장학<br>비교과마일리지장학</td><td align="center">5건</td></tr>
<tr><td>2022년 1학기</td><td>특별활동장학 (4회) · 신문방송국요원 C · 교내 장학<br>비교과마일리지장학</td><td align="center">7건</td></tr>
<tr><td>2021년 2학기</td><td>외국어(영)능력우수장학 · 특별활동장학 · 대학혁신지원사업장학금<br>모범장학 B · 교내 장학 · 비교과마일리지장학</td><td align="center">6건</td></tr>
<tr><td>2021년 1학기</td><td>특별장학(정시모집최초합격자) · 입학금감축대응장학금(감면)<br>대학혁신지원사업장학금 (2회) · 교내 장학 · 비교과마일리지장학</td><td align="center">6건</td></tr>
</tbody>
</table>

## 저작권 등록

한국저작권위원회 미술저작물 **4건** · [엠폴 스케치](https://ricecake132.github.io/Portfolio/#mpol-18) · [곰과 호랑이 모델](https://ricecake132.github.io/Portfolio/#cad-works)

| 작품 | 등록번호 | 등록일 |
|:---|:---|:---|
| 엠폴(MPOL) 남자경찰 | C-2022-014924 | 2022.03 |
| 엠폴(MPOL) 여자경찰 | C-2022-014925 | 2022.03 |
| 참매 | C-2022-048352 | 2022.11 |
| 곰과 호랑이 | C-2025-021010 | 2025.06.05 |

---

## Codyssey Web Mission · 나를 소개하는 웹페이지

이 저장소는 코디세이의 HTML·CSS·JavaScript 기초 미션을 위해 독립적으로 제작한 포트폴리오입니다. 위의 학업 및 연구 경험을 소개하면서 웹의 핵심 동작인 **사용자 이벤트 → 상태 변경 → DOM 업데이트**를 구현했습니다. 기존 연구 포트폴리오 저장소와는 별개로 관리합니다.

| 항목 | 내용 |
| :--- | :--- |
| GitHub 저장소 | [Ricecake132/codyssey-portfolio](https://github.com/Ricecake132/codyssey-portfolio) |
| GitHub Pages | [웹페이지 주소](https://ricecake132.github.io/codyssey-portfolio/) (배포 및 접속 확인 완료) |
| 사용 기술 | HTML5 · CSS3 · Vanilla JavaScript(ES6+) · GitHub REST API |
| 제약 | React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 프레임워크 미사용 |

### 주요 구현 기능

| 기능 | 구현 방법 |
| :--- | :--- |
| 시맨틱 HTML | header, nav, main, section, article, footer |
| 반응형 레이아웃 | 모바일 퍼스트 · 768px / 1024px 브레이크포인트 · Flexbox와 Grid |
| 모바일 메뉴 | 메뉴 클릭 → `state.menuOpen` → `classList.toggle('active')` |
| 다크 모드 | `classList.toggle('dark', isDark)` · `data-theme="dark"` 동기화 · CSS 변수 · localStorage 설정 유지 |
| 앵커 및 스크롤 | `scrollIntoView()` · 헤더 60px · 상단 이동 버튼 300px |
| 스크롤 애니메이션 | IntersectionObserver · threshold 0.2 |
| 비동기 API | fetch · async/await · try/catch · GitHub 공개 저장소 렌더링 |
| 언어별 필터 | 배열의 map, filter, forEach 및 구조분해 할당 활용 |
| 문의 폼 | input/submit 이벤트 · 필수값·이메일 검사 · 필드별 오류 표시 |

### 이벤트 → 상태 → 렌더링

| 사용자 또는 시스템 이벤트 | 상태 변화 | 화면 업데이트 |
| :--- | :--- | :--- |
| 다크 모드 버튼 클릭 | `state.theme` | `renderTheme()`으로 CSS 변수 전환 |
| API 호출 | `state.projectStatus` | 로딩 / 성공 / 에러 및 재시도 / 빈 결과 |
| 언어 필터 클릭 | `state.projectFilter` | `renderProjects()`로 해당 저장소 표시 |
| 폼 입력·제출 | `state.formErrors` | `renderFormField()`로 오류 및 성공 메시지 표시 |


### 설계 근거와 구현 선택

#### 1. 이벤트 연결 — `addEventListener`를 사용하는 이유

HTML에 `onclick` 같은 인라인 이벤트를 넣지 않고, `js/app.js`에서 `addEventListener()`로 연결했습니다. HTML은 문서 구조를, JavaScript는 동작을 담당하도록 분리하기 위해서입니다. 같은 요소의 기존 이벤트 처리기를 덮어쓰지 않고 여러 이벤트 유형을 독립적으로 처리할 수 있어 기능을 추가하거나 수정하기도 쉽습니다.

- `<script defer src="js/app.js">`로 DOM 파싱 후 스크립트를 실행합니다. 테마 버튼, 햄버거 버튼, 스크롤, 폼 이벤트는 초기 실행 시 각각 한 번 등록합니다.
- 렌더링 함수 안에서 고정 요소의 리스너를 반복 등록하지 않습니다. 특히 언어 필터는 부모 요소 `#project-filters`에 클릭 리스너를 한 번 등록하는 **이벤트 위임** 방식입니다. `event.target.closest('[data-filter]')`로 누른 버튼을 찾으므로 필터 버튼의 DOM이 다시 만들어져도 리스너를 중복 등록할 필요가 없습니다.
- API 오류 화면의 '다시 시도' 버튼은 새로 생성될 때만 리스너를 연결합니다. 다음 렌더링에서 기존 오류 영역을 비워 이전 버튼과 리스너가 함께 제거됩니다.
- 스크롤 리스너는 `{ passive: true }`로 등록하고, IntersectionObserver는 한 번 나타난 요소를 `unobserve()`하여 불필요한 반복 관찰을 줄입니다.

`js/app.js`의 이벤트 위임 코드:

```js
projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button || state.projectStatus !== 'success') return;
  state.projectFilter = button.dataset.filter;
  renderFilters();
  renderProjects();
});
```

#### 2. 레이아웃 — Flexbox와 CSS Grid를 구분한 이유

| 기준 | Flexbox (1차원 배치) | CSS Grid (2차원 배치) |
| :--- | :--- | :--- |
| 배치 방식 | 가로 또는 세로 한 축을 중심으로 정렬 | 행과 열의 격자를 동시에 구성 |
| 적용 위치 | `.nav`, `.nav-actions`, `.button-row`, `.work-body` | `.hero-grid`, `.skills-grid`, `.work-grid`, `.projects-grid`, `.experience-grid` |
| 선택 이유 | 메뉴와 버튼은 같은 줄에서 간격과 수직 정렬을 맞추는 것이 중요 | 여러 카드·패널은 행과 열의 너비를 맞추고 화면 크기에 따라 열 수를 바꾸는 것이 중요 |

내비게이션과 버튼은 한 축에서 내용 크기에 따라 유연하게 정렬하는 Flexbox로 구성했습니다. 프로젝트·기술·경력은 행과 열을 함께 설계해야 하므로 Grid를 사용했습니다. `minmax(0, 1fr)`로 열 폭을 균등하게 배분하고, 화면 폭에 따라 열의 개수를 조절합니다. 각 카드 내부의 제목·설명·링크는 다시 Flexbox로 세로 정렬합니다.

#### 3. STATE — 상태관리 객체를 중앙에서 관리하는 이유

`js/app.js`의 `const state` 객체가 테마, 모바일 메뉴, API 데이터와 요청 상태, 언어 필터, 입력 검증 결과를 중앙에서 관리합니다.

| 상태 속성 | 관리 대상 | 갱신 함수 |
| :--- | :--- | :--- |
| `state.theme` | light / dark | `renderTheme()` |
| `state.menuOpen` | 햄버거 메뉴 열림 / 닫힘 | `renderMenu()` |
| `state.projects` | API에서 받은 저장소 목록 | `renderFilters()`, `renderProjects()` |
| `state.projectStatus` | loading / success / error / empty | `renderProjects()` |
| `state.projectFilter` | 선택된 언어 | `renderFilters()`, `renderProjects()` |
| `state.formErrors` | 입력 필드별 오류 문구 | `renderFormField(name)` |

이벤트마다 서로 다른 곳에서 화면을 직접 변경하면 버튼과 실제 데이터의 상태가 불일치하기 쉽습니다. 상태를 한곳에 모으면 모든 렌더링 함수가 동일한 값을 참조하므로 UI의 일관성을 유지할 수 있습니다. 이벤트 처리기는 상태를 변경한 뒤 필요한 렌더링 함수만 호출합니다. 예를 들어 테마 변경 때 프로젝트 목록을 다시 만들지 않고, 문의 폼 입력 때는 해당 필드의 오류 문구만 갱신합니다. 프로젝트 필터 변경은 필터와 카드 영역만 다시 렌더링하며 페이지 전체를 새로고침하지 않습니다. 이는 변경 범위를 명확히 하여 리렌더를 제어하기 위한 설계이며, React 등의 프레임워크는 사용하지 않습니다.

`state`는 실행 중인 화면 상태를 관리하고, 페이지 새로고침 뒤에도 유지할 설정인 테마만 `localStorage`에 저장합니다.

#### 4. 모바일 퍼스트 — 작은 화면을 먼저 설계한 이유

모바일 사용자가 좁은 화면에서도 읽고 탐색할 수 있도록 기본 CSS를 1열 레이아웃과 햄버거 메뉴 중심으로 작성했습니다. 이후 `min-width` 미디어쿼리에서 넓은 화면에 필요한 열과 간격을 추가하는 **모바일 퍼스트(Mobile First)** 방식입니다.

| 화면 폭 | 적용 목적 |
| :--- | :--- |
| 0–767px (기본) | 1열 콘텐츠, 햄버거 메뉴, 좁은 화면에서 읽기 쉬운 간격과 버튼 |
| 768–1023px | 가로 내비게이션 전환, Hero·기술·프로젝트·경력 2열 배치 |
| 1024px 이상 | 넓은 화면의 공간 활용: 기술 6열 기반 배치, 최근 연구 프로젝트 3열, 학업 지표 4열, 넉넉한 여백 |
| 420px 이하 보정 | 기관 로고 크기와 좁은 표의 패딩 조절 |

작은 화면에서 핵심 콘텐츠와 탐색을 우선 확보하면 화면 크기에 적응하기 쉽고, 기본 레이아웃이라는 하나의 진입점으로 스타일을 단순화할 수 있습니다. 데스크톱 구조를 모바일에서 대량으로 덮어쓰기보다 필요한 넓은 화면 스타일만 추가하여 유지보수가 쉽습니다. 또한 프로젝트와 기관 이미지는 `loading="lazy"`로 초기 로딩에 불필요한 이미지 요청을 줄입니다. 모바일 퍼스트 자체가 CSS 파일 다운로드 용량을 자동으로 줄이는 것은 아니므로, 성능 최적화는 이와 같은 지연 로딩과 필요한 영역만 갱신하는 방식으로 보완했습니다.

### 동작 흐름과 화면 예시

- **초기 테마:** DOM 파싱 이후 `js/app.js`에서 `readTheme()`가 `localStorage`를 읽어 `state.theme`를 초기화합니다. 저장값이 없거나 접근할 수 없으면 light를 사용하고, `renderTheme()`에서 `classList.toggle('dark', isDark)`로 루트 클래스를 전환하고 `data-theme`와 버튼 아이콘을 동시에 동기화합니다. 테마를 바꾸면 설정을 저장하여 다음 접속 시 복원합니다.
- **시맨틱 HTML과 접근성:** `header`, `nav`, `main`, `section`, `article`, `footer`로 문서의 구조와 역할을 명시해 보조 기술과 탐색에 도움이 되도록 했습니다. 본문 바로가기 링크, 메뉴의 `aria-expanded`, 필터의 `aria-pressed`, 폼의 `aria-invalid`, 오류·상태 영역의 `aria-live`로 현재 상태를 전달합니다.
- **CSS 변수:** `:root`에서 `--bg`와 `--surface`는 배경·카드, `--text`와 `--muted`는 본문·보조 글자, `--brand`는 강조 색상, `--font`는 글꼴을 의미하도록 역할별로 이름을 지정했습니다. 다크 모드는 `:root.dark, [data-theme="dark"]`에서 같은 색상 변수를 재정의하므로 개별 카드의 색상을 중복 관리하지 않아도 됩니다.
- **부드러운 스크롤:** 메뉴 링크 클릭 시 `scrollIntoView()`로 해당 구역에 이동하고 메뉴를 닫습니다. 스크롤 60px부터 헤더 배경이 변경되고 300px부터 상단 이동 버튼을 표시합니다. 화면에 들어온 요소는 IntersectionObserver가 감지해 `.visible`을 추가합니다.
- **비동기 API 처리:** `loadProjects()` → loading 렌더링 → `fetch()` → HTTP 성공 여부 검사 → JSON 배열 검사 → `filter()`로 포크·보관 저장소 제외 → `state.projects`와 `state.projectStatus` 변경 → 필터와 카드 렌더링. 네트워크 실패·HTTP 오류·응답 형식 오류·12초 제한 초과는 error 상태로 전환합니다.
- **배열 처리:** `map()`과 `Set`으로 중복 없는 언어 목록을 만들고, `filter()`로 선택한 언어의 프로젝트만 남깁니다. `map()`으로 각각의 저장소 이름, 설명, 언어, 별 개수, GitHub 링크를 포함한 카드 HTML을 생성한 뒤 `join('')`과 `innerHTML`로 카드 영역에 표시합니다. `forEach()`는 입력 필드 이벤트 등록·검증과 관찰 요소 처리에 사용합니다. 실제 배포 화면에서는 공개 저장소 7개 중 Python을 선택했을 때 2개가 표시되는 것을 확인했습니다(검증 당시 기준).

#### GitHub API 상태별 실제 구현 문구

| 상태 | 화면에 표시하는 내용 |
| :--- | :--- |
| loading | GitHub 프로젝트를 불러오는 중... |
| success | 저장소별 카드와 언어 필터, 공개 저장소 N개 중 M개 표시 |
| error | 프로젝트를 불러올 수 없습니다. 네트워크 또는 GitHub API 요청 제한을 확인해 주세요. / 다시 시도 버튼 |
| empty | 표시할 프로젝트가 없습니다. |
| 필터 결과 없음 | 이 조건에 해당하는 프로젝트가 없습니다. |

#### 문의 폼 유효성 검사 문구

| 입력 조건 | 피드백 |
| :--- | :--- |
| 이름 미입력 | 이름을 입력해 주세요. |
| 이메일 미입력 | 이메일을 입력해 주세요. |
| 이메일 형식 오류 | 올바른 이메일 형식으로 입력해 주세요. |
| 메시지 미입력 | 메시지를 입력해 주세요. |
| 제출 시 오류 있음 | 입력 내용을 다시 확인해 주세요. / 첫 오류 필드에 포커스 |
| 정상 입력 | 입력값 검증에 성공했습니다! 이 실습용 폼은 실제 메시지를 전송하지 않습니다. 이메일 링크로 연락해 주세요. |

`input` 이벤트에서는 해당 필드만 실시간으로 재검증하고, `submit` 이벤트에서는 기본 제출을 막고 전체 필드를 검사합니다. 실제 이메일 전송 기능은 구현하지 않았습니다.

### 폴더 구성

```text
codyssey-portfolio/
├── index.html          # 시맨틱 구조와 콘텐츠
├── css/
│   └── style.css       # 디자인, 반응형, 다크 모드
├── js/
│   └── app.js          # 이벤트, STATE, DOM 렌더링, GitHub API 및 폼 검증
├── images/
│   └── favicon.svg     # 브라우저 탭 아이콘
├── screenshots/        # 제출용 실제 배포 화면
├── tests/              # 모바일/비동기 예외 상태 검증 (페이지 본체와 분리)
└── README.md           # 미션 설명, 설계 근거, 실행 및 배포 방법
```

### 실행 방법

```bash
git clone https://github.com/Ricecake132/codyssey-portfolio.git
cd codyssey-portfolio
```

VS Code로 폴더를 열고 `index.html`을 **Open with Live Server**로 실행합니다. GitHub API 요청과 원본 포트폴리오의 이미지 표시에는 인터넷 연결이 필요합니다.

- API: `https://api.github.com/users/Ricecake132/repos?per_page=100&sort=updated`
- 포크·보관 저장소를 제외하며 공개 저장소 최대 100개를 표시합니다.
- 비인증 GitHub API는 일반적으로 IP당 시간당 60회 제한이 있으므로 요청 실패 시 재시도 UI를 표시합니다.
- 문의 폼은 실제 이메일 전송 없이 유효성 검사 성공 여부를 표시합니다.

### 브라우저 검증 방법

[검증 페이지](https://ricecake132.github.io/codyssey-portfolio/tests/verification.html)에서 모바일 너비 390px로 동일한 포트폴리오를 띄워 햄버거 메뉴, 앵커, 스크롤 탑, 헤더 상태를 확인할 수 있습니다. API 예외 검증은 테스트 iframe에만 403·빈 배열·지연 응답을 주입하며, 본체의 GitHub API 코드는 그대로 유지합니다. 테스트 페이지와 스크립트는 `tests/`에 별도로 두었습니다.

### 실제 화면 캡처 및 제출 확인

2026-12-29 Chrome에서 배포된 포트폴리오를 확인했습니다. 모바일은 폭 390px의 브라우저 iframe으로 실제 HTML·CSS·JavaScript를 실행한 화면입니다. API 로딩·403 오류·빈 배열 화면은 테스트 전용 응답으로 재현했으며, 실제 운영 API의 성공 화면과 구분합니다.

| 데스크톱 | 모바일 (390px) | 다크 모드 |
| :---: | :---: | :---: |
| ![데스크톱 홈](screenshots/desktop.jpg) | ![모바일 홈](screenshots/mobile.jpg) | ![다크 모드 GitHub API 성공](screenshots/api-success-current.jpg) |

| 햄버거 메뉴 | API 로딩 (지연 응답 테스트) | API 오류 (403 테스트) | API 빈 배열 테스트 |
| :---: | :---: | :---: | :---: |
| ![모바일 메뉴 열기](screenshots/menu.jpg) | ![로딩 안내](screenshots/loading.jpg) | ![403 오류 및 재시도](screenshots/error.jpg) | ![빈 결과](screenshots/empty.jpg) |

| 폼 오류 안내 | 정상 입력 후 검증 성공 |
| :---: | :---: |
| ![폼 오류 화면](screenshots/form-errors-current.jpg) | ![폼 검증 성공](screenshots/form-success-current.jpg) |

- [x] 독립 GitHub 저장소 생성 및 소스 업로드
- [x] `index.html`, `css/style.css`, `js/app.js`, `images/` 역할 분리
- [x] 모든 HTML 이미지의 alt 값 확인
- [x] 자기소개 및 과제 구현 설명 README 작성
- [x] GitHub Pages 배포 및 접속 확인
- [x] 데스크톱·모바일·다크 모드 화면 캡처 추가
- [x] Chrome에서 실제 API, 언어 필터, 다크 모드 설정 유지, 필수 입력 오류 및 정상 입력 확인
- [x] 390px 모바일 뷰포트의 햄버거 메뉴 열기·닫기 확인
- [x] API 로딩, 테스트용 403 오류, 재시도, 빈 배열의 UI 확인

[동작 검증 페이지](https://ricecake132.github.io/codyssey-portfolio/tests/verification.html)에서 모바일 및 API 예외 상황을 직접 재현할 수 있습니다. 실제 휴대기기가 아닌 Chrome의 모바일 폭 프레임을 이용했습니다.


---

<p align="center">
  <strong>김한강 · Hankang Kim</strong><br>
  경남대학교 경찰학과 · 2026년 12월 기준<br>
  <a href="mailto:hangang2221@gmail.com">Email</a> ·
  <a href="https://github.com/Ricecake132">GitHub</a> ·
  <a href="https://www.linkedin.com/in/hankang-kim-888b81267/">LinkedIn</a>
</p>
