/* ================= FERRAMENTAS: rodapé + anotar erro, recentes, busca inteligente, aviso de versão, cronômetro de PCR, conversor de infusão ================= */

/* ---- rodapé de cada tema e anotações de erro ---- */
function topicFoot(tp,mod){return `<div class="tfoot"><span>Revisado em dez/2026${tp.src?' · Base: '+tp.src:''}</span><button class="copy" data-note="${mod}:${tp.id}">⚑ Anotar erro</button></div>`}
if(!S.notes)S.notes=[];if(!S.recent)S.recent=[];S.recent=S.recent.filter(Boolean);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-note]');
 if(b){const f=b.closest('.tfoot');if(f.nextElementSibling&&f.nextElementSibling.classList.contains('notebox')){f.nextElementSibling.remove();return}
  f.insertAdjacentHTML('afterend',`<div class="notebox"><textarea placeholder="O que está errado ou faltando? (dose, diluição, conduta…)"></textarea><div style="display:flex;gap:6px"><button class="copy" data-notesave="${b.dataset.note}" style="margin-left:0">Salvar anotação</button><button class="copy" data-notecancel style="margin-left:0">Cancelar</button></div></div>`);f.nextElementSibling.querySelector('textarea').focus();return}
 const s=e.target.closest('[data-notesave]');
 if(s){const box=s.closest('.notebox'),txt=box.querySelector('textarea').value.trim();if(!txt){toast('Escreva a anotação');return}
  const k=s.dataset.notesave,[m,id]=k.split(':');const tp=(TOPICMODS[m]?TOPICMODS[m]():[]).find(x=>x.id==id);
  S.notes.push({k,t:tp?tp.t:k,txt,d:new Date().toLocaleString('pt-BR')});save();box.remove();toast('Anotado em Erros anotados');return}
 if(e.target.closest('[data-notecancel]')){e.target.closest('.notebox').remove();return}
 const del=e.target.closest('[data-notedel]');if(del){S.notes.splice(+del.dataset.notedel,1);save();rerender();return}
 if(e.target.closest('#notesCopy')){const txt=S.notes.map((n,i)=>`${i+1}. [${n.t}] (${n.d})\n${n.txt}`).join('\n\n');(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('Copiado — cole na conversa comigo'),()=>toast('Não consegui copiar'));return}
});
V.notas=()=>`<h2 class="sec">Erros anotados</h2><p class="lead">O que você marcou com "⚑ Anotar erro" durante o plantão. Copie tudo e me mande para eu corrigir. Fica salvo só neste aparelho.</p>
${S.notes.length?`<button class="copy" id="notesCopy" style="margin:0 0 10px">Copiar todas (${S.notes.length})</button>`+S.notes.map((n,i)=>`<div class="panel"><div style="display:flex;justify-content:space-between;gap:8px"><a href="#${n.k.replace(':','/')}"><b>${n.t}</b></a><button class="copy" data-notedel="${i}">Apagar</button></div><small style="color:var(--mut)">${n.d}</small><p style="margin:6px 0 0;white-space:pre-wrap">${esc(n.txt)}</p></div>`).join(''):'<div class="note">Nenhuma anotação ainda. Em qualquer tema, toque em "⚑ Anotar erro" no fim do texto.</div>'}`;

/* ---- recentes ---- */
document.addEventListener('toggle',e=>{const d=e.target;if(!d.matches||!d.matches('details.topic')||!d.open)return;const k=d.dataset.k;if(!k)return;S.recent=[k].concat(S.recent.filter(x=>x!==k)).slice(0,6);save()},true);
const _home=V.home;V.home=()=>{let h=_home();const it=S.recent.filter(Boolean).map(k=>{const [m,id]=k.split(':');const tp=TOPICMODS[m]&&TOPICMODS[m]().find(x=>x.id==id);return tp?`<a class="chip" href="#${m}/${id}">🕘 ${tp.t}</a>`:''}).join('');
 const fv=S.favs.map(k=>{const [m,id]=k.split(':');const tp=TOPICMODS[m]&&TOPICMODS[m]().find(x=>x.id==id);return tp?`<a class="chip" href="#${m}/${id}">⭐ ${tp.t}</a>`:''}).join('');
 if(it||fv)h=h.replace('<h3 class="grp">Acesso rápido</h3>',(fv?`<h3 class="grp">Salvos</h3><div class="chips">${fv}</div>`:'')+(it?`<h3 class="grp">Abertos recentemente</h3><div class="chips">${it}</div>`:'')+`<h3 class="grp">Acesso rápido</h3>`);return h};

