# 김한강 | 코디세이 HTML·CSS·JavaScript 포트폴리오 미션

기존 [연구 포트폴리오](https://ricecake132.github.io/Portfolio/)는 **수정하지 않고**, 해당 포트폴리오의 공개 내용을 바탕으로 별도 제작한 웹 기초 미션입니다.

- 기술: **HTML5, CSS3, Vanilla JavaScript (ES6+), GitHub REST API**. React, Vue, jQuery, Bootstrap 등 프레임워크 미사용.
- GitHub 저장소: [Ricecake132/codyssey-portfolio](https://github.com/Ricecake132/codyssey-portfolio)
- GitHub Pages 배포: [예정 URL](https://ricecake132.github.io/codyssey-portfolio/) (Pages 활성화 후 접속 확인)
- 스크린샷: **배포 이후 `images/`에 데스크톱, 모바일, 다크모드 화면을 캡처하여 추가**

## 실행하기

1. VS Code에서 폴더 열기 → `index.html` 우클릭 → **Open with Live Server**.
2. Chrome에서 확인. 프로젝트 목록은 인터넷 연결이 필요합니다.
3. GitHub Pages는 새 저장소의 `main` / `/(root)`를 배포 소스로 지정합니다.

## 구조

```text
index.html
css/style.css
js/main.js
images/favicon.svg
README.md
```

## 요구사항별 구현

| 요구 | 구현 방식 |
| --- | --- |
| 시맨틱 구조 | header, nav, main, section, article, footer |
| 반응형 | 모바일 퍼스트, 768px 및 1024px 미디어쿼리 |
| 레이아웃 | 네비게이션 Flexbox, 프로젝트 Grid + auto-fit/minmax |
| 다크모드 | `data-theme="dark"`, CSS 변수, localStorage 저장 |
| 햄버거 메뉴 | click → `state.menuOpen` → `classList.toggle('active')` |
| 부드러운 스크롤 | 앵커 클릭 + `scrollIntoView({ behavior: 'smooth' })` |
| 스크롤 헤더 | **60px** 이상 시 `scrolled` 클래스 |
| 맨 위 버튼 | **300px** 이상 시 `visible` 클래스 |
| 섹션 애니메이션 | IntersectionObserver, **threshold 0.2** |
| API 요청 | `fetch` / `async` / `await` / `try` / `catch` |
| 프로젝트 상태 | loading / success / error(재시도) / empty |
| ES6+ | 화살표 함수, 구조분해, 템플릿 리터럴, `map`, `filter`, `forEach` |
| 폼 | input + submit, preventDefault, 필수값·이메일 형식 검증, 필드 옆 오류 |
| 언어 필터 | 필터 버튼 이벤트 → `state.projectFilter` → `filter()` → 카드 재렌더 |

### 상태 → 렌더링 예제

1. **테마:** 버튼 클릭 → `state.theme` 변경 → `renderTheme()`가 `data-theme` 변경 → CSS 변수 전환.
2. **GitHub API:** `loadProjects()` → `state.projectStatus` 로딩/성공/실패/빈 값 → `renderProjects()`로 표시.
3. **폼:** input 이벤트 → `state.formErrors` 갱신 → `renderFormField()`로 오류 화면 갱신.
4. **필터:** 언어 버튼 클릭 → `state.projectFilter` → `renderProjects()`로 조건별 카드 표시.

## GitHub API 안내

- 요청 주소: `https://api.github.com/users/Ricecake132/repos?per_page=100&sort=updated`
- 포크·보관 저장소 제외, 최대 100개 반환. 계정에 공개 저장소가 100개 이상이면 페이지네이션 확장이 필요합니다.
- 인증 없는 GitHub REST API는 일반적으로 IP당 시간당 60회로 제한됩니다. `403`/`429`, 네트워크 오류에 오류 메시지와 재시도 버튼을 제공합니다.
- 외부 저장소 이름과 설명은 HTML 이스케이프한 후 렌더링합니다.
- 폼은 **백엔드 없이 실제 이메일을 전송하지 않습니다.** 성공 메시지는 검증 성공을 뜻합니다.
- 소개 이미지와 프로젝트 대표 사진은 기존 GitHub 저장소의 공개 이미지 URL을 읽기 전용으로 참조합니다. 기존 파일은 수정하지 않습니다.

## 제출 전 체크

- [x] GitHub에 **새** 저장소를 만들고 파일 업로드
- [ ] Pages 배포 URL 확인
- [ ] README의 저장소/배포 URL 추가
- [ ] 데스크톱·모바일·다크모드 스크린샷 3장 촬영 및 README에 추가
- [ ] Chrome에서 모바일 메뉴, 테마 유지, API, 필터, 입력 검증 동작 확인
