// ===== Estado =====
const S={w:70,wp:10,cl:'',favs:[],theme:'light',fs:16};
try{Object.assign(S,JSON.parse(localStorage.getItem('rxbolso')||'{}'))}catch(e){}
function save(){try{localStorage.setItem('rxbolso',JSON.stringify(S))}catch(e){}}
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1600)}
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const strip=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.trim()};

// ===== Módulos =====
const MODS=[
 {k:'home',n:'Início',ic:'⌂'},
 {k:'sala',n:'Sala vermelha',ic:'🚨',d:'Doses de emergência já calculadas pelo peso, adulto e criança, com diluição.',h:'Plantão'},
 {k:'pcr',n:'Cronômetro de PCR',ic:'⏱',d:'Ciclos de 2 min, adrenalina 3–5 min, choques e evolução pronta para copiar.'},
 {k:'ps',n:'Emergência',ic:'⚡',d:'Por cor de ficha: conduta, prescrição, exames, fluxograma e receita de alta.'},
 {k:'hosp',n:'Prescrições prontas',ic:'🏥',d:'Formato "1 amp + X mL AD": medicação rápida, internação, obstetrícia e receitas.'},
 {k:'meus',n:'Meus textos',ic:'📋',d:'Anamnese, evolução, condutas e receitas para copiar (adulto e criança).'},
 {k:'aih',n:'Procedimentos + CID',ic:'🧾',d:'Código do procedimento e CID compatíveis para a AIH, com busca e copiar.'},
 {k:'enf',n:'Enfermaria',ic:'🛏',d:'Evoluções, intercorrências e prescrição de internação com diluições.',h:'Internação'},
 {k:'uti',n:'UTI',ic:'❤',d:'Drogas vasoativas e sedação em mL/h, ventilação, choque e checklist diário.'},
 {k:'ped',n:'Pediatria',ic:'🧸',d:'Doses pelo peso em mg e mL: emergência, sedação, antibióticos, lactente e fórmulas.',h:'Pediatria'},
 {k:'atb',n:'Antimicrobianos',ic:'🦠',d:'Espectro, empírico por síndrome, multirresistentes e ajuste renal.',h:'Consulta rápida'},
 {k:'med',n:'Medicamentos',ic:'💊',d:'A–Z: dose EV com preparo, receita VO e ajuste pela TFG.'},
 {k:'ecg',n:'ECG na prática',ic:'〰',d:'Conferir o exame, ler em 7 passos, supra e equivalentes, arritmias com conduta.'},
 {k:'calc',n:'Calculadoras',ic:'∑',d:'Escores e fórmulas com busca e filtro por cenário.'},
 {k:'receita',n:'Montar receita',ic:'📝',d:'Junte itens de vários temas numa receita para copiar ou imprimir.',h:'Ferramentas'},
 {k:'fund',n:'Fundamentos',ic:'📐',d:'Estrutura da prescrição, receituário, soluções, gotejamento e conversões.'},
 {k:'notas',n:'Erros anotados',ic:'⚑',d:'O que você marcou como errado ou faltando nos temas.'},
 {k:'salvos',n:'Salvos',ic:'★',d:'Os temas que você marcou com estrela.'}
];
const TOPICMODS={meus:()=>MEUS,hosp:()=>HOSP,ecg:()=>ECG,ps:()=>PS,enf:()=>ENF,uti:()=>UTI,ped:()=>PED,atb:()=>ATB,fund:()=>FUND};
const FICHA={v:['Vermelha','d-v'],l:['Laranja','d-l'],a:['Amarela','d-a'],vd:['Verde','d-vd'],az:['Azul','d-az']};
let psFilter='todas';

function buildNav(){
  const cur=(location.hash.slice(1)||'home').split('/')[0];
  $('#nav').innerHTML=MODS.map((m,i)=>(m.h?`<div class="nav-h">${m.h}</div>`:'')+`<a href="#${m.k}" class="${cur==m.k?'on':''}"><span class="ic">${m.ic}</span>${m.n}</a>`).join('');
  if(typeof updRxBadge=='function')updRxBadge();
  if(typeof syncInputs=='function')syncInputs();
}

