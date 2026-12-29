'use strict';
// 테스트 페이지에서만 사용. 본체 index.html에는 연결되지 않음.
const fixtureCase = new URL(document.currentScript.src).searchParams.get('case');
const originalFetch = window.fetch.bind(window);
let apiCalls = 0;
window.fetch = async (resource, options) => {
  const url = typeof resource === 'string' ? resource : resource.url;
  if (!url.startsWith('https://api.github.com/users/Ricecake132/repos')) return originalFetch(resource, options);
  apiCalls++;
  if (fixtureCase === 'loading') await new Promise(resolve => setTimeout(resolve, 8000));
  if (fixtureCase === 'error' && apiCalls === 1) return new Response(JSON.stringify({message:'Rate limit test'}), {status:403,headers:{'Content-Type':'application/json'}});
  return new Response('[]',{status:200,headers:{'Content-Type':'application/json'}});
};