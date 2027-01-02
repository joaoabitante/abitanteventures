"use strict";
const road=[{"y":"2027","t":"Construir","h":"Primeiro produto comercial","d":"Preservar a carreira CLT e transformar competências e ativos existentes em uma solução comercial validada.","m":["Definir um problema de mercado e conversar com potenciais clientes.","Lançar pelo menos um produto próprio e buscar clientes pagantes.","Unificar a comunicação no Autista Empreende TV.","Documentar resultados, custos e aprendizados."]},{"y":"2028","t":"Consolidar","h":"Receitas próprias recorrentes","d":"Aprimorar produtos, processos e distribuição com base em evidências de uso.","m":["Consolidar uma carteira de clientes e receitas recorrentes.","Aprofundar competências de engenharia de IA, segurança e qualidade.","Iniciar experiências de formação de pessoas autistas."]},{"y":"2029","t":"Expandir","h":"Diversificação e escala","d":"Ampliar os negócios que demonstraram utilidade e sustentabilidade, sem perder o foco.","m":["Expandir canais de distribuição e parcerias.","Validar oportunidades internacionais.","Reduzir a dependência de uma única fonte de renda."]},{"y":"2030","t":"Escolher","h":"Autonomia e impacto","d":"Ter alternativas profissionais e econômicas suficientes para escolher o próprio caminho, incluindo permanecer no CLT se fizer sentido.","m":["Avaliar sustentabilidade financeira e riscos.","Consolidar patrimônio tecnológico e propriedade intelectual.","Gerar oportunidades para outros empreendedores e profissionais autistas."]}];
const list=document.getElementById("project-list");
function chooseInterest(v){document.getElementById("interest").value=v;document.getElementById("interest").focus({preventScroll:true});document.getElementById("interest").scrollIntoView({block:"center"});}
const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...list.children];
const search = document.getElementById('project-search');
const clearSearch = document.getElementById('reset-projects');
const expand = document.getElementById('expand-projects');
const count = document.getElementById('project-count');
const fold = 6;
let category = 'todos';
let expanded = false;
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const descriptions = cards.map(card=>normalize(card.textContent+' '+card.dataset.category));

function updateCatalog(){
  const terms = normalize(search.value.trim()).split(/\s+/);
  const matched = cards.filter((card,i) =>
    (category==='todos'||category===card.dataset.category) && terms.every(term=>descriptions[i].includes(term)));
  const filtered = category!=='todos'||!!search.value.trim();
  const visible = expanded||filtered ? matched : matched.slice(0,fold);
  cards.forEach(card=>{card.hidden=!visible.includes(card)});
  filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter===category)));
  count.textContent = !matched.length ? 'Nenhum projeto encontrado. Tente outro termo ou limpe os filtros.' :
    (visible.length===matched.length ? matched.length : visible.length+' de '+matched.length)+(matched.length===1?' projeto':' projetos');
  clearSearch.hidden=!filtered;
  expand.hidden=filtered||matched.length<=fold;
  expand.textContent=expanded?'Mostrar menos ↑':'Ver todos os '+cards.length+' projetos ↓';
  expand.setAttribute('aria-expanded',String(expanded));
}
function chooseCategory(value){
  category=value;
  expanded=false;
  updateCatalog();
}
filters.forEach(btn=>btn.addEventListener('click',()=>chooseCategory(btn.dataset.filter)));
search.addEventListener('input',()=>{expanded=false;updateCatalog()});
clearSearch.addEventListener('click',()=>{search.value='';chooseCategory('todos');search.focus()});
expand.addEventListener('click',()=>{
  expanded=!expanded;
  updateCatalog();
  if(expanded)cards[fold].querySelector('a,button')?.focus();
  else search.focus();
});
function showLinkedProject(){
  const card=cards.find(item=>'#'+item.id===location.hash);
  if(!card)return;
  search.value='';
  category='todos';
  expanded=true;
  updateCatalog();
  card.scrollIntoView({block:'center'});
}
window.addEventListener('hashchange',showLinkedProject);
updateCatalog();
showLinkedProject();
document.querySelectorAll(".service-select").forEach(b=>b.addEventListener("click",()=>chooseInterest(b.dataset.interest)));
const compactNav=matchMedia("(max-width: 850px)");
const tabs=document.getElementById("year-tabs"),panel=document.getElementById("year-panel");
function selectYear(i,focus=false){const r=road[i];[...tabs.children].forEach((b,j)=>{b.setAttribute("aria-selected",String(i===j));b.tabIndex=i===j?0:-1});panel.setAttribute("aria-labelledby","tab-"+r.y);panel.replaceChildren();let info=document.createElement("div"),label=document.createElement("span"),h=document.createElement("h3"),p=document.createElement("p");label.className="eyebrow";label.textContent="META "+r.y;h.textContent=r.h;p.textContent=r.d;info.append(label,h,p);const ul=document.createElement("ul");ul.className="milestones";r.m.forEach(m=>{const li=document.createElement("li");li.textContent=m;ul.append(li)});panel.append(info,ul);if(focus)tabs.children[i].focus()}
road.forEach((r,i)=>{const b=document.createElement("button");b.role="tab";b.id="tab-"+r.y;b.setAttribute("aria-controls","year-panel");const year=document.createElement("strong"),label=document.createElement("span");year.textContent=r.y;label.textContent=r.t;b.append(year,label);b.addEventListener("click",()=>selectYear(i));b.addEventListener("keydown",e=>{let j;if(e.key==="ArrowRight")j=(i+1)%road.length;else if(e.key==="ArrowLeft")j=(i-1+road.length)%road.length;else if(e.key==="Home")j=0;else if(e.key==="End")j=road.length-1;else return;e.preventDefault();selectYear(j,true)});tabs.append(b)});selectYear(0);
const menu = document.getElementById("menu-toggle");
const nav = document.getElementById("navlinks");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.firstElementChild.textContent = open ? "Fechar" : "Menu";
  menu.lastElementChild.textContent = open ? "×" : "☰";
  if (open) nav.scrollTop = 0;
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
function dismissOutside(event) {
  if (nav.classList.contains("open") && !nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
}
document.addEventListener("click", dismissOutside);
document.addEventListener("focusin", dismissOutside);
compactNav.addEventListener("change", () => setMenu(false));
document.getElementById("brief-form").addEventListener("submit",e=>{e.preventDefault();const name=document.getElementById("name").value.trim(),interest=document.getElementById("interest").value,msg=document.getElementById("message").value.trim();if(!name||!msg){document.getElementById(!name?"name":"message").focus();document.getElementById("form-status").textContent="Preencha o nome e o desafio.";return}const subject=encodeURIComponent("Contato pelo portfólio — "+interest),body=encodeURIComponent("Olá João,\n\nMeu nome/empresa: "+name+"\nInteresse: "+interest+"\n\n"+msg+"\n\nObrigado!");document.getElementById("form-status").textContent="Se o aplicativo de e-mail não abrir, utilize o endereço exibido no link E-mail.";location.href="mailto:joao.abitante.contabeis@gmail.com?subject="+subject+"&body="+body});