// ===== Render de tema =====
function arr(x,w){return typeof x==='function'?x(w):(x||[])}
function list(a,tag='ul'){return `<${tag}>`+a.map(i=>`<li>${i}</li>`).join('')+`</${tag}>`}
function flow(a){
  return '<div class="flow">'+a.map((s,i)=>{
    if(typeof s==='string')return `<div class="fstep"><div class="fnum">${i+1}</div><div class="fbox">${s}</div></div>`;
    return `<div class="fstep"><div class="fnum">${i+1}</div><div class="fbox"><div class="fq">${s.q}</div><div class="branches">${s.b.map(b=>`<div class="branch"><b>${b[0]}</b>${list(b.slice(1))}</div>`).join('')}</div></div></div>`;
  }).join('')+'</div>';
}
function table(t){return `<div class="tw"><table><tr>${t.h.map(x=>`<th>${x}</th>`).join('')}</tr>${t.r.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`}
function topicBody(tp,mod){
  const w=tp.p?S.wp:S.w;let h='';
  if(tp.intro)h+=`<p>${arr(tp.intro,w)}</p>`;
  if(tp.p)h+=`<div class="note" style="margin-top:0">Doses para <b>${fmt(S.wp)} kg</b> (peso da criança, no topo). Conferir dose máxima e apresentação disponível.</div>`;
  const rx=arr(tp.rx,w); if(rx.length)h+=`<div class="blk b-rx"><h4>℞ ${tp.rxT||'Prescrição'}<button class="copy" data-c>Copiar</button></h4>${list(rx,'ol')}</div>`;
  (tp.blocks||[]).forEach(b=>{const body=typeof b[1]=='function'?b[1](w):esc(b[1]);h+=`<div class="blk b-rx" style="background:var(--card)"><h4>📋 ${b[0]}<button class="copy" data-ct>Copiar</button></h4><pre class="mytxt">${body}</pre></div>`});
  const ex=arr(tp.ex,w); if(ex.length)h+=`<div class="blk b-ex"><h4>🧪 Exames a solicitar</h4>${list(ex)}</div>`;
  if(tp.html)h+=arr(tp.html,w);
  if(tp.tab)h+=table(arr(tp.tab,w));
  if(tp.fl)h+=`<div class="blk" style="background:var(--bg)"><h4>➜ Fluxograma</h4>${flow(arr(tp.fl,w))}</div>`;
  const alta=arr(tp.alta,w); if(alta.length)h+=`<div class="blk b-ok"><h4>🏠 Receita para casa<button class="copy" data-rxall>＋ tudo na receita</button><button class="copy" data-c style="margin-left:6px">Copiar</button></h4><ol>${alta.map(i=>`<li>${i} <button class="addrx" data-rx title="Adicionar à receita">＋</button></li>`).join('')}</ol></div>`;
  const fix=arr(tp.fix,w); if(fix.length)h+=`<div class="blk b-fx"><h4>📌 Para fixar</h4>${list(fix)}</div>`;
  const al=arr(tp.al,w); if(al.length)h+=`<div class="blk b-al"><h4>🚨 Não deixar passar</h4>${list(al)}</div>`;
  h+=topicFoot(tp,mod);
  return h;
}
function topicHTML(tp,mod){
  const key=mod+':'+tp.id, fav=S.favs.includes(key);
  const fx=(tp.f||[]).map(f=>`<i class="${FICHA[f][1]}" title="Ficha ${FICHA[f][0]}"></i>`).join('');
  return `<details class="topic" id="t-${mod}-${tp.id}" data-k="${key}"><summary><span class="arr">▸</span><span class="t">${tp.t}${fx?`<span class="fx">${fx}</span>`:''}</span><button class="star ${fav?'on':''}" data-fav="${key}" title="Salvar">${fav?'★':'☆'}</button></summary><div class="tb" data-lazy></div></details>`;
}
function hydrate(root){
  root.querySelectorAll('details.topic').forEach(d=>{
    const fill=()=>{const b=d.querySelector('.tb');if(b.hasAttribute('data-lazy')){const [m,id]=d.dataset.k.split(':');const tp=TOPICMODS[m]().find(x=>x.id==id);b.innerHTML=m=='meus'?meusBody(tp):topicBody(tp,m);b.removeAttribute('data-lazy');if(typeof onFill=='function')onFill(b)}};
    if(d.open)fill();
    d.addEventListener('toggle',()=>{if(d.open)fill()});
  });
}
function groups(items,mod,order){
  const g={};items.forEach(t=>{(g[t.g]=g[t.g]||[]).push(t)});
  const keys=order||Object.keys(g);
  return keys.filter(k=>g[k]).map(k=>`<h3 class="grp">${k}</h3>`+g[k].map(t=>topicHTML(t,mod)).join('')).join('');
}

