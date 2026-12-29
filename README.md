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
