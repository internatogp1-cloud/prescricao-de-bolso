/* ================= Conferência de doses, sumário nos temas, o que mudou, lembrete de backup ================= */
ICP.conferir='M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11';
ICP.versoes='M12 8v4l3 3M3.05 11a9 9 0 1 1 .5 4M3 4v5h5';
MODS.splice(MODS.findIndex(m=>m.k=='notas'),0,{k:'conferir',n:'Conferência de doses',ic:svi('conferir'),d:'Lista dos temas com doses críticas para você conferir com o protocolo do seu serviço.'});
MODS.splice(MODS.findIndex(m=>m.k=='dados')+1,0,{k:'versoes',n:'O que mudou no site',ic:svi('versoes'),d:'Histórico das atualizações.'});
S.chk=S.chk||{};

/* ---------- 1. Conferência de doses críticas ---------- */
const CHK=[
['Adulto — emergência',[['sala','Sala vermelha (IOT, PCR, vasoativas, antídotos)'],['ps:sri','Sequência rápida de intubação'],['ps:pcr','PCR'],['ps:anafilaxia','Anafilaxia'],['ps:ese','Crise convulsiva / estado de mal'],['ps:hiperK','Hipercalemia'],['ps:cad','Cetoacidose diabética'],['ps:sepse','Sepse e choque séptico'],['ps:taqui','Taquiarritmias'],['ps:brady','Bradicardia'],['ps:sca','Síndrome coronariana aguda (trombólise)'],['ps:avci','AVC isquêmico (trombólise)'],['ps:tep','TEP e TVP'],['ps:intox','Intoxicações e antídotos'],['ps:proc-local','Anestesia local: dose máxima']]],
['Adulto — UTI e prescrições prontas',[['uti:vaso','Drogas vasoativas'],['uti:sedo','Sedoanalgesia contínua'],['uti:dil','Diluições de urgência'],['uti:drogas-uti','Doses de bolus na UTI'],['uti:insEV','Insulina EV contínua'],['uti:antic','Anticoagulação plena e reversão'],['uti:tepalto','TEP de alto risco'],['hosp:m-iot','IOT pronta (hospital)'],['hosp:bic','Bombas de infusão (hospital)']]],
['Pediatria',[['ped:h-doses','Doses de urgência em mL'],['ped:h-iot','IOT na criança'],['ped:h-rcp','PCR e glicose'],['ped:parada','Ficha de parada'],['ped:dilped','Diluições de urgência'],['ped:h-seringa','Seringa de 24 mL'],['ped:sedproc','Sedação para procedimento'],['ped:convped','Crise convulsiva'],['ped:anafped','Anafilaxia'],['ped:sepseped','Sepse'],['ped:cadped','Cetoacidose (36 h)'],['ped:liq','Líquidos e manutenção'],['meus:h-hv','Hidratação venosa (seu texto)'],['ped:asmaped','Crise de asma'],['ped:crupe','Crupe'],['ped:h-atbev','Antibióticos EV pelo peso'],['ped:h-neo','Gentamicina no RN'],['med','Medicamentos A–Z: blocos "🧸 Criança"']]]];
function chkHref(k){return k.includes(':')?'#'+k.replace(':','/'):'#'+k}
V.conferir=()=>{const all=CHK.flatMap(g=>g[1]);const done=all.filter(x=>S.chk[x[0]]).length;const pct=Math.round(done*100/all.length);
 return `<h2 class="sec">Conferência de doses</h2><p class="lead">Os temas com doses que, se erradas, causam dano. Abra cada um, confira com o protocolo do seu serviço e a bula, e marque como conferido. Achou algo diferente? Use <b>⚑ Anotar erro</b> no rodapé do tema e me mande a lista em <a href="#notas">Erros anotados</a>.</p>
 <div class="panel" style="padding:12px 16px"><b>${done} de ${all.length} conferidos</b><div style="height:10px;background:var(--line);border-radius:99px;margin-top:8px;overflow:hidden"><div style="height:100%;width:${pct}%;background:var(--pri);border-radius:99px"></div></div>
 <small>Os temas são conferidos com o peso que está no topo (🧍 ${fmt(S.w)} kg · 🧸 ${fmt(S.wp)} kg). Vale olhar com um peso de criança pequena também (ex.: 3 kg e 10 kg).</small></div>`+
 CHK.map(g=>`<h3 class="grp">${g[0]}</h3>`+g[1].map(([k,t])=>`<label class="item" style="display:flex;align-items:center;gap:10px;background:var(--card);border-radius:14px;padding:10px 14px;margin:6px 0;box-shadow:var(--sh)"><input type="checkbox" data-chk="${k}" ${S.chk[k]?'checked':''} style="width:20px;height:20px"><span style="flex:1"><a href="${chkHref(k)}">${t}</a>${S.chk[k]?`<br><small style="color:var(--mut)">conferido em ${S.chk[k]}</small>`:''}</span></label>`).join('')).join('')+
 `<div class="mtools" style="margin-top:12px"><button class="copy" data-chkreset>Desmarcar tudo</button></div>`};