// ===== Views =====
const V={};
V.home=()=>`
 <div class="hero"><span class="tag">Offline · conteúdo revisado dez/2026</span><h1>Prescrição de Bolso</h1>
 <p>Emergência, enfermaria, UTI e pediatria. O que prescrever, dose, via, diluição, exames e receita de alta, com as doses recalculadas pelo peso informado no topo.</p></div>
 <a class="tile" href="#sala" style="background:#b42318;color:#fff;border-color:#b42318;margin-bottom:12px;flex-direction:row;align-items:center;gap:14px"><span class="ic">🚨</span><span style="color:#fff"><b style="font-size:1.1rem">Sala vermelha</b><br>IOT, PCR, vasoativas, anafilaxia, convulsão e antídotos já calculados para ${fmt(S.w)} kg</span></a><h3 class="grp">Acesso rápido</h3><div class="chips">${[['#pcr','⏱ Cronômetro de PCR'],['#ps/sri','🫁 IOT adulto'],['#ped/h-iot','🧸 IOT criança'],['#ps/pcr','💔 PCR'],['#uti/vaso','💉 Vasoativas'],['#uti/sedo','😴 Sedação UTI'],['#ps/sepse','🦠 Sepse'],['#ps/anafilaxia','⚠️ Anafilaxia'],['#ps/ese','⚡ Convulsão'],['#ps/intox','☠️ Intoxicação'],['#ps/taqui','〰 Taquiarritmia'],['#ped/h-seringa','🧸 Seringa 24 mL'],['#meus/h-hv','🧸 Hidratação venosa'],['#ped/formulas','🍼 Fórmulas infantis'],['#hosp/m-iot','📋 IOT pronta'],['#aih','🧾 Procedimento + CID']].map(x=>`<a class="chip" href="${x[0]}">${x[1]}</a>`).join('')}</div><div class="grid">${MODS.slice(2).map(m=>`<a class="tile" href="#${m.k}"><span class="ic">${m.ic}</span><b>${m.n}</b><span>${m.d}</span><span style="margin-top:auto;font-weight:600;color:var(--pri2)">${countOf(m.k)}</span></a>`).join('')}</div>
 <h3 class="grp">Cor da ficha (Manchester)</h3>
 <div class="chips">${Object.entries(FICHA).map(([k,v])=>`<a class="chip" href="#ps" onclick="psFilter='${k}'"><span class="dot ${v[1]}"></span>${v[0]} · ${PS.filter(t=>t.f.includes(k)).length}</a>`).join('')}</div>
 <div class="note"><b>Uso responsável.</b> Material de apoio para médicos. Não substitui julgamento clínico, protocolo institucional nem bula. Doses de adulto com função renal e hepática normais, salvo indicação. Conferir alergias, gestação, interações, apresentação disponível no hospital e ajuste renal antes de prescrever.</div>
 <div class="foot">Valores em <span class="calc">amarelo</span> são calculados pelo peso; em <span class="calc cap">salmão</span>, a dose bateu no teto. Os dados (peso, ClCr, salvos e tema) ficam guardados só neste navegador.</div>`;
