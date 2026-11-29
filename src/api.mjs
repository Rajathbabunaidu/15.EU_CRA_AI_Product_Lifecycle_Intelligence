export const CATEGORIES = ['IPDU', 'CDU', 'GATEWAY'];
export const SECTIONS = ['clustering', 'recommendations', 'lifecycle', 'explainability', 'regulatory'];
export function validateBase(value) {
  const u = new URL(String(value).trim());
  if (u.protocol !== 'http:' || !['127.0.0.1','localhost'].includes(u.hostname) || u.port !== '8000' || u.username || u.password || u.search || u.hash || u.pathname.replace(/\/$/, '') !== '/api/v1') throw new Error('Use only http://127.0.0.1:8000/api/v1 or localhost on port 8000.');
  return u.origin + '/api/v1';
}
export function jobId(value) {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)) throw new Error('Invalid job identifier');
  return value;
}
export function validateSynthetic(value) {
  if (value?.dataset_kind !== 'SYNTHETIC' || value?.production_approved !== false) throw new Error('Unexpected dataset or release status. Results rejected.');
  return value;
}
export function createApi(base, token, fetcher = globalThis.fetch) {
  const url = validateBase(base);
  if (typeof token !== 'string' || token.trim().length < 32 || /\s/.test(token.trim())) throw new Error('Enter your local development token.');
  async function request(path, method = 'GET', signal) {
    let response;
    try { response = await fetcher(url + path, {method, headers:{Authorization:`Bearer ${token.trim()}`,Accept:'application/json'},signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'}); }
    catch(e) { if(e.name==='AbortError') throw e; throw new Error('Cannot reach local API. Check server, exact CORS origin and browser local-network permission.'); }
    if(!response.ok) throw new Error(({401:'Invalid or expired local token.',404:'Requested job or result not found.',409:'A job is running or results are not ready.',429:'Local job limit reached (16).',422:'Invalid request.'})[response.status] || `API returned HTTP ${response.status}`);
    return response.json();
  }
  return {
    health: s => request('/core/health','GET',s),
    capabilities: s => request('/core/capabilities','GET',s),
    categories: s => request('/psli/categories','GET',s),
    features: s => request('/psli/features','GET',s),
    jobs: s => request('/core/jobs','GET',s),
    start: async s => validateSynthetic(await request('/psli/analysis/demo','POST',s)),
    job: async (id,s) => validateSynthetic(await request('/core/jobs/'+jobId(id),'GET',s)),
    summary: async (id,s) => validateSynthetic(await request('/psli/analysis/'+jobId(id)+'/summary','GET',s)),
    section: async (id,c,section,s) => {
      if(!CATEGORIES.includes(c)||!SECTIONS.includes(section)) throw new Error('Invalid analysis section');
      const result=validateSynthetic(await request(`/psli/analysis/${jobId(id)}/${c}/${section}`,'GET',s));
      if(result.category!==c || result.section!==section || result.job_id!==id) throw new Error('Analysis response mismatch');
      return result.data;
    }
  };
}
export const pct = n => typeof n==='number'&&Number.isFinite(n) ? `${(100*n).toFixed(1)}%` : '—';
export const num = n => typeof n==='number'&&Number.isFinite(n) ? n.toFixed(3) : '—';
export const display = x => x == null ? '—' : Array.isArray(x) ? x.join(', ') : typeof x==='object' ? JSON.stringify(x) : typeof x==='boolean' ? (x?'Yes':'No') : String(x);
export function scatter(clustering) {
  const xy=clustering?.pca?.coordinates;
  if(!Array.isArray(xy)||!xy.length||!xy.every(p=>Array.isArray(p)&&p.length&&p.every(Number.isFinite))) return [];
  const labels=clustering.highest_gower_silhouette_candidate?.labels || [];
  const xs=xy.map(p=>p[0]),ys=xy.map(p=>p[1]??0);
  const scale=(x,arr)=>Math.max(...arr)===Math.min(...arr)?0.5:(x-Math.min(...arr))/(Math.max(...arr)-Math.min(...arr));
  return xy.map((p,i)=>({x:35+scale(xs[i],xs)*530,y:220-scale(ys[i],ys)*190,label:labels[i]??-1,reference:clustering.product_references?.[i]??String(i)}));
}