document.addEventListener('change',e=>{const t=e.target;if(!t.matches('[data-chk]'))return;const k=t.dataset.chk;if(t.checked)S.chk[k]=new Date().toLocaleDateString('pt-BR');else delete S.chk[k];save();rerender()});
document.addEventListener('click',e=>{if(e.target.matches('[data-chkreset]')&&confirm('Desmarcar todos os temas conferidos?')){S.chk={};save();rerender()}});

/* ---------- 2. Sumário dentro do tema ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.tidx{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px;padding:10px 0 4px;position:sticky;top:0}
.tidx button{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:999px;padding:5px 11px;font:inherit;font-size:.78rem;cursor:pointer;min-height:32px}
.tidx button:hover{background:var(--pri-soft)}
.bkrem{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:var(--acc-soft);border-radius:14px;padding:10px 14px;margin:0 0 12px;font-size:.9rem}
.newv{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:var(--pri-soft);border-radius:14px;padding:10px 14px;margin:0 0 12px;font-size:.9rem}
.vlog h3{margin:18px 0 6px}.vlog ul{margin:0;padding-left:20px}.vlog li{margin:3px 0}
</style>`);
function tidxBuild(d){const tb=d.querySelector('.tb');if(!tb||tb.querySelector('.tidx'))return;
 const bl=[...tb.querySelectorAll(':scope > .blk, :scope > details.cemb')].filter(b=>b.querySelector('h4,summary'));if(bl.length<4)return;
 const lab=b=>{const h=(b.querySelector(':scope > h4')||b.querySelector(':scope > summary'));if(!h)return '';const c=h.cloneNode(true);c.querySelectorAll('button,.edtag').forEach(x=>x.remove());return c.textContent.replace(/[▾]/g,'').replace('Calcular aqui: ','').trim()};
 const items=bl.map((b,i)=>{b.dataset.ti=i;let t=lab(b);if(t.length>28)t=t.slice(0,26)+'…';return t?`<button data-tgo="${i}">${esc(t)}</button>`:''}).join('');
 tb.insertAdjacentHTML('afterbegin',`<div class="tidx">${items}</div>`)}
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('details.topic')&&d.open)setTimeout(()=>tidxBuild(d),30)},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-tgo]');if(!b)return;const tb=b.closest('.tb');const el=tb&&tb.querySelector(`[data-ti="${b.dataset.tgo}"]`);if(!el)return;
 if(el.tagName=='DETAILS')el.open=true;const y=el.getBoundingClientRect().top+scrollY-(matchMedia('(max-width:900px)').matches?130:90);scrollTo({top:y,behavior:'smooth'})});

/* ---------- 3. O que mudou no site ---------- */
const VLOG=[
['dez/2026 · versão atual',['Cefdinir (Tercen/Terza) nas receitas de criança (otite, amigdalite, sinusite, impetigo) e no A–Z','Orientação de armazenamento dos antibióticos em suspensão nas receitas de criança','Nomes comerciais nos medicamentos (e a busca acha pelo nome comercial)','Receitas para casa prontas no formato de receita (USO ORAL, quantidade, posologia e orientações), com alternativas em blocos separados — 39 temas','Orientações de alta viraram um tema próprio no Meus textos, junto das receitas (com febre na criança e uso de antibiótico)','Ícones de traço também nos títulos dos blocos; no computador, o início não repete mais o menu em cartões (no celular, cartões menores em 2 colunas)','Conferência de doses: lista dos temas críticos para conferir e marcar','Sumário clicável no topo dos temas longos','Esta página e o lembrete de backup','Doses repetidas revisadas entre as abas: sedação contínua e adrenalina contínua da Sala vermelha iguais às da UTI; diluições de cetamina e fentanil na pediatria iguais às do hospital (1 + 4); gluconato de cálcio na criança 60–100 mg/kg em todas as tabelas; adrenalina NBZ no crupe com o máximo do protocolo do hospital']],
['dez/2026 · versão 37',['Ícones de traço, barra fixa embaixo no celular, cor da ficha na borda dos temas','Acesso rápido editável e menu lateral retrátil no computador']],
['dez/2026 · versões 32–36',['Visual verde-água e modo escuro novo','Backup dos meus dados','Gestação e amamentação nos 184 remédios; dose de criança em 65','Gotejamento, documentos e termos, calculadora dentro do tema']],
['dez/2026 · versões 26–31',['Meus textos: editar, criar, campos para preencher, ♀/♂, checagem de TFG, favoritos, organização por sistema e filtro','Cronômetro de PCR, conversor de infusão, anotar erro, recentes, busca inteligente','Gestante com queixa clínica, procedimentos, ortopedia; revisão dos remédios e calculadoras','Novo endereço: meuplantaozinho.github.io']]];
V.versoes=()=>{S.seenVer=APPVER;save();return `<h2 class="sec">O que mudou no site</h2><p class="lead">Versão atual: <b>${APPVER}</b>.</p><div class="panel vlog">${VLOG.map(v=>`<h3>${v[0]}</h3><ul>${v[1].map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}</div>`};

/* ---------- 4. Lembrete de backup e aviso de novidade ---------- */
function bkHash(){const o={f:S.favs,mt:S.mt,mc:S.mc,n:S.notes,q:S.quick,m:S.medico,c:S.crm,k:S.chk};const s=JSON.stringify(o);let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return String(h)}
function bkHasData(){return (S.favs||[]).length+Object.keys(S.mt||{}).length+(S.mc||[]).length+(S.notes||[]).length+(Array.isArray(S.quick)?1:0)+Object.keys(S.chk||{}).length>0}
document.addEventListener('click',e=>{if(e.target.closest('[data-bkcopy],[data-bkfile]')){S.bkHash=bkHash();S.bkSnooze=0;save()}
 if(e.target.closest('[data-bklater]')){S.bkSnooze=Date.now()+3*864e5;save();rerender()}
 if(e.target.closest('[data-newok]')){S.seenVer=APPVER;save();rerender()}},true);
const _VhomeF=V.home;
V.home=(...a)=>{let h=_VhomeF(...a);let top='';
 if(bkHasData()&&S.bkHash!==bkHash()&&!(S.bkSnooze>Date.now()))top+=`<div class="bkrem">💾 <span style="flex:1">Suas mudanças ainda não têm backup.</span><a class="chip on" href="#dados">Fazer backup</a><button class="chip" data-bklater>Depois</button></div>`;
 if(S.seenVer&&S.seenVer!==APPVER)top+=`<div class="newv">🆕 <span style="flex:1">Site atualizado (versão ${APPVER}).</span><a class="chip on" href="#versoes">Ver o que mudou</a><button class="chip" data-newok>Ok</button></div>`;
 if(!S.seenVer){S.seenVer=APPVER;save()}
 return top+h};
buildNav();

/* ---------- 5. Ícones de traço nos títulos dos blocos + início sem repetir o menu ---------- */
Object.assign(ICP,{
rx:'M9 3h6v3H9zM8 4.5H6a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6.5a2 2 0 0 0-2-2h-2M8 12h8M8 16h5',
exame:'M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9',
pin:'M6 3h12v18l-6-4-6 4z',
fluxo:'M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9',
seringa:'M18 2l4 4M17 7l3-3M19 9 8.7 19.3a1 1 0 0 1-1.4 0l-2.6-2.6a1 1 0 0 1 0-1.4L15 5zM9 11l4 4M5 19l-3 3',
rim:'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4M10 11h4',
gest:'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z',
caneta:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z'});
const EMO=[['℞','rx'],['🧪','exame'],['📌','pin'],['🏠','home'],['➜','fluxo'],['🚨','sala'],['💉','seringa'],['🩺','rim'],['📋','meus'],['🧸','ped'],['🤰','gest'],['🤱','gest'],['🧮','calc'],['✍️','caneta'],['⚠️','sala'],['💾','dados']];
const EMORX=new RegExp('^\\s*('+EMO.map(e=>e[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\uFE0F?\\s*');
document.head.insertAdjacentHTML('beforeend',`<style>
.hic{display:inline-flex;vertical-align:-4px;margin-right:6px;color:var(--pri)}.hic .svi{width:18px;height:18px}
.b-al .hic,.hic.al{color:var(--bad)}.b-fx .hic{color:var(--warn)}.b-ok .hic{color:var(--ok)}
@media (min-width:901px){#view > .grid{display:none}}
@media (max-width:900px){#view > .grid{grid-template-columns:1fr 1fr !important;gap:10px}#view > .grid .tile{padding:12px}#view > .grid .tile > span:not(.ic){display:none}#view > .grid .tile > span:last-child{display:block;font-size:.75rem}#view > .grid .tile b{font-size:.92rem}}
</style>`);
function iconize(root){root.querySelectorAll('.blk > h4, details.cemb > summary').forEach(h=>{if(h.dataset.ic)return;h.dataset.ic=1;
 const t=[...h.childNodes].find(n=>!(n.nodeType==3&&!n.nodeValue.trim()));if(!t||t.nodeType!=3)return;
 const m=t.nodeValue.match(EMORX);if(!m)return;const k=(EMO.find(e=>e[0]==m[1])||[])[1];if(!k)return;
 t.nodeValue=t.nodeValue.slice(m[0].length);const s=document.createElement('span');s.className='hic'+(m[1]=='🚨'||m[1]=='⚠️'?' al':'');s.innerHTML=svi(k);h.insertBefore(s,t)})}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType==1)iconize(n.matches&&n.matches('.blk,details')?n.parentNode||n:n)}).observe(document.getElementById('view')||document.body,{childList:true,subtree:true});
iconize(document);