function countOf(k){
  if(TOPICMODS[k])return TOPICMODS[k]().length+' temas';
  if(k=='calc')return CALCS.length+' calculadoras';
  if(k=='med')return MEDS.length+' medicamentos';
  if(k=='salvos')return S.favs.length+' salvos';
  if(k=='receita')return (S.rx||[]).length+' itens';
  if(k=='sala')return 'adulto e criança';
  if(k=='meus')return MEUS.length+' blocos';
  if(k=='aih')return AIH.length+' procedimentos';
  if(k=='notas')return (S.notes||[]).length+' anotações';
  if(k=='pcr')return 'adulto e criança';
  return '';
}
V.ps=()=>{
  const items=psFilter=='todas'?PS:PS.filter(t=>t.f.includes(psFilter));
  const chips=[['todas','Todas',PS.length,'']].concat(Object.entries(FICHA).map(([k,v])=>[k,'Ficha '+v[0].toLowerCase(),PS.filter(t=>t.f.includes(k)).length,v[1]]));
  const hi=items.filter(t=>t.f.some(f=>['v','l','a'].includes(f)));
  const lo=items.filter(t=>!t.f.some(f=>['v','l','a'].includes(f)));
  return `<h2 class="sec">Emergência</h2><p class="lead">Escolha a cor da ficha. Cada tema traz prescrição no PS, exames, fluxograma e receita para casa. Peso atual: <b>${fmt(S.w)} kg</b>.</p>
  <div class="chips">${chips.map(c=>`<button class="chip ${psFilter==c[0]?'on':''}" data-ps="${c[0]}">${c[3]?`<span class="dot ${c[3]}"></span>`:''}${c[1]} ${c[2]}</button>`).join('')}</div>
  ${hi.length?`<h3 class="grp" style="font-size:.95rem;color:var(--ink)">Fichas vermelha, laranja e amarela — sala vermelha, observação e internação</h3>`+groups(hi,'ps',PS_ORDER):''}
  ${lo.length?`<h3 class="grp" style="font-size:.95rem;color:var(--ink);margin-top:30px">Fichas verde e azul — consultório do PS, alta com receita</h3>`+groups(lo,'ps',PS_ORDER):''}`;
};
V.enf=()=>`<h2 class="sec">Enfermaria</h2><p class="lead">Modelos de evolução e conduta, intercorrências e prescrições com diluição e tempo de infusão. Doses para <b>${fmt(S.w)} kg</b>${S.cl!==''?` e ClCr <b>${S.cl} mL/min</b>`:' — preencha o TFG no topo para ajustar enoxaparina e antibióticos'}.</p>`+groups(ENF,'enf');
V.uti=()=>`<h2 class="sec">UTI</h2><p class="lead">Droga, apresentação, diluição, dose e vazão em mL/h para <b>${fmt(S.w)} kg</b>. Confira a diluição padrão da sua instituição.</p>`+groups(UTI,'uti');
V.ped=()=>`<h2 class="sec">Pediatria</h2><p class="lead">Digite o peso da criança: as doses em destaque são recalculadas com o volume da apresentação e respeitando a dose máxima.</p>
 <div class="panel" style="padding:12px 16px"><span class="inline-in">Peso da criança <input type="number" id="pedW" value="${S.wp}" inputmode="decimal"> kg</span>
 <span class="inline-in">Sem balança? Idade <input type="number" id="pedAge" placeholder="anos" inputmode="decimal"> anos <select id="pedUnit"><option value="a">anos</option><option value="m">meses</option></select><button class="copy" id="pedEst">Estimar</button></span>
 <div id="pedEstOut" style="font-size:.88rem;color:var(--mut)"></div></div>`+groups(PED,'ped',['Fundamentos','Emergências','Sedação e analgesia','Prescrição hospitalar em mL','Respiratório','Febre e infecções','Recém-nascido e lactente','Rotina','Teste-se']);
