'use strict';

// 코디세이 미션: 사용자 이벤트 → 상태 변경 → DOM 렌더링
const GITHUB_USER = 'Ricecake132';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`;
const readTheme = () => {
  try { return localStorage.getItem('codyssey-theme') === 'dark' ? 'dark' : 'light'; }
  catch { return 'light'; }
};
const state = {
  theme: readTheme(),
  menuOpen: false,
  projects: [],
  projectStatus: 'loading', // loading | success | error | empty
  projectFilter: 'All',
  formErrors: { name: '', email: '', message: '' }
};

const header = document.querySelector('#site-header');
const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelector('#nav-links');
const themeToggle = document.querySelector('#theme-toggle');
const themeIcon = document.querySelector('#theme-icon');
const scrollTopButton = document.querySelector('#scroll-top');
const projectStatus = document.querySelector('#project-status');
const projectGrid = document.querySelector('#projects-grid');
const projectFilters = document.querySelector('#project-filters');
const projectMeta = document.querySelector('#project-meta');
const form = document.querySelector('#contact-form');

// 1. 테마 상태 → 전체 CSS 변수와 버튼 화면 변경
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

// 2. 메뉴 상태 → active 클래스와 접근성 속성 변경
const renderMenu = () => {
  navLinks.classList.toggle('active', state.menuOpen);
  menuToggle.setAttribute('aria-expanded', String(state.menuOpen));
  menuToggle.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
};
menuToggle.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.menuOpen) {
    state.menuOpen = false;
    renderMenu();
    menuToggle.focus();
  }
});
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', anchor.getAttribute('href'));
    state.menuOpen = false;
    renderMenu();
  });
});

// 3. 스크롤 상태 → 헤더 배경과 맨 위 버튼
const handleScroll = () => {
  if (window.scrollY >= 60) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
  if (window.scrollY >= 300) scrollTopButton.classList.add('visible');
  else scrollTopButton.classList.remove('visible');
};
window.addEventListener('scroll', handleScroll, { passive: true });
scrollTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
handleScroll();

// IntersectionObserver: threshold 0.2
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-reveal');
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
} else document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));

// API에서 온 텍스트를 HTML에 넣기 전에 이스케이프하여 XSS 방지
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const getLanguages = () => ['All', ...new Set(state.projects.map(({ language }) => language || 'Other'))];

const renderFilters = () => {
  projectFilters.innerHTML = getLanguages().map((language) => `<button type="button" class="filter-button ${state.projectFilter === language ? 'active' : ''}" data-filter="${escapeHTML(language)}" aria-pressed="${state.projectFilter === language}">${language === 'All' ? '전체' : escapeHTML(language)}</button>`).join('');
};

// API 상태 + 선택 필터 → 프로젝트 카드 화면
const renderProjects = () => {
  projectGrid.innerHTML = '';
  projectMeta.textContent = '';
  projectStatus.textContent = '';
  projectStatus.classList.remove('has-error');
  if (state.projectStatus === 'loading') {
    projectStatus.textContent = 'GitHub 프로젝트를 불러오는 중...';
    return;
  }
  if (state.projectStatus === 'error') {
    projectStatus.textContent = '프로젝트를 불러올 수 없습니다. 네트워크 또는 GitHub API 요청 제한을 확인해 주세요.';
    projectStatus.classList.add('has-error');
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'retry-button';
    retry.textContent = '다시 시도';
    retry.addEventListener('click', loadProjects);
    projectStatus.append(retry);
    return;
  }
  if (state.projectStatus === 'empty') {
    projectStatus.textContent = '표시할 프로젝트가 없습니다.';
    return;
  }
  const filtered = state.projects.filter(({ language }) => state.projectFilter === 'All' || (language || 'Other') === state.projectFilter);
  if (!filtered.length) {
    projectStatus.textContent = '이 조건에 해당하는 프로젝트가 없습니다.';
    return;
  }
  const cards = filtered.map(({ name, description, html_url, language, stargazers_count }) => `
    <article class="project-card">
      <div class="project-card-top"><span class="repo-icon" aria-hidden="true">⌘</span><span class="repo-language">${escapeHTML(language || 'Other')}</span></div>
      <h3><a href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a></h3>
      <p>${escapeHTML(description || 'GitHub에서 프로젝트 내용과 파일을 살펴볼 수 있습니다.')}</p>
      <div class="project-card-footer"><span>★ ${Number(stargazers_count) || 0}</span><a href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(name)} 저장소 열기">GitHub ↗</a></div>
    </article>`);
  projectGrid.innerHTML = cards.join('');
  projectMeta.textContent = `공개 저장소 ${state.projects.length}개 중 ${filtered.length}개 표시 · GitHub API 실시간 데이터`;
};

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
projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button || state.projectStatus !== 'success') return;
  state.projectFilter = button.dataset.filter;
  renderFilters();
  renderProjects();
});
loadProjects();

// 4. 입력값 → 검증 상태 → 필드별 에러 메시지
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

document.querySelector('#year').textContent = new Date().getFullYear();
