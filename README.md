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

### 창원시 뉴스 분석과 112 신고 예측 연구

**Python · 텍스트 분석 · 공간 시각화 | CRIMELESS 팀장**

최근 7일간의 지역별 뉴스 보도량을 이전 4주간의 주간 평균과 비교하는 프로그램을 개발했습니다. 관련 기사와 키워드를 시각화하고, 향후 과거 신고 기록과 뉴스·온라인 게시글을 결합했을 때 신고 건수 예측 오차가 줄어드는지 검증할 계획입니다.

<p align="center">
  <a href="https://ricecake132.github.io/Portfolio/#risk-signals">
    <img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/changwon-news.webp" width="650" alt="창원시 지역별 뉴스 기사 변화와 위험 신호를 시각화한 프로그램">
  </a><br>
  <sub>지역 뉴스 보도량 변화와 관련 기사 탐색 화면</sub>
</p>

**성과:** 경남 유니(UNI)-콘(CORN) 아이디어 발굴 경진대회 우수상  
[연구 상세보기](https://ricecake132.github.io/Portfolio/#risk-signals)

---

### Safe Reporter · 다국어 도난신고서 작성 웹 앱

**Figma · Python · Flask · ReportLab | 기획 및 개발**

남해경찰서에서 인턴으로 근무하며 외국인이 도난신고서를 작성하기 어려워하는 모습을 관찰했습니다. 해외 신고서 양식을 비교하고, 피해 물품과 사건 경위를 입력하면 현지 언어의 신고서 초안을 작성할 수 있는 웹 앱을 개발했습니다. 피해액 환산과 PDF 생성 기능을 구현했습니다.

<p align="center">
  <a href="https://ricecake132.github.io/Portfolio/#theft-report">
    <img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/safe-reporter.webp" width="500" alt="Safe Reporter 시작 및 메인 메뉴 화면 디자인">
  </a><br>
  <sub>Figma로 설계한 다국어 신고서 웹 앱 화면</sub>
</p>

**성과:** 생성형 AI 고급 인재양성 최종 발표회 우수상(2025)  
[프로젝트 상세보기](https://ricecake132.github.io/Portfolio/#theft-report)

---

### 캠퍼스 보행환경과 범죄 불안감 조사

**CPTED · 현장 조사 · 설문 분석 · 3D 스캔**

교내 보행로 3곳의 통행량, 시야, 주변 환경을 조사하고 학생 20명을 대상으로 범죄 불안감 설문을 실시했습니다. 조사 결과를 토대로 조명과 비상벨의 가시성을 개선하는 방안을 제안했습니다.

<p align="center">
  <a href="https://ricecake132.github.io/Portfolio/#campus">
    <img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-5264bff1dc127b.webp" width="520" alt="캠퍼스 보행로 3곳의 범죄예방 환경 조사 개요">
  </a><br>
  <sub>캠퍼스 보행환경 현장 조사 개요</sub>
</p>

[연구 상세보기](https://ricecake132.github.io/Portfolio/#campus)

---

### 양덕동 안심지도와 3D 지형모형

**QGIS · AutoCAD · Rhino · 디지털 제작**

수치지도를 편집하고 도로와 건물을 구분해 양덕동 안심지도를 제작했습니다. 112 신고 공공데이터와 생활안전지도를 참고해 순찰 경로와 범죄예방 시설의 배치를 검토했습니다. 지형과 건물 정보를 3차원 모형으로 표현하는 작업도 진행했습니다.

<p align="center">
  <a href="https://ricecake132.github.io/Portfolio/#safe-map">
    <img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/autocad-terrain.webp" width="570" alt="AutoCAD로 구현한 등고선과 도로 및 건물의 입체 도면">
  </a><br>
  <sub>AutoCAD 기반 지형 및 도시 공간 모델링</sub>
</p>

[프로젝트 상세보기](https://ricecake132.github.io/Portfolio/#safe-map)

---

### 챙기고 · 항공 수하물 규정 확인 웹 앱

**프런트엔드 개발 · 팀 프로젝트 | CWNU SW-DNA² 챌린지 기술상**

여행 짐의 사진을 올리면 항공사별 기내 반입·위탁 수하물 규정을 확인하는 웹 앱입니다. 사진 업로드, 인식된 물품 정보 수정 화면 및 규정 판정 API 연동을 담당했습니다.

<p align="center">
  <a href="https://github.com/He6venly/CWNU_SWDNA9">
    <img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/chaengigo.png" width="550" alt="챙기고 물품 사진 등록 및 항공사별 수하물 규정 확인 웹 앱">
  </a>
</p>

[팀 저장소](https://github.com/He6venly/CWNU_SWDNA9) · [프런트엔드 기여 내역](https://github.com/He6venly/CWNU_SWDNA9/commit/250f343270fd0eaded1a3a845970a4f15109ccb1)

---

## Skills · 기술 및 도구

| 분야 | 기술·도구 | 활용 경험 |
| :--- | :--- | :--- |
| 데이터 분석 | `Python` · `Pandas` · `Matplotlib` · `NLP` | 센서 이상 탐지, 공공통계 시각화, 지역 뉴스 분석 |
| 공간 데이터 | `QGIS` · `AutoCAD` | 수치지도 편집, 공간 시각화 |
| 3D 설계·제작 | `Rhino` · `Inventor` · 3D 프린터 | 지형 모형과 시제품 제작 |
| UI/UX 및 웹 | `Figma` · `HTML` · `CSS` · `JavaScript` · `Flask` | 신고서 웹 앱, 프런트엔드 화면 설계 |
| 개발 환경 | `Visual Studio 2022` · `VS Code` · `Git` · `GitHub` | 코드 작성, 버전 관리 및 협업 |

## Education & Experience · 학력과 경험

| 기관·활동 | 주요 내용 |
| :--- | :--- |
| **<img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/kyungnam-emblem.svg" width="24" alt="경남대학교 로고"> 경남대학교 경찰학과** | 경찰학 전공 · GPA 4.43/4.50 · 전공 석차 1/72 |
| **<img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-gci.png" width="26" alt=""> 도쿄대학교 마츠오 연구실 GCI World 2026** | Python 데이터 분석·머신러닝 교육 참여 · Home Credit 과제 상위 8% |
| **<img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-codyssey.png" width="26" alt=""> 코디세이 AI 올인원 과정** | 프로그래밍, Git 협업, 데이터 분석과 AI 서비스 개발 교육 |
| **<img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/kyungnam-emblem.svg" width="26" alt=""> 경남대학교 피지컬 AI 교육** | 센서 데이터 전처리·장비 이상 탐지·경보 체계 개선 프로젝트 실습 |
| **<img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/images/photo-0669a57c69cad6.webp" width="26" alt=""> 남해경찰서 청문감사인권계 인턴** | 2025.07~11 · 민원 및 행정 업무 보조, 우수 실습생 경찰서장 표창 |
| **<img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/v22-makers.webp" width="26" alt=""> 경남대학교 3D창의공작센터 학생전문메이커** | 2021~2022 · 시제품 설계·제작 및 디지털 장비 사용 교육 |
| **<img src="https://raw.githubusercontent.com/Ricecake132/Portfolio/main/assets/readme/kyungnam-emblem.svg" width="26" alt=""> CES 2026 경남대학교 부스 운영·통역** | 해외 방문객 대상 전시 안내와 통역 |

### 주요 수상

| 연도 | 수상 |
| :---: | :--- |
| 2026 | 경남 유니(UNI)-콘(CORN) 아이디어 발굴 경진대회 우수상 |
| 2026 | CWNU SW-DNA² 챌린지 대학생 AI·SW 경진대회 기술상 |
| 2025 | 생성형 AI 고급 인재양성 최종 발표회 우수상 |
| 2025 | 남해경찰서장 표창 (우수 실습생) |
| 2021 | 경남대학교 창업교육 우수성과 경진대회 총장상 |

전체 연구, 경력, 수상 및 자격 내역은 [연구 포트폴리오](https://ricecake132.github.io/Portfolio/)에서 확인할 수 있습니다.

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
| 다크 모드 | CSS 변수 · `data-theme="dark"` · localStorage 설정 유지 |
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

### 폴더 구성

```text
codyssey-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── favicon.svg
└── README.md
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

### 화면 캡처 및 제출 확인

배포된 사이트에서 캡처한 실제 화면입니다.

| 데스크톱 | 다크 모드 · GitHub API |
| :---: | :---: |
| ![데스크톱 홈 화면](screenshots/desktop.jpg) | ![다크 모드와 GitHub 프로젝트](screenshots/dark.jpg) |

모바일 화면 캡처는 별도 모바일 뷰포트에서 추가 확인이 필요합니다.

- [x] 독립 GitHub 저장소 생성 및 소스 업로드
- [x] 자기소개 및 과제 구현 설명 README 작성
- [x] 최근 데이터 분석 프로젝트 3개 추가 (공개용 결과 및 코드 링크)
- [x] GitHub Pages 배포 및 접속 확인
- [x] 데스크톱·다크 모드 화면 캡처 추가
- [ ] 모바일 화면 캡처 추가
- [x] Chrome에서 실제 API, 언어 필터, 다크 모드 설정 유지, 필수 입력 오류 확인
- [ ] 모바일 햄버거 메뉴 및 API 실패·빈 응답의 브라우저 동작 확인

---

<p align="center">
  <strong>김한강 · Hankang Kim</strong><br>
  경남대학교 경찰학과 · 2026년 12월 기준<br>
  <a href="mailto:hangang2221@gmail.com">Email</a> ·
  <a href="https://github.com/Ricecake132">GitHub</a> ·
  <a href="https://www.linkedin.com/in/hankang-kim-888b81267/">LinkedIn</a>
</p>