V.atb=()=>`<h2 class="sec">Antimicrobianos</h2><p class="lead">O antibiótico certo cobre o germe provável, chega ao foco, na dose certa, pelo menor tempo eficaz. Doses de adulto; ajuste renal pelo ClCr do menu${S.cl!==''?` (<b>${S.cl} mL/min</b>)`:''}.</p>`+groups(ATB,'atb');
V.fund=()=>`<h2 class="sec">Fundamentos da prescrição</h2><p class="lead">Estrutura, receituário, cálculos, soluções e populações especiais.</p>`+groups(FUND,'fund');
V.salvos=()=>{
  const it=S.favs.map(k=>{const [m,id]=k.split(':');const tp=TOPICMODS[m]&&TOPICMODS[m]().find(x=>x.id==id);return tp?topicHTML(tp,m):''}).join('');
  return `<h2 class="sec">Salvos</h2><p class="lead">Toque na estrela ☆ de qualquer tema para guardá-lo aqui.</p>`+(it||'<p>Nada salvo ainda.</p>');
};

// Calculadoras
let calcF={cen:'Todas',esp:'Todas',q:''};
V.calc=(id)=>{
  if(id){const c=CALCS.find(x=>x.id==id);if(c)return calcPanel(c)}
  const esps=['Todas',...[...new Set(CALCS.map(c=>c.e))].sort()];
  const it=CALCS.filter(c=>(calcF.cen=='Todas'||c.tags.includes(calcF.cen))&&(calcF.esp=='Todas'||c.e==calcF.esp)&&(!calcF.q||norm(c.n+' '+c.d).includes(norm(calcF.q))));
  return `<h2 class="sec">Calculadoras e escores</h2><p class="lead">O peso do topo entra automaticamente nos campos de peso. ${it.length} de ${CALCS.length}.</p>
  <div class="chips">${['Todas','PS','Enfermaria','UTI','Pediatria'].map(c=>`<button class="chip ${calcF.cen==c?'on':''}" data-cen="${c}">${c}</button>`).join('')}</div>
  <div class="chips"><select id="espSel" class="chip">${esps.map(e=>`<option ${calcF.esp==e?'selected':''}>${e}</option>`).join('')}</select><input id="calcQ" class="chip" style="cursor:text;min-width:200px" placeholder="filtrar…" value="${esc(calcF.q)}"></div>
  <div class="calc-list">${it.map(c=>`<div class="ccard" data-calc="${c.id}"><b>${c.n}</b><small>${c.d}</small><div class="tags">${c.tags.map(t=>`<span class="tg">${t}</span>`).join('')}<span class="tg" style="background:var(--acc-soft);color:var(--acc)">${c.e}</span></div></div>`).join('')}</div>`;
};
function calcPanel(c){
  let h=`<button class="back" onclick="location.hash='#calc'">← Calculadoras</button><div class="panel" id="cp" data-id="${c.id}"><h3>${c.n}</h3><p class="lead" style="margin:0">${c.d}</p>`;
  if(c.fields)h+='<div class="fields">'+c.fields.map(f=>{
    const dv=f.id=='peso'?S.w:f.id=='pesoP'?S.wp:(f.id=='clcr'&&S.cl!==''?S.cl:(f.v??''));
    if(f.o)return `<div class="fld"><label>${f.l}</label><select data-f="${f.id}">${f.o.map(o=>`<option value="${o[1]}" ${o[1]==dv?'selected':''}>${o[0]}</option>`).join('')}</select></div>`;
    return `<div class="fld"><label>${f.l}${f.u?` (${f.u})`:''}</label><input type="number" step="any" inputmode="decimal" data-f="${f.id}" value="${dv}"></div>`;
  }).join('')+'</div>';
  if(c.items)h+='<div class="items">'+c.items.map((it,i)=>it.o?`<div class="isel"><span>${it.l}</span><select data-i="${i}">${it.o.map(o=>`<option value="${o[1]}">${o[0]}</option>`).join('')}</select></div>`:`<label class="item"><input type="checkbox" data-i="${i}"><span>${it.l}</span><span class="pt">${it.p>0?'+':''}${it.p}</span></label>`).join('')+'</div>';
  h+=`<div class="result" id="cres"></div>${c.ref?`<div class="b-src">${c.ref}</div>`:''}</div>`;
  return h;
}
function runCalc(){
  const p=$('#cp');if(!p)return;const c=CALCS.find(x=>x.id==p.dataset.id);
  const v={};p.querySelectorAll('[data-f]').forEach(e=>{v[e.dataset.f]=e.tagName=='SELECT'?(isNaN(+e.value)?e.value:+e.value):(e.value===''?NaN:+e.value)});
  let s=0;const sel=[];p.querySelectorAll('[data-i]').forEach(e=>{const it=c.items[+e.dataset.i];if(e.type=='checkbox'){if(e.checked){s+=it.p;sel.push(+e.dataset.i)}}else s+=+e.value});
  let out;try{out=c.items?c.r(s,sel,v):c.r(v)}catch(err){out='Preencha os campos.'}
  $('#cres').innerHTML=out;
}

