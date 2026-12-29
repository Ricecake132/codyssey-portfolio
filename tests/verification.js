'use strict';
const preview = document.querySelector('#preview');
const results = document.querySelector('#results');
const mode = document.querySelector('#mode');
const run = document.querySelector('#run');
const base = new URL('../', location.href);
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const until = async (predicate, description, timeout=15000) => {
  const end = performance.now()+timeout;
  while (performance.now()<end) {
    if (predicate()) return;
    await wait(50);
  }
  throw new Error(description);
};
const assert = (condition, description) => { if (!condition) throw new Error(description); };
const record = (description, ok, detail='') => {
  const item = document.createElement('li');
  item.className = ok ? 'pass' : 'fail';
  item.textContent = (ok ? 'PASS · ' : 'FAIL · ')+description+(detail ? ' — '+detail : '');
  results.append(item);
};
const loadFrame = async testCase => {
  mode.textContent = testCase === 'live' ? '실제 모바일 화면 (390px)' : '테스트 응답 · '+testCase+' (운영 API와 분리)';
  if (testCase === 'live') {
    await new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(new Error('iframe load timeout')),20000);
      preview.addEventListener('load',()=>{clearTimeout(timeout);resolve();},{once:true});
      preview.removeAttribute('srcdoc');
      preview.src=new URL('index.html?verify='+Date.now(),base).href;
    });
    return {d:preview.contentDocument,w:preview.contentWindow};
  }
  const source = await fetch(new URL('index.html',base)).then(res=>{if(!res.ok)throw new Error('HTML '+res.status);return res.text();});
  const html = source.replace('<head>','<head><base href="'+base.href+'">').replace('<script defer src="js/app.js"></script>',(testCase==='live'?'':'<script src="tests/api-fixture.js?case='+testCase+'"></script>')+'<script defer src="js/app.js"></script>');
  // srcdoc retains the actual document layout; test fixture is only injected into this isolated frame.
  await new Promise((resolve,reject)=>{
    const timeout = setTimeout(()=>reject(new Error('iframe load timeout')),20000);
    preview.addEventListener('load',()=>{clearTimeout(timeout);resolve();},{once:true});
    preview.srcdoc=html;
  });
  return {d:preview.contentDocument,w:preview.contentWindow};
};
const q=(doc,selector)=>doc.querySelector(selector);
const viewProjects = ({d}) => q(d,'#projects').scrollIntoView({behavior:'instant'});
const setMode = async testCase => {
  const frame=await loadFrame(testCase);
  if(testCase!=='live') viewProjects(frame);
  return frame;
};
document.querySelectorAll('[data-case]').forEach(button=>button.addEventListener('click',async()=>{try{await setMode(button.dataset.case);}catch(error){record('화면 열기',false,error.message);}}));
run.addEventListener('click',async()=>{
  run.disabled=true;results.replaceChildren();
  try{
    const frame=await loadFrame('live');const {d,w}=frame;
    const menu=q(d,'#menu-toggle'),links=q(d,'#nav-links');
    assert(w.innerWidth<768&&w.getComputedStyle(menu).display!=='none','모바일 메뉴가 보이지 않음');
    menu.click();assert(links.classList.contains('active')&&menu.getAttribute('aria-expanded')==='true','메뉴 열기 실패');
    menu.click();assert(!links.classList.contains('active')&&menu.getAttribute('aria-expanded')==='false','메뉴 닫기 실패');
    record('390px 모바일 햄버거 열기·닫기',true);
    // Mark the navigation event and wait for smooth scrolling to complete.
    menu.click();q(d,'#nav-links a[href="#contact"]').click();
    await until(()=>w.scrollY>=300&&q(d,'#scroll-top').classList.contains('visible'),'상단 버튼 미표시');
    assert(!links.classList.contains('active'),'링크 클릭 후 메뉴 닫기 실패');
    assert(q(d,'#site-header').classList.contains('scrolled'),'헤더 스타일 변경 실패');
    await until(()=>Math.abs(q(d,'#contact').getBoundingClientRect().top)<180,'앵커 이동 실패');
    q(d,'#scroll-top').click();await until(()=>w.scrollY<10,'상단 이동 실패');
    record('앵커·상단 버튼·헤더 스타일 변경',true);
  }catch(e){record('모바일 인터랙션',false,e.message);}
  try{
    const frame=await setMode('loading');assert(q(frame.d,'#project-status').textContent.includes('불러오는 중'),'로딩 표시 없음');record('API 요청 중 로딩 안내',true);
  }catch(e){record('API 로딩',false,e.message);}
  try{
    const frame=await setMode('error');const {d}=frame;
    await until(()=>Boolean(q(d,'.retry-button')),'재시도 버튼 없음');
    assert(q(d,'#project-status').textContent.includes('프로젝트를 불러올 수 없습니다'),'403 오류 안내 없음');record('API 403 레이트 리밋 오류 표시',true);
    q(d,'.retry-button').click();await until(()=>q(d,'#project-status').textContent.includes('표시할 프로젝트가 없습니다'),'재시도 뒤 빈 응답 처리 실패');record('재시도 및 빈 응답 표시',true);
  }catch(e){record('API 오류/재시도/빈 응답',false,e.message);}
  try{
    const frame=await setMode('empty');await until(()=>q(frame.d,'#project-status').textContent.includes('표시할 프로젝트가 없습니다'),'빈 응답 문구 없음');record('API 빈 배열 단독 처리',true);
  }catch(e){record('API 빈 응답',false,e.message);}
  run.disabled=false;
});