/* ---- busca inteligente: siglas, apelidos, erros de digitação e ranking ---- */
const SYN={nora:'noradrenalina',norepinefrina:'noradrenalina',epinefrina:'adrenalina',iot:'intubacao sequencia rapida',sri:'sequencia rapida intubacao',intubar:'intubacao',pcr:'parada pcr',rcp:'parada pcr',iam:'infarto sindrome coronariana',sca:'sindrome coronariana',iamcsst:'supra infarto',tep:'tromboembolismo embolia pulmonar',tvp:'trombose venosa',cad:'cetoacidose',ehh:'hiperosmolar',bic:'bomba infusao',dva:'vasoativas noradrenalina',dvas:'vasoativas',atb:'antibiotico antimicrobiano',avc:'avc acidente vascular',ave:'avc',ait:'ait transitorio',has:'hipertensao',dpoc:'dpoc',itu:'urinaria',pac:'pneumonia',pnm:'pneumonia',ic:'insuficiencia cardiaca',icc:'insuficiencia cardiaca',fa:'fibrilacao atrial',tsv:'taquicardia supraventricular',hda:'hemorragia digestiva alta',eap:'edema agudo pulmao',aplv:'alergia leite',drge:'refluxo',rge:'refluxo',ira:'lesao renal',lra:'lesao renal',drc:'renal cronica',tfg:'clearance',clcr:'clearance',bnm:'bloqueador neuromuscular',vm:'ventilacao mecanica',vni:'vni',cnaf:'alto fluxo',sdra:'sdra',hic:'intracraniana',tce:'traumatismo cranio',hsa:'subaracnoidea',ese:'estado de mal',convulsao:'convulsiva crise',convulsionando:'convulsiva',crise:'crise',anafilatico:'anafilaxia',choque:'choque',hipoglicemia:'hipoglicemia',gestante:'gestante gravidez',gravida:'gestante gravidez',plaq:'plaquetas',ch:'hemacias transfusao',pfc:'plasma',dipi:'dipirona',buscopan:'escopolamina',plasil:'metoclopramida',tramal:'tramadol',dormonid:'midazolam',diazepam:'diazepam',hidantal:'fenitoina',gardenal:'fenobarbital',rocefin:'ceftriaxona',ceftriaxone:'ceftriaxona',tazocin:'piperacilina',clexane:'enoxaparina',heparina:'heparina',decadron:'dexametasona',solumedrol:'metilprednisolona',lasix:'furosemida',berotec:'fenoterol',aerolin:'salbutamol',atrovent:'ipratropio',fenergan:'prometazina',haldol:'haloperidol',amplictil:'clorpromazina',nipride:'nitroprussiato',tridil:'nitroglicerina',precedex:'dexmedetomidina',ketamina:'cetamina',quetamina:'cetamina',succinil:'succinilcolina',cid:'cid aih procedimento',aih:'aih procedimento',sigtap:'procedimento',crianca:'crianca',bebe:'lactente',rn:'recem-nascido',leite:'formula leite'};
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const d=[];for(let i=0;i<=a.length;i++){d[i]=[i]}for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));return d[a.length][b.length]}
const PRIO={'#sala':0,'#ps':1,'#uti':2,'#ped':2,'#hosp':3,'#enf':3,'#meus':3,'#calc':4,'#ecg':4,'#atb':4,'#med':5,'#aih':6,'#fund':6};
function doSearch(q){
 if(!IDX)buildIdx();const r=$('#sres');q=norm(q.trim());
 if(q.length<2){r.style.display='none';return}
 IDX.forEach(i=>{if(!i.tk)i.tk=[...new Set(i.x.split(/[^a-z0-9]+/).filter(Boolean))];if(!i.nn)i.nn=norm(i.n)});
 const words=q.split(/\s+/).filter(Boolean);
 const alts=words.map(w=>[w].concat((SYN[w]||'').split(' ').filter(Boolean)));
 const res=[];
 IDX.forEach(i=>{let score=0;
  for(const al of alts){let best=0;
   for(const a of al){if(i.nn.includes(a))best=Math.max(best,a===al[0]?6:4);else if(i.x.includes(a))best=Math.max(best,a===al[0]?3:2);
    else if(a.length>=5&&i.tk.some(t=>t.length>=4&&lev(a,t)<=(a.length>=8?2:1)))best=Math.max(best,1)}
   if(!best)return;score+=best}
  if(i.nn.startsWith(words[0]))score+=3;
  const p=PRIO[i.h.split('/')[0]];score-=(p===undefined?5:p)*0.3;
  res.push([score,i])});
 res.sort((a,b)=>b[0]-a[0]);
 const top=res.slice(0,25).map(x=>x[1]);
 r.innerHTML=top.length?top.map(i=>`<a href="${i.h}" ${i.med?`data-med="${esc(i.med)}"`:''}>${i.n}<br><small>${i.s}</small></a>`).join(''):'<a>Nada encontrado — tente outra palavra ou sigla</a>';
 r.style.display='block';
}