// Medicamentos
let medQ='';
V.med=()=>{
  const it=MEDS.filter(m=>!medQ||norm(m.n+' '+m.c).includes(norm(medQ))).sort((a,b)=>a.n.localeCompare(b.n,'pt'));
  const letters=[...new Set(MEDS.map(m=>norm(m.n)[0].toUpperCase()))].sort();
  let last='';
  return `<h2 class="sec">Medicamentos de A a Z</h2><p class="lead">${MEDS.length} medicamentos. Dose EV com preparo, dose VO escrita como receita e ajuste pela função renal. Doses de adulto.</p>
  <div class="panel" style="padding:12px 16px"><span class="inline-in">ClCr / TFG <input type="number" id="medCl" value="${S.cl}" placeholder="—"> mL/min</span><a href="#calc/cg" class="copy" style="text-decoration:none">Calcular Cockcroft-Gault</a>
  <div style="font-size:.85rem;color:var(--mut);margin-top:4px">Com o clearance preenchido, a faixa do paciente fica destacada em cada medicamento.</div>
  <input id="medQ" class="chip" style="cursor:text;width:100%;margin-top:8px;border-radius:10px" placeholder="filtrar medicamento ou classe…" value="${esc(medQ)}"></div>
  <div class="az">${letters.map(l=>`<a href="javascript:void 0" data-l="${l}">${l}</a>`).join('')}</div>
  ${it.map(m=>{const L=norm(m.n)[0].toUpperCase();const hd=L!=last?`<h3 class="grp" id="L-${L}">${L}</h3>`:'';last=L;return hd+medHTML(m)}).join('')}`;
};
function medHTML(m){
  const cl=S.cl===''?null:+S.cl;
  let ren;
  if(Array.isArray(m.r))ren='<ul class="ren">'+m.r.map(b=>`<li class="${cl!==null&&cl>=b[0]&&cl<b[1]?'hit':''}">${b[1]>=999?'ClCr ≥ '+b[0]:b[0]==0?'ClCr < '+b[1]:'ClCr '+b[0]+'–'+(b[1]-1)}: ${b[2]}</li>`).join('')+'</ul>';
  else ren=m.r||'Sem ajuste.';
  return `<details class="topic"><summary><span class="arr">▸</span><span class="t">${m.n} <span class="med-cls">· ${m.c}</span></span></summary><div class="tb">
  ${m.ev?`<div class="blk b-rx"><h4>💉 EV / IM / SC</h4>${arr(m.ev,S.w)}</div>`:''}
  ${m.vo?`<div class="blk b-ok"><h4>🏠 VO / receita<button class="copy" data-rxmed="${esc(m.n)}">＋ Adicionar à receita</button></h4>${arr(m.vo,S.w)}</div>`:''}
  <div class="blk b-ex"><h4>🩺 Ajuste renal</h4>${ren}</div>
  ${m.o?`<div class="blk b-fx"><h4>📌 Atenção</h4>${m.o}</div>`:''}</div></details>`;
}

