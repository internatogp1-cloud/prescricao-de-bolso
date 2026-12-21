/* ================= UI: ícones, barra inferior, ficha na borda, acesso rápido editável, menu retrátil ================= */
const ICP={
home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
salvos:'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z',
sala:'M12 3 2 20h20L12 3zM12 10v4M12 17h.01',
pcr:'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.5 2M9 2h6',
ps:'M13 2 4 14h7l-1 8 9-12h-7z',
hosp:'M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16M3 21h18M10 21v-4h4v4M12 7v6M9 10h6',
meus:'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5',
aih:'M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21l-2.4-1.5L5 21zM9 8h6M9 12h6M9 16h3',
enf:'M3 6v14M3 16h18v4M21 20v-6a3 3 0 0 0-3-3h-8v5M6.5 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
uti:'M20.8 8.6A5 5 0 0 0 12 5.4a5 5 0 0 0-8.8 3.2c0 5.4 8.8 11.4 8.8 11.4s8.8-6 8.8-11.4zM3.5 12h4l2-3 3 6 2-3h6',
ped:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 10h.01M15 10h.01M9.5 14.5a3.5 3.5 0 0 0 5 0M12 3c-1 1.5-.5 3 1 3',
atb:'M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.5 2.5M16.5 16.5 19 19M10 10.5h.01M14 13.5h.01',
med:'M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7zM8.5 8.5l7 7',
ecg:'M3 12h4l3-8 4 16 3-8h4',
calc:'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 6h8v4H8zM8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01',
fund:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
notas:'M5 22V4M5 4h12l-2.5 4L17 12H5',
dados:'M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 3v5h8V3M7 21v-7h10v7',
busca:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
menu:'M4 6h16M4 12h16M4 18h16',
receita:'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6'};
function svi(k){return `<svg class="svi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICP[k]||ICP.receita}"/></svg>`}
MODS.forEach(m=>{m.ic=svi(m.k)});

document.head.insertAdjacentHTML('beforeend',`<style>
.svi{width:20px;height:20px;display:block;flex:0 0 auto}
.nav .ic{display:flex;justify-content:center;opacity:.95}
.tile .ic{color:var(--pri);background:var(--pri-soft);width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:1rem}
.tile .ic .svi{width:22px;height:22px}
a.tile[href="#sala"] .ic{background:#ffffff26;color:#fff}
.chip .svi{width:16px;height:16px;color:var(--pri)}
.brand{white-space:nowrap;font-size:.98rem !important}
.menu-btn{display:grid !important;place-items:center;padding:8px !important;color:var(--ink)}
.menu-btn .svi{width:22px;height:22px;pointer-events:none}
.svi{pointer-events:none}
@media (min-width:901px){body.side-off .side{display:none}body.side-off .main{margin-left:auto;margin-right:auto}}
details.topic[data-fc]{background:var(--fc) left top/6px 100% no-repeat,var(--card)}
details.topic[data-fc]>summary{padding-left:20px}
.fx{display:none}
.bnav{display:none}
@media (max-width:900px){
 .bnav{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:40;background:var(--card);border-top:1px solid var(--line);box-shadow:0 -4px 18px rgba(0,0,0,.06);padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
 .bnav a,.bnav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;font:inherit;font-size:.66rem;color:var(--mut);text-decoration:none;background:none;border:0;padding:4px 0;cursor:pointer;min-height:48px;justify-content:center}
 .bnav .svi{width:23px;height:23px}
 .bnav .on{color:var(--pri);font-weight:700}
 .bnav a.sv .svi{color:#c62828}
 .main{padding-bottom:96px !important}
 .toast{bottom:84px !important}
}
.qx{border:0;background:var(--bad-soft);color:var(--bad);border-radius:50%;width:20px;height:20px;line-height:18px;font-size:.75rem;cursor:pointer;margin-left:2px;padding:0}
.qadd{display:flex;gap:6px;flex-wrap:wrap;width:100%;margin-top:6px}
.qadd input{flex:1;min-width:200px;font:inherit;padding:8px 12px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:inherit}
</style>`);

/* ---- menu lateral retrátil (computador) ---- */
if(S.sideOff)document.body.classList.add('side-off');
{const mb=document.getElementById('menuBtn');if(mb){mb.innerHTML=svi('menu');mb.title='Mostrar/esconder menu'}}
window.addEventListener('click',e=>{if(!e.target.closest('#menuBtn'))return;if(!matchMedia('(min-width:901px)').matches)return;
 e.stopPropagation();e.preventDefault();S.sideOff=document.body.classList.toggle('side-off');save()},true);