const _biT=buildIdx;buildIdx=function(){_biT();IDX.push({n:'Cronômetro de PCR',s:'Plantão',h:'#pcr',x:'cronometro pcr parada rcp timer adrenalina choque evolucao'},{n:'Erros anotados',s:'Ferramentas',h:'#notas',x:'erros anotados anotacoes correcoes'})};
/* ---- aviso de nova versão ---- */
function checkVersion(){if(typeof APPVER=='undefined'||!location.protocol.startsWith('http')||!navigator.onLine)return;
 fetch('version.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.text()).then(v=>{v=v.trim();if(/^\d+$/.test(v)&&v!==APPVER&&!document.querySelector('.updbar')){document.body.insertAdjacentHTML('beforeend','<div class="updbar" id="updBar">🔄 Nova versão do site — toque para atualizar</div>')}}).catch(()=>{})}
document.addEventListener('click',e=>{if(e.target.closest('#updBar')){if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)navigator.serviceWorker.getRegistration().then(r=>{if(r)r.update()}).finally(()=>location.reload());else location.reload()}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible')checkVersion()});
setTimeout(checkVersion,4000);setInterval(checkVersion,15*60*1000);

/* ---- cronômetro de PCR ---- */
let PC=(()=>{try{return JSON.parse(localStorage.getItem('rxpcr'))||null}catch(e){return null}})();
function pcSave(){try{localStorage.setItem('rxpcr',JSON.stringify(PC))}catch(e){}}
const mmss=ms=>{const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const hhmm=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
let pcAlarmed={cyc:0,adr:0};
function beep(n=2){try{const a=new (window.AudioContext||window.webkitAudioContext)();for(let i=0;i<n;i++){const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;o.connect(g);g.connect(a.destination);g.gain.value=.25;o.start(a.currentTime+i*.35);o.stop(a.currentTime+i*.35+.2)}}catch(e){}if(navigator.vibrate)navigator.vibrate([200,100,200])}
function pcDose(kind){const ped=PC&&PC.ped,w=ped?S.wp:S.w;
 if(kind=='adr')return ped?`adrenalina ${fmt(Math.min(0.01*w,1),2)} mg (${fmt(Math.min(0.1*w,10),1)} mL da 0,1 mg/mL)`:'adrenalina 1 mg EV';
 if(kind=='choque'){const n=PC.events.filter(e=>e.k=='choque').length;return ped?`choque ${fmt(Math.min(n?4*w:2*w,200),0)} J`:'choque 200 J bifásico (360 J monofásico)'}
 if(kind=='amio'){const n=PC.events.filter(e=>e.k=='amio').length;return ped?`amiodarona ${fmt(Math.min(5*w,300),0)} mg`:`amiodarona ${n?150:300} mg EV`}
 if(kind=='lido')return ped?`lidocaína ${fmt(Math.min(w,100),0)} mg`:`lidocaína ${fmt(1.5*S.w,0)} mg (1–1,5 mg/kg) EV`;
 return ''}
function pcLog(k,label){if(!PC)return;PC.events.push({t:Date.now(),k,l:label});if(k=='adr')PC.adr=Date.now();if(k=='ciclo')PC.cyc=Date.now();pcSave();pcRender()}
V.pcr=()=>`<h2 class="sec">Cronômetro de PCR</h2><p class="lead">Marque os eventos com um toque. Avisa (som e vibração) a checagem de ritmo a cada 2 min e a adrenalina a cada 3–5 min. No fim, gera o texto da evolução.</p><div id="pcrBox"></div>`;
function pcRender(){const box=$('#pcrBox');if(!box)return;
 if(!PC){box.innerHTML=`<div class="pcr-btns"><button class="go" data-pc="start">▶ Iniciar PCR — adulto (${fmt(S.w)} kg)</button><button class="go" data-pc="startp">▶ Iniciar PCR — criança (${fmt(S.wp)} kg)</button></div><div class="note">Compressões 100–120/min, 5–6 cm (adulto) ou 1/3 do tórax (criança), retorno completo, trocar o compressor a cada 2 min. 30:2 sem via aérea (15:2 em criança com 2 socorristas); com via aérea avançada, contínuo e 1 ventilação a cada 6 s (criança 2–3 s).</div>`;return}
 const ev=PC.events,n=k=>ev.filter(e=>e.k==k).length;const fim=PC.end;
 box.innerHTML=`<div class="pcr-grid"><div class="pcr-card"><small>Tempo total</small><div class="pcr-big" id="pcT">00:00</div></div><div class="pcr-card"><small>Ciclo (checar ritmo em 2 min)</small><div class="pcr-big" id="pcC">02:00</div></div><div class="pcr-card"><small>Desde a última adrenalina</small><div class="pcr-big" id="pcA">—</div></div><div class="pcr-card"><small>Contagem</small><div style="font-weight:700;line-height:1.6">💉 Adrenalina: ${n('adr')}<br>⚡ Choques: ${n('choque')}<br>🔁 Ciclos: ${n('ciclo')}</div></div></div>
 ${fim?'':`<div class="pcr-btns">
 <button data-pc="ciclo">🔁 Checar ritmo / novo ciclo</button>
 <button class="go" data-pc="adr">💉 ${pcDose('adr')}</button>
 <button class="go" data-pc="choque">⚡ ${pcDose('choque')}</button>
 <button data-pc="amio">💊 ${pcDose('amio')}</button>
 <button data-pc="lido">💊 ${pcDose('lido')}</button>
 <button data-pc="ritmo:FV/TV sem pulso">Ritmo: FV/TV</button>
 <button data-pc="ritmo:AESP">Ritmo: AESP</button>
 <button data-pc="ritmo:Assistolia">Ritmo: assistolia</button>
 <button data-pc="iot">🫁 Via aérea avançada</button>
 <button data-pc="outro">✎ Outro evento</button>
 <button class="ok" data-pc="rce">✅ RCE</button>
 <button data-pc="obito">✝ Encerrar sem RCE</button></div>`}
 <div class="pcr-btns" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr))"><button data-pc="undo">↶ Desfazer último</button><button data-pc="texto">📋 Copiar evolução</button><button data-pc="reset">🗑 Nova PCR</button></div>
 <div class="panel"><b>Registro</b><div class="pcr-log">${ev.slice().reverse().map(e=>`<div><b>${hhmm(e.t)}</b> (${mmss(e.t-PC.t0)}) — ${e.l}</div>`).join('')}</div></div>
 <div class="panel"><b>Causas reversíveis (5H / 5T)</b><div style="font-size:.9rem;margin-top:6px">Hipóxia · Hipovolemia · H⁺ (acidose) · Hipo/hipercalemia · Hipotermia · Tensão no tórax (pneumotórax) · Tamponamento · Tóxicos · Trombose pulmonar · Trombose coronária</div></div>`;
 pcTick()}
function pcTick(){if(!PC||!$('#pcT'))return;const now=PC.end||Date.now();
 $('#pcT').textContent=mmss(now-PC.t0);
 const c=120000-(now-(PC.cyc||PC.t0)),ce=$('#pcC');ce.textContent=c>0?mmss(c):'CHECAR';ce.className='pcr-big'+(c<=15000?(c<=0?' alarm':' warn'):'');
 if(c<=0&&!PC.end&&pcAlarmed.cyc!==PC.cyc){pcAlarmed.cyc=PC.cyc;beep(3)}
 const ae=$('#pcA');if(PC.adr){const a=now-PC.adr;ae.textContent=mmss(a);ae.className='pcr-big'+(a>=300000?' alarm':a>=180000?' warn':'');if(a>=180000&&!PC.end&&pcAlarmed.adr!==PC.adr){pcAlarmed.adr=PC.adr;beep(2)}}}
setInterval(pcTick,500);
document.addEventListener('click',e=>{const b=e.target.closest('[data-pc]');if(!b)return;const a=b.dataset.pc;
 if(a=='start'||a=='startp'){PC={t0:Date.now(),cyc:Date.now(),adr:0,ped:a=='startp',events:[]};PC.events.push({t:PC.t0,k:'ini',l:'Início da RCP ('+(PC.ped?'criança '+fmt(S.wp)+' kg':'adulto '+fmt(S.w)+' kg')+')'});pcSave();pcRender();return}
 if(!PC)return;
 if(a=='ciclo')return pcLog('ciclo','Checagem de ritmo / troca de compressor');
 if(a=='adr')return pcLog('adr',pcDose('adr'));
 if(a=='choque')return pcLog('choque',pcDose('choque'));
 if(a=='amio')return pcLog('amio',pcDose('amio'));
 if(a=='lido')return pcLog('lido',pcDose('lido'));
 if(a.startsWith('ritmo:'))return pcLog('ritmo','Ritmo: '+a.slice(6));
 if(a=='iot')return pcLog('iot','Via aérea avançada (IOT) — capnografia');
 if(a=='outro'){const t=prompt('Evento:');if(t)pcLog('outro',t);return}
 if(a=='rce'){pcLog('rce','RCE — retorno da circulação espontânea');PC.end=Date.now();pcSave();pcRender();return}
 if(a=='obito'){pcLog('obito','Encerrados esforços de reanimação');PC.end=Date.now();pcSave();pcRender();return}
 if(a=='undo'){if(PC.events.length>1){const x=PC.events.pop();if(x.k=='rce'||x.k=='obito')delete PC.end;const lastA=PC.events.filter(e=>e.k=='adr').pop();PC.adr=lastA?lastA.t:0;const lastC=PC.events.filter(e=>e.k=='ciclo').pop();PC.cyc=lastC?lastC.t:PC.t0;pcSave();pcRender()}return}
 if(a=='reset'){if(confirm('Apagar o registro desta PCR e começar outra?')){PC=null;try{localStorage.removeItem('rxpcr')}catch(x){}pcRender()}return}
 if(a=='texto'){const ev=PC.events,n=k=>ev.filter(e=>e.k==k).length,fimT=PC.end||Date.now();
  const ritmos=ev.filter(e=>e.k=='ritmo').map(e=>e.l.replace('Ritmo: ','')+' ('+hhmm(e.t)+')').join(', ');
  const txt=`#PCR
INÍCIO DA RCP ÀS ${hhmm(PC.t0)}. RITMO(S): ${ritmos||'___'}.
REALIZADA RCP DE ALTA QUALIDADE POR ${mmss(fimT-PC.t0)} (MIN:SEG), ${n('ciclo')} CHECAGEM(NS) DE RITMO.
ADRENALINA: ${n('adr')} DOSE(S)${n('adr')?' ('+ev.filter(e=>e.k=='adr').map(e=>hhmm(e.t)).join(', ')+')':''}. CHOQUES: ${n('choque')}${n('choque')?' ('+ev.filter(e=>e.k=='choque').map(e=>e.l.replace('choque ','')+' às '+hhmm(e.t)).join('; ')+')':''}.
${n('amio')?'AMIODARONA: '+ev.filter(e=>e.k=='amio').map(e=>e.l.replace('amiodarona ','')+' às '+hhmm(e.t)).join('; ')+'.\n':''}${n('lido')?'LIDOCAÍNA: '+ev.filter(e=>e.k=='lido').map(e=>hhmm(e.t)).join(', ')+'.\n':''}${n('iot')?'VIA AÉREA AVANÇADA ÀS '+ev.filter(e=>e.k=='iot').map(e=>hhmm(e.t)).join(', ')+'.\n':''}${ev.filter(e=>e.k=='outro').map(e=>e.l.toUpperCase()+' ÀS '+hhmm(e.t)+'.').join('\n')}${ev.some(e=>e.k=='outro')?'\n':''}${n('rce')?'RETORNO DA CIRCULAÇÃO ESPONTÂNEA ÀS '+hhmm(ev.find(e=>e.k=='rce').t)+' APÓS '+mmss(ev.find(e=>e.k=='rce').t-PC.t0)+'. SEGUE CUIDADOS PÓS-PCR.':n('obito')?'SEM RESPOSTA ÀS MANOBRAS. ENCERRADOS OS ESFORÇOS ÀS '+hhmm(ev.find(e=>e.k=='obito').t)+'. CONSTATADO ÓBITO.':'RCP EM ANDAMENTO.'}`;
  (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('Evolução copiada'),()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Evolução copiada')}catch(x){}ta.remove()});return}
});
window.addEventListener('hashchange',()=>setTimeout(pcRender,30));setTimeout(pcRender,50);

/* ---- conversor universal de infusão (UTI) ---- */
UTI.push({id:'convu',t:'Conversor universal de infusão (qualquer droga)',g:'Sedação, analgesia e drogas vasoativas',kw:'conversor infusão bomba ml/h dose diluição calculadora',
html:w=>`<div class="panel"><div class="fields">
<div class="fld"><label>Quantidade de droga na solução</label><div style="display:flex;gap:6px"><input id="cuQ" type="number" step="any" placeholder="ex.: 16"><select id="cuQu"><option value="mg">mg</option><option value="mcg">mcg</option><option value="g">g</option><option value="UI">UI</option></select></div></div>
<div class="fld"><label>Volume total da solução (mL)</label><input id="cuV" type="number" step="any" placeholder="ex.: 250"></div>
<div class="fld"><label>Peso (kg)</label><input id="cuW" type="number" step="any" value="${S.w}"></div>
<div class="fld"><label>Unidade da dose</label><select id="cuDu">${['mcg/kg/min','mcg/min','mcg/kg/h','mcg/h','mg/kg/h','mg/h','mg/kg/min','mg/min','UI/kg/h','UI/h','UI/min','UI/kg/min'].map(u=>`<option>${u}</option>`).join('')}</select></div>
<div class="fld"><label>Dose desejada</label><input id="cuD" type="number" step="any" placeholder="ex.: 0,1"></div>
<div class="fld"><label>ou vazão atual (mL/h)</label><input id="cuM" type="number" step="any" placeholder="ex.: 10"></div>
</div><div id="cuR" class="res" style="margin-top:8px">Preencha a solução e a dose (ou a vazão).</div></div>`,
fix:['Serve para qualquer diluição do seu serviço: informe quanto de droga foi colocado e o volume final (droga + diluente).','Mesma unidade-base: dose em UI só com solução em UI; mcg/mg convertem entre si.']});
document.addEventListener('input',e=>{if(!/^cu/.test(e.target.id||''))return;
 const q=+String($('#cuQ').value).replace(',','.'),qu=$('#cuQu').value,v=+$('#cuV').value,w=+$('#cuW').value,du=$('#cuDu').value,d=+String($('#cuD').value).replace(',','.'),m=+$('#cuM').value,r=$('#cuR');
 if(!(q>0&&v>0)){r.innerHTML='Preencha a quantidade de droga e o volume.';return}
 const toMcg={g:1e6,mg:1000,mcg:1,UI:1},isUI=qu=='UI',duUI=du.startsWith('UI');
 if(isUI!==duUI){r.innerHTML='<b>Unidades incompatíveis:</b> solução em '+qu+' e dose em '+du.split('/')[0]+'.';return}
 const conc=q*toMcg[qu]/v; // mcg (ou UI) por mL
 const [bu,...rest]=du.split('/'),perkg=rest.includes('kg'),permin=rest.includes('min');
 const f=(bu=='mg'?1000:1)*(perkg?(w||0):1)*(permin?60:1); // dose → mcg(UI)/h
 if(perkg&&!(w>0)){r.innerHTML='Informe o peso.';return}
 const cTxt=isUI?fmt(conc,3)+' UI/mL':(conc>=1000?fmt(conc/1000,3)+' mg/mL':fmt(conc,2)+' mcg/mL');
 if(d>0){r.innerHTML=`Concentração: <b>${cTxt}</b><br>${fmt(d,3)} ${du} = <span class="big">${fmt(d*f/conc,1)} mL/h</span><br><small>Sem bomba: ${fmt(d*f/conc/3,0)} gotas/min (macrogotas) · ${fmt(d*f/conc,0)} microgotas/min</small>`;return}
 if(m>0){r.innerHTML=`Concentração: <b>${cTxt}</b><br>${fmt(m,1)} mL/h = <span class="big">${fmt(m*conc/f,3)} ${du}</span>`;return}
 r.innerHTML=`Concentração: <b>${cTxt}</b>. Agora informe a dose ou a vazão.`});