// ===== Router =====
function norm(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function route(){
  const [k,id]=(location.hash.slice(1)||'home').split('/');
  const fn=V[k]||V.home;
  const openIds=$$('details.topic[open]').map(d=>d.id);
  const sy=window.scrollY;
  $('#view').innerHTML=fn(id);
  buildNav();hydrate($('#view'));
  if(k=='calc'&&id)runCalc();
  if(id&&TOPICMODS[k]){const d=document.getElementById('t-'+k+'-'+id);if(d){d.open=true;setTimeout(()=>d.scrollIntoView({behavior:'smooth',block:'start'}),50)}}
  return {openIds,sy};
}
function rerender(){
  const openIds=$$('details.topic[open]').map(d=>d.id),sy=window.scrollY;
  const [k,id]=(location.hash.slice(1)||'home').split('/');
  $('#view').innerHTML=(V[k]||V.home)(id);buildNav();
  openIds.forEach(i=>{const d=document.getElementById(i);if(d)d.open=true});
  hydrate($('#view'));if(k=='calc'&&id)runCalc();
  window.scrollTo(0,sy);
}
window.addEventListener('hashchange',()=>{route();window.scrollTo(0,0);$('#side').classList.remove('open')});

// ===== Eventos =====
document.addEventListener('click',e=>{
  const t=e.target;
  if(t.matches('[data-fav]')){e.preventDefault();const k=t.dataset.fav;S.favs=S.favs.includes(k)?S.favs.filter(x=>x!=k):[...S.favs,k];save();t.classList.toggle('on');t.textContent=S.favs.includes(k)?'★':'☆';toast(S.favs.includes(k)?'Salvo':'Removido dos salvos');return}
  if(t.matches('[data-c]')){const b=t.closest('.blk');const txt=[...b.querySelectorAll('li')].map((li,i)=>{const k=li.cloneNode(true);k.querySelectorAll('button').forEach(x=>x.remove());return (i+1)+'. '+k.textContent.trim()}).join('\n');(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('Copiado'),()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Copiado')}catch(x){}ta.remove()});return}
  if(t.closest('[data-ps]')){psFilter=t.closest('[data-ps]').dataset.ps;rerender();return}
  if(t.closest('[data-cen]')){calcF.cen=t.closest('[data-cen]').dataset.cen;rerender();return}
  if(t.closest('[data-calc]')){location.hash='#calc/'+t.closest('[data-calc]').dataset.calc;return}
  if(t.matches('[data-l]')){const el=document.getElementById('L-'+t.dataset.l);if(el)el.scrollIntoView({behavior:'smooth'});return}
  if(t.id=='pedEst'){const a=+$('#pedAge').value,u=$('#pedUnit').value;if(!a&&a!==0)return;const r=estPeso(a,u);$('#pedEstOut').innerHTML=r.txt;if(r.kg){setW('wp',r.kg)}return}
  if(t.id=='menuBtn'){$('#side').classList.toggle('open');return}
  if(t.id=='btnTheme'){S.theme=S.theme=='dark'?'light':'dark';save();applyTheme();return}
  if(t.id=='btnFont'){S.fs=S.fs>=19?14:S.fs+1;save();applyTheme();toast('Letra '+S.fs+' px');return}
  if(!t.closest('.search'))$('#sres').style.display='none';
  if($('#side').classList.contains('open')&&!t.closest('#side'))$('#side').classList.remove('open');
});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.closest('#cp')){runCalc();return}
  if(t.id=='calcQ'){calcF.q=t.value;const pos=t.selectionStart;rerender();const n=$('#calcQ');n.focus();n.setSelectionRange(pos,pos);return}
  if(t.id=='medQ'){medQ=t.value;const pos=t.selectionStart;rerender();const n=$('#medQ');n.focus();n.setSelectionRange(pos,pos);return}
  if(t.id=='medCl'){S.cl=t.value;save();syncInputs();$$('.ren').forEach(()=>{});debounceRerender('#medCl');return}
  if(t.id=='pedW'){setW('wp',t.value,'#pedW');return}
  if(t.id=='inW2'){setW(mobKey(),t.value,'#inW2');return}
  if(t.id=='inW'){setW('w',t.value,'#'+t.id);return}
  if(t.id=='inWP'){setW('wp',t.value,'#inWP');return}
  if(t.id=='inCl'){S.cl=t.value;save();debounceRerender('#inCl');return}
  if(t.id=='q')doSearch(t.value);
});
document.addEventListener('change',e=>{if(e.target.id=='espSel'){calcF.esp=e.target.value;rerender()}});
let rrT;
function debounceRerender(focusSel){clearTimeout(rrT);rrT=setTimeout(()=>{const f=document.activeElement&&document.activeElement.id;rerender();syncInputs();if(focusSel){const n=$(focusSel);if(n&&f&&('#'+f)==focusSel){n.focus();const v=n.value;n.value='';n.value=v}}},350)}
function setW(k,val,focusSel){const n=parseFloat(String(val).replace(',','.'));if(!(n>0))return;S[k]=Math.round(n*10)/10;save();syncInputs(focusSel);debounceRerender(focusSel)}
function mobKey(){const k=(location.hash.slice(1)||'home').split('/')[0];return (k=='ped'||(k=='meus'&&typeof meusMode!='undefined'&&meusMode=='p'))?'wp':'w'}
function syncInputs(skip){[['#inW','w'],['#inW2',mobKey()],['#inWP','wp'],['#inCl','cl'],['#pedW','wp'],['#medCl','cl']].forEach(([s,k])=>{const e=$(s);if(e&&s!==skip&&document.activeElement!==e)e.value=S[k]})}
function applyTheme(){document.documentElement.dataset.theme=S.theme;document.documentElement.style.setProperty('--fs',S.fs+'px')}
function estPeso(a,u){
  const m=u=='m'?a:a*12, y=m/12;let kg;
  if(m<12)kg=0.5*m+4;else if(y<=5)kg=2*y+8;else if(y<=12)kg=3*y+7;else return {txt:'Acima de 12 anos: pese a criança ou use o peso referido.'};
  kg=Math.round(kg*10)/10;
  let txt=`Peso estimado (APLS): <b>${fmt(kg)} kg</b> — aplicado às doses.`;
  if(y>=1){const tc=y/4+3.5,ts=y/4+4;txt+=` · Tubo com cuff ${fmt(Math.round(tc*2)/2)} (sem cuff ${fmt(Math.round(ts*2)/2)}) · fixação ≈ ${fmt(Math.round(tc*3))} cm no lábio.`}
  return {kg,txt};
}

