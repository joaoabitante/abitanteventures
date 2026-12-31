import { createHash } from 'node:crypto';
import { appendFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright-core';

const config = JSON.parse(process.env.PUBLIC_SITE_CHECKS_V2 || '[]');
delete process.env.PUBLIC_SITE_CHECKS_V2;
if (config.length !== 21 || new Set(config.map(t=>t.host)).size !== 21 ||
    config.some(t => !/^[a-z0-9.-]+$/.test(t.host)) ||
    config.filter(t=>t.notice).length !== 1) throw Error('Configuração inválida');

const browser = await chromium.launch({channel:'chrome', env: {
  HOME:process.env.HOME, PATH:process.env.PATH, TEMP:process.env.TEMP,
  SystemRoot:process.env.SystemRoot, TMPDIR:process.env.TMPDIR
}});
async function test(target) {
  const origin = 'https://' + target.host;
  const ctx = await browser.newContext({serviceWorkers:'block',acceptDownloads:false,
      viewport:{width:target.menu?390:1366,height:844}});
  try {
    if (target.notice) {
      const res = await ctx.request.get(origin+'/',{maxRedirects:0,timeout:15000});
      if(res.status()!==200) return 'HTTP '+res.status();
      const digest = createHash('sha256').update(await res.body()).digest('hex');
      return digest===target.notice ? 'OK' : 'Conteúdo alterado';
    }
    await ctx.routeWebSocket('**/*',ws=>ws.close());
    await ctx.route('**/*',async route=>{
      const req=route.request(), url=new URL(req.url());
      const asset=['script','stylesheet','font'].includes(req.resourceType()) ||
          /\.(wasm|data)$/.test(url.pathname);
      if(req.method()!=='GET' || url.origin!==origin ||
         !(asset || (req.resourceType()==='document' && url.pathname==='/')))
        return route.abort();
      // Leituras feitas pelo navegador.
      return route.continue();
    });
    const page=await ctx.newPage();
    page.setDefaultTimeout(5000);
    const res=await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:30000});
    if(!res) return 'Sem resposta';
    if(res.status()===403 && target.warnOnDenied) {
      // Apenas categorias fixas. Não publicar cabeçalhos, identificadores ou HTML.
      const h=res.headers();
      const category=h['cf-mitigated']==='challenge' ? 'desafio Cloudflare'
        : h['x-vercel-mitigated']==='challenge' ? 'desafio Vercel'
        : h['x-vercel-id'] ? 'resposta com identificador Vercel'
        : h['cf-ray'] ? 'via Cloudflare, origem da recusa indeterminada'
        : 'origem da recusa indeterminada';
      console.log('Diagnóstico P'+String(config.indexOf(target)+1).padStart(2,'0')+' - '+category);
    }
    if(new URL(page.url()).origin !== origin) return 'Redirecionamento externo';
    if(res.status()!==200) return 'HTTP '+res.status();
    await page.waitForFunction(()=>document.body?.innerText.trim().length>=50,null,{timeout:7000}).catch(()=>{});
    const title=(await page.title()).trim().toLowerCase();
    const body=page.locator('body');
    const content=(await body.innerText()).trim().toLowerCase();
    if(!title || /fora do ar|indisponível|manutenção|just a moment|access denied/.test(title))
      return 'Título inesperado';
    if(content.length<50 || !await body.isVisible()) return 'Conteúdo insuficiente';
    if(target.title && !(title===target.title || title.startsWith(target.title+' '))) return 'Título inesperado';
    if(target.words && !target.words.some(word=>content.includes(word))) return 'Conteúdo inesperado';
    if(target.menu){
      const button=page.locator('#menu-toggle');
      await button.click();
      if(!await page.locator('#navlinks').isVisible()) return 'Menu indisponível';
      await page.keyboard.press('Escape');
      if(await button.getAttribute('aria-expanded')!=='false') return 'Menu não fechou';
    }
    return 'OK';
  } finally { await ctx.close(); }
}
const results=[];
let cursor=0;
async function worker(){
  while(cursor<config.length){
    const index=cursor++, target=config[index];
    let state='Inconclusivo';
    for(let attempt=0;attempt<2;attempt++){
      try { state=await test(target); } catch { state='Leitura inconclusiva'; }
      if(state==='OK'||target.notice||state==='HTTP 403') break;
      if(!attempt) await delay(3000);
    }
    results[index]=state;
  }
}
try { await Promise.all(Array.from({length:4},worker)); }
finally { await browser.close(); }
const lines=results.map((state,i)=>'P'+String(i+1).padStart(2,'0')+' | '+state);
const summary=['Projeto | Verificação','--- | ---',...lines].join('\n')+'\n';
console.log(summary);
if(process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY,summary);
let failed = results.length !== config.length;
for (const [i,state] of results.entries()) {
  if (state === 'OK') continue;
  if (state === 'HTTP 403' && config[i].warnOnDenied === true && !config[i].notice) {
    console.log('::warning::P'+String(i+1).padStart(2,'0')+' acesso recusado (HTTP 403). Disponibilidade inconclusiva.');
  } else {
    failed = true;
  }
}
if (failed) process.exitCode=1;