/* ---- cor da ficha na borda ---- */
const FCOL={v:'var(--f-v)',l:'var(--f-l)',a:'var(--f-a)',vd:'var(--f-vd)',az:'var(--f-az)'};
function fichaStyle(f){if(!f||!f.length)return '';const ord=['v','l','a','vd','az'].filter(k=>f.includes(k));const n=ord.length;
 const stops=ord.map((k,i)=>`${FCOL[k]} ${Math.round(i*100/n)}% ${Math.round((i+1)*100/n)}%`).join(',');
 return ` data-fc style="--fc:linear-gradient(180deg,${stops})" title="Ficha ${ord.map(k=>FICHA[k][0].toLowerCase()).join(' / ')}"`}

/* ---- acesso rápido editável ---- */
const QDEF=[['#pcr','Cronômetro de PCR'],['#ps/sri','IOT adulto'],['#ped/h-iot','IOT criança'],['#ps/pcr','PCR'],['#uti/vaso','Vasoativas'],['#uti/sedo','Sedação UTI'],['#ps/sepse','Sepse'],['#ps/anafilaxia','Anafilaxia'],['#ps/ese','Convulsão'],['#ps/intox','Intoxicação'],['#ps/taqui','Taquiarritmia'],['#ped/h-seringa','Seringa 24 mL'],['#meus/h-hv','Hidratação venosa'],['#ped/formulas','Fórmulas infantis'],['#hosp/m-iot','IOT pronta'],['#aih','Procedimento + CID']];
let qEdit=false;
function qList(){return Array.isArray(S.quick)&&S.quick.length?S.quick:QDEF}
function qAll(){const out=[];MODS.forEach(m=>{if(!['home'].includes(m.k))out.push(['#'+m.k,m.n])});Object.keys(TOPICMODS).forEach(mod=>TOPICMODS[mod]().forEach(t=>{if(mod=='meus'&&!t.a&&!t.p)return;out.push(['#'+mod+'/'+t.id,t.t])}));
 (typeof CALCS!='undefined'?CALCS:[]).forEach(c=>out.push(['#calc/'+c.id,'Calculadora: '+c.n]));return out}
function quickHTML(){const L=qList();
 const chips=L.map((x,i)=>{const mk=x[0].slice(1).split('/')[0];return qEdit?`<span class="chip">${svi(mk)}${esc(x[1])}<button class="qx" data-qdel="${i}" title="Tirar">✕</button></span>`:`<a class="chip" href="${x[0]}">${svi(mk)}${esc(x[1])}</a>`}).join('');
 const ctl=qEdit?`<div class="qadd"><input id="qAddIn" list="qAddL" placeholder="＋ Adicionar: digite um tema, remédio ou calculadora…"><datalist id="qAddL">${qAll().map(x=>`<option value="${esc(x[1])}">`).join('')}</datalist><button class="chip on" data-qok>Pronto</button><button class="chip" data-qreset>Restaurar padrão</button></div>`:`<button class="chip" data-qedit title="Escolher os atalhos">✎ Editar</button>`;
 return `<div class="chips">${chips}${ctl}</div>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-qedit],[data-qok],[data-qreset],[data-qdel]');if(!t)return;
 if(t.matches('[data-qedit]')){qEdit=true;rerender();return}
 if(t.matches('[data-qok]')){qEdit=false;rerender();return}
 if(t.matches('[data-qreset]')){S.quick=null;save();rerender();return}
 if(t.matches('[data-qdel]')){const L=qList().slice();L.splice(+t.dataset.qdel,1);S.quick=L;save();rerender();return}});
document.addEventListener('change',e=>{if(e.target.id!='qAddIn')return;const v=e.target.value.trim();const hit=qAll().find(x=>x[1]==v);if(!hit){toast('Escolha um item da lista');return}
 const L=qList().slice();if(!L.some(x=>x[0]==hit[0]))L.push([hit[0],hit[1].replace(/^Calculadora: /,'')]);S.quick=L;save();rerender();setTimeout(()=>{const i=document.getElementById('qAddIn');if(i)i.focus()},50)});

/* ---- barra inferior (celular) ---- */
document.body.insertAdjacentHTML('beforeend',`<nav class="bnav" id="bnav">
<a href="#home" data-bk="home">${svi('home')}Início</a>
<a href="#sala" data-bk="sala" class="sv">${svi('sala')}Sala vermelha</a>
<button data-bsearch>${svi('busca')}Buscar</button>
<a href="#meus" data-bk="meus">${svi('meus')}Meus textos</a>
<a href="#salvos" data-bk="salvos">${svi('salvos')}Salvos</a></nav>`);
function bnavSync(){const k=(location.hash.slice(1)||'home').split('/')[0];document.querySelectorAll('#bnav [data-bk]').forEach(a=>a.classList.toggle('on',a.dataset.bk==k))}
window.addEventListener('hashchange',bnavSync);bnavSync();
document.addEventListener('click',e=>{if(!e.target.closest('[data-bsearch]'))return;window.scrollTo({top:0,behavior:'smooth'});const q=document.getElementById('q');if(q){q.focus();q.select()}});
buildNav();