// ===== Busca =====
let IDX=null;
function buildIdx(){
  IDX=[];
  Object.entries(TOPICMODS).forEach(([m,f])=>f().forEach(t=>IDX.push({n:t.t,s:MODS.find(x=>x.k==m).n+(t.g?' · '+t.g:''),h:'#'+m+'/'+t.id,x:norm(t.t+' '+(t.kw||'')+' '+t.g)})));
  CALCS.forEach(c=>IDX.push({n:c.n,s:'Calculadora · '+c.e,h:'#calc/'+c.id,x:norm(c.n+' '+c.d)}));
  MEDS.forEach(m=>IDX.push({n:m.n,s:'Medicamento · '+m.c,h:'#med',x:norm(m.n+' '+m.c),med:m.n}));
}
function doSearchOld(q){
  if(!IDX)buildIdx();const r=$('#sres');q=norm(q.trim());
  if(q.length<2){r.style.display='none';return}
  const words=q.split(/\s+/);
  const res=IDX.filter(i=>words.every(w=>i.x.includes(w))).slice(0,25);
  r.innerHTML=res.length?res.map(i=>`<a href="${i.h}" ${i.med?`data-med="${esc(i.med)}"`:''}>${i.n}<br><small>${i.s}</small></a>`).join(''):'<a>Nada encontrado</a>';
  r.style.display='block';
}
$('#sres').addEventListener('click',e=>{const a=e.target.closest('a[data-med]');if(a){medQ=a.dataset.med;if(location.hash=='#med')rerender()}$('#sres').style.display='none';$('#q').value=''});
$('#q').addEventListener('keydown',e=>{if(e.key=='Enter'){const a=$('#sres a');if(a)a.click()}});


