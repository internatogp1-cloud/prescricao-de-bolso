/* ================= SALA VERMELHA ================= */
let salaMode='a';
function sCard(t,cls,rows){return `<div class="scard ${cls}"><h4>${t}</h4><ul>${rows.map(r=>`<li>${r}</li>`).join('')}</ul></div>`}
const tnk=w=>w<60?'30':w<70?'35':w<80?'40':w<90?'45':'50';
function salaAdulto(w){
 const ml=(d,conc)=>c(mlh(d,w,conc),1,'mL/h');
 return [
 sCard('Intubação (SRI)','sc-v',[
  `Fentanil 1–3 mcg/kg: ${cr(w,3*w,0,'mcg')}`+pp('fentanil',[w,3*w]),
  `Cetamina 1–2 mg/kg: ${cr(w,2*w,0,'mg')} (choque 0,5–1: ${cr(0.5*w,w,0,'mg')})`+pp('cetamina',[w,2*w]),
  `Etomidato 0,3 mg/kg: ${c(0.3*w,0,'mg')}`+pp('etomidato',0.3*w),
  `Propofol 1–2 mg/kg (só estável): ${cr(w,2*w,0,'mg')}`+pp('propofol',[w,2*w]),
  `Rocurônio 1,2 mg/kg: ${c(1.2*w,0,'mg')}`+pp('rocuronio',1.2*w),
  `Succinilcolina 1,5 mg/kg: ${c(1.5*w,0,'mg')}`+pp('succinil',1.5*w),
  `Sugamadex imediato 16 mg/kg: ${c(16*w,0,'mg')}`+pp('sugamadex',16*w),
  `Tubo 7,0–7,5 (mulher) / 7,5–8,0 (homem) · fixar ~21/23 cm`]),
 sCard('Sedação pós-IOT (bomba)','sc-p',[
  `Fentanil: 50 mL (2.500 mcg) + 50 mL de SF = 25 mcg/mL · 1–2 mcg/kg/h: ${cr(w/25,2*w/25,1,'mL/h')}`,
  `Propofol 1% puro · 1–3 mg/kg/h: ${cr(w/10,3*w/10,1,'mL/h')}`,
  `Midazolam: 50 mL (250 mg) + 50 mL de SF = 2,5 mg/mL · 0,05–0,1 mg/kg/h: ${cr(0.05*w/2.5,0.1*w/2.5,1,'mL/h')}`,
  `Cetamina: 10 mL (500 mg) + 90 mL de SF = 5 mg/mL · 0,3–1 mg/kg/h: ${cr(0.3*w/5,w/5,1,'mL/h')}`,
  `VC 6–8 mL/kg do peso PREDITO (calculadora "Peso predito")`]),
 sCard('PCR','sc-v',[
  `Adrenalina 1 mg a cada 3–5 min`+pp('adrenalina',1),
  `Choque bifásico 120–200 J (ou carga máxima)`,
  `Amiodarona 300 mg → 2ª dose 150 mg`+pp('amiodarona',300),
  `Lidocaína 1–1,5 mg/kg: ${cr(w,1.5*w,0,'mg')}`+pp('lidocaina',[w,1.5*w]),
  `Bicarbonato 8,4% 1 mEq/kg (se indicado): ${c(w,0,'mEq')}`+pp('bicarbonato',w),
  `Gluconato de cálcio 10% 3 g (hipercalemia)`+pp('gluconato',3000),
  `Sulfato de magnésio 2 g (torsades)`+pp('magnesio',2000)]),
 sCard('Drogas vasoativas (bomba)','sc-l',[
  `Noradrenalina: 16 mg (base) + SG 5% até 250 mL = 64 mcg/mL · 0,1 mcg/kg/min: ${ml(0.1,64)} (0,3: ${ml(0.3,64)})`,
  `Adrenalina: 6 ampolas (6 mL) + 94 mL de SF = 60 mcg/mL · 0,05 mcg/kg/min: ${ml(0.05,60)}`,
  `Vasopressina: 1 ampola (20 UI) + 100 mL de SF = 0,2 UI/mL · 0,03 UI/min: ${c(9,0,'mL/h')}`,
  `Dobutamina: 1 ampola (250 mg/20 mL) + 230 mL de SG 5% = 1 mg/mL · 5 mcg/kg/min: ${ml(5,1000)}`,
  `Nitroglicerina: 50 mg + 240 mL de SG 5% = 200 mcg/mL · 10 mcg/min: ${c(3,0,'mL/h')}`,
  `Nitroprussiato: 50 mg + 248 mL de SG 5% = 200 mcg/mL · 0,5 mcg/kg/min: ${ml(0.5,200)}`,
  `Esmolol: bolus 500 mcg/kg = ${c(0.5*w,0,'mg')} · infusão 10 mg/mL, 50 mcg/kg/min: ${c(0.3*w,1,'mL/h')}`]),
 sCard('Anafilaxia','sc-v',[
  `Adrenalina 0,5 mg IM na coxa, repetir em 5–15 min`+pp('adrenalina',0.5,'im'),
  `Cristaloide 20 mL/kg: ${c(20*w,0,'mL')}`,
  `Adrenalina contínua (6 mg + 94 mL de SF = 60 mcg/mL) · 0,05–0,1 mcg/kg/min: ${cr(mlh(0.05,w,60),mlh(0.1,w,60),1,'mL/h')}`,
  `Betabloqueado: glucagon 1–5 mg EV`]),
 sCard('Convulsão / estado de mal','sc-l',[
  `Midazolam 10 mg IM (≥ 40 kg)`+pp('midazolam',10,'im'),
  `ou Diazepam ${cm(0.2*w,10,0,'mg')} EV`+pp('diazepam',Math.min(0.2*w,10)),
  `Levetiracetam 60 mg/kg: ${cm(60*w,4500,0,'mg')}`+pp('levetiracetam',Math.min(60*w,4500)),
  `Fenitoína 20 mg/kg: ${c(20*w,0,'mg')} em ≥ ${c(20*w/50,0,'min')}`+pp('fenitoina',20*w),
  `Fenobarbital 20 mg/kg: ${c(20*w,0,'mg')}`+pp('fenobarbital',20*w),
  `Refratário: midazolam ${c(0.2*w,0,'mg')} em bolus + infusão`+pp('midazolam',0.2*w)]),
 sCard('Arritmias','sc-a',[
  `Adenosina 6 mg → 12 mg`+pp('adenosina',6),
  `Atropina 1 mg a cada 3–5 min (máx. 3 mg)`+pp('atropina',1),
  `Amiodarona com pulso 150 mg em 100 mL de SG 5% em 10 min → manutenção 900 mg em 500 mL de SG 5%: 1 mg/min = ${c(33,0,'mL/h')}`,
  `Diltiazem 0,25 mg/kg: ${c(0.25*w,0,'mg')} em 2 min`,
  `Metoprolol 5 mg EV a cada 5 min (máx. 15 mg)`,
  `CVE sincronizada: estreito regular 50–100 J · FA 120–200 J · TV 100 J`,
  `Dopamina: 400 mg + 240 mL de SG 5% = 1.600 mcg/mL · 5 mcg/kg/min: ${ml(5,1600)}`]),
 sCard('Hipercalemia','sc-a',[
  `Gluconato de cálcio 10% 30 mL (3 g) em 10 min`+pp('gluconato',3000),
  `Insulina regular 10 UI + glicose 50% 50 mL`+pp('insulina',10),
  `Salbutamol 10–20 mg nebulizado (40–80 gotas de 5 mg/mL)`,
  `Bicarbonato 8,4% 100 mL se acidose`,
  `Furosemida 40–80 mg EV`]),
 sCard('Glicemia e metabólico','sc-a',[
  `Hipoglicemia: glicose 50% 50 mL (25 g)`+pp('glicose',25000),
  `ou Glucagon 1 mg IM`,
  `Tiamina 100–500 mg EV antes da glicose no etilista`,
  `CAD: insulina 100 UI + 100 mL de SF = 1 UI/mL · 0,1 UI/kg/h = ${c(0.1*w,1,'mL/h')} (após K ≥ 3,5)`,
  `NaCl 3% (445 mL de SF + 55 mL de NaCl 20%) 150 mL em 20 min`]),
 sCard('Neuro','sc-p',[
  `Manitol 20% 0,5–1 g/kg: ${cr(0.5*w,w,0,'g')} = ${cr(2.5*w,5*w,0,'mL')} em 15–20 min`,
  `NaCl 3% 250 mL (HIC)`,
  `AVC: tenecteplase 0,25 mg/kg ${cm(0.25*w,25,1,'mg')} · alteplase 0,9 mg/kg ${cm(0.9*w,90,1,'mg')}`,
  `Tenecteplase no IAM: <span class="calc">${tnk(w)} mg</span>`]),
 sCard('Reversões e antídotos','sc-g',[
  `Naloxona 0,4 mg EV (dependente: 0,04 mg, titular)`+pp('naloxona',0.4),
  `Flumazenil 0,2 mg/min até 1 mg`+pp('flumazenil',0.2),
  `Protamina 1 mg/100 UI de heparina (máx. 50 mg)`,
  `Complexo protrombínico 25–50 UI/kg: ${cr(25*w,50*w,0,'UI')} + vitamina K 10 mg`,
  `Idarucizumabe 5 g (dabigatrana)`,
  `Bicarbonato 1–2 mEq/kg (tricíclico): ${cr(w,2*w,0,'mEq')}`+pp('bicarbonato',[w,2*w])]),
 sCard('Volume e sangue','sc-g',[
  `Cristaloide 30 mL/kg: ${c(30*w,0,'mL')}`,
  `Ácido tranexâmico 1 g em 100 mL de SF em 10 min + 1 g em 8 h`,
  `Plaquetas 1 U/10 kg: ${c(Math.ceil(w/10),0,'U')} · crio ${c(Math.ceil(w/10),0,'U')}`,
  `Plasma 15 mL/kg: ${c(15*w,0,'mL')}`,
  `Diurese alvo 0,5 mL/kg/h: ${c(0.5*w,0,'mL/h')}`])
 ].join('');
}
function salaPed(w){
 const b=BROSELOW.find(x=>{const m=x[1].match(/(\d+)–(\d+)/);return w>=+m[1]&&w<+m[2]+1});
 return [
 sCard('Via aérea','sc-v',[
  b?`Faixa <b>${b[0]}</b>: tubo ${b[2]}, lâmina ${b[3]}, máscara laríngea ${b[4]}`:'Peso fora das faixas de Broselow',
  `Fentanil 1–2 mcg/kg: ${cr(w,2*w,0,'mcg')}`+pp('fentanil',[w,2*w],'p'),
  `Cetamina 1–2 mg/kg: ${cr(w,2*w,0,'mg')}`+pp('cetamina',[w,2*w],'p'),
  `Etomidato 0,3 mg/kg: ${c(0.3*w,1,'mg')}`+pp('etomidato',0.3*w,'p'),
  `Rocurônio 1 mg/kg: ${c(w,0,'mg')}`+pp('rocuronio',w,'p'),
  `Atropina 0,02 mg/kg (se bradicardia): ${cm(0.02*w,0.5,2,'mg')}`+pp('atropina',Math.min(0.02*w,0.5),'p')]),
 sCard('PCR / ritmo','sc-v',[
  `Adrenalina 0,01 mg/kg: ${cm(0.01*w,1,2,'mg')}`+pp('adrenalina',Math.min(0.01*w,1),'p'),
  `Desfibrilação 2 J/kg: ${c(2*w,0,'J')} → 4 J/kg: ${cm(4*w,200,0,'J')}`,
  `Cardioversão 0,5–1 J/kg: ${cr(0.5*w,w,0,'J')}`,
  `Amiodarona 5 mg/kg: ${cm(5*w,300,0,'mg')}`+pp('amiodarona',Math.min(5*w,300),'p'),
  `Adenosina 0,1 mg/kg: ${cm(0.1*w,6,1,'mg')} → 0,2 mg/kg: ${cm(0.2*w,12,1,'mg')}`+pp('adenosina',Math.min(0.1*w,6),'p')]),
 sCard('Anafilaxia','sc-v',[
  `Adrenalina IM 0,01 mg/kg: ${cm(0.01*w,0.5,2,'mg')}`+pp('adrenalina',Math.min(0.01*w,0.5),'im'),
  `Bolus 20 mL/kg: ${c(20*w,0,'mL')}`]),
 sCard('Convulsão','sc-l',[
  `Midazolam IM/intranasal 0,2 mg/kg: ${cm(0.2*w,10,1,'mg')}`+pp('midazolam',Math.min(0.2*w,10),'im'),
  `Diazepam EV 0,2 mg/kg: ${cm(0.2*w,10,1,'mg')}`+pp('diazepam',Math.min(0.2*w,10),'p'),
  `Diazepam retal 0,5 mg/kg: ${cm(0.5*w,20,1,'mg')} (mesma ampola, sem diluir)`,
  `Levetiracetam 60 mg/kg: ${cm(60*w,4500,0,'mg')}`+pp('levetiracetam',Math.min(60*w,4500),'p'),
  `Fenitoína 20 mg/kg: ${cm(20*w,1500,0,'mg')}`+pp('fenitoina',Math.min(20*w,1500),'p'),
  `Fenobarbital 20 mg/kg: ${c(20*w,0,'mg')}`+pp('fenobarbital',20*w,'p')]),
 sCard('Choque e metabólico','sc-a',[
  `Bolus 10–20 mL/kg: ${cr(10*w,20*w,0,'mL')}`,
  `Glicose 0,2–0,5 g/kg = SG 10% 2–5 mL/kg: ${cr(2*w,5*w,0,'mL')}`+`<div class="prep">💉 SG 10% = 10 mL de glicose 50% + 40 mL de água destilada</div>`,
  `Gluconato de cálcio 10% 0,5 mL/kg: ${cm(0.5*w,30,1,'mL')}`+pp('gluconato',Math.min(50*w,3000),'p'),
  `Hipercalemia: insulina 0,1 UI/kg ${cm(0.1*w,10,1,'UI')} + glicose 0,5 g/kg (${c(5*w,0,'mL')} de SG 10%)`+pp('insulina',Math.min(0.1*w,10),'p'),
  `Manutenção (Holliday-Segar): ${c((w<=10?100*w:w<=20?1000+50*(w-10):1500+20*(w-20))/24,1,'mL/h')}`]),
 sCard('Respiratório e antídotos','sc-g',[
  `Salbutamol spray: ${c(Math.max(2,Math.min(10,Math.round(w/2.5))),0,'jatos')} a cada 20 min`,
  `Sulfato de magnésio 50 mg/kg: ${cm(50*w,2000,0,'mg')}`+pp('magnesio',Math.min(50*w,2000),'p'),
  `Adrenalina nebulizada (crupe) 0,5 mL/kg da ampola pura: ${cm(0.5*w,5,1,'mL')}`,
  `Dexametasona 0,6 mg/kg: ${cm(0.6*w,16,1,'mg')}`+pp('dexametasona',Math.min(0.6*w,16),'p'),
  `Naloxona 0,1 mg/kg: ${cm(0.1*w,2,2,'mg')}`+pp('naloxona',Math.min(0.1*w,2),'p')])
 ].join('');
}
V.sala=()=>{const w=salaMode=='a'?S.w:S.wp;
 return `<h2 class="sec">Sala vermelha</h2><p class="lead">Doses de emergência já calculadas pelo peso, sem abrir tema por tema.</p>
 <div class="sala-top"><div class="chips" style="margin:0"><button class="chip ${salaMode=='a'?'on':''}" data-sala="a">Adulto</button><button class="chip ${salaMode=='p'?'on':''}" data-sala="p">Criança</button></div>
 <div class="wbox"><button data-wstep="-5">−5</button><button data-wstep="-1">−1</button><input id="salaW" type="number" inputmode="decimal" value="${w}"><span>kg</span><button data-wstep="1">+1</button><button data-wstep="5">+5</button></div></div>
 <div class="sgrid">${salaMode=='a'?salaAdulto(w):salaPed(w)}</div>
 <div class="b-src">💉 = apresentação, como diluir e quantos mL aspirar. Confira a ampola do seu serviço (existe mais de uma concentração de alguns produtos).</div>`};
document.addEventListener('click',e=>{const t=e.target;
 if(t.dataset.sala){salaMode=t.dataset.sala;rerender();return}
 if(t.dataset.wstep){const k=salaMode=='a'?'w':'wp';const n=Math.max(0.5,Math.round((+S[k]+ +t.dataset.wstep)*10)/10);S[k]=n;save();syncInputs();rerender()}});
document.addEventListener('input',e=>{if(e.target.id=='salaW')setW(salaMode=='a'?'w':'wp',e.target.value,'#salaW')});

/* ================= RECEITA ================= */
if(!Array.isArray(S.rx))S.rx=[];
let rxPac='';
function rxAdd(txt){txt=txt.replace(/\s+/g,' ').trim();if(!txt)return;S.rx.push(txt);save();updRxBadge();toast('Adicionado à receita ('+S.rx.length+')')}
function updRxBadge(){const a=document.querySelector('#nav a[href="#receita"]');if(a){let s=a.querySelector('.badge');if(!s){s=document.createElement('span');s.className='badge';a.appendChild(s)}s.textContent=S.rx.length||'';s.style.display=S.rx.length?'':'none'}}
function hoje(){const d=new Date();return d.toLocaleDateString('pt-BR')}
V.receita=()=>`<h2 class="sec no-print">Montar receita</h2><p class="lead no-print">Toque em <b>＋</b> nos itens de "Receita para casa" dos temas ou em "Adicionar à receita" nos medicamentos. Edite aqui, depois copie ou imprima.</p>
 <div class="panel no-print"><div class="fields">
  <div class="fld"><label>Paciente</label><input id="rxPac" value="${esc(rxPac)}" placeholder="Nome do paciente"></div>
  <div class="fld"><label>Médica(o)</label><input id="rxMed" value="${esc(S.medico||'')}"></div>
  <div class="fld"><label>CRM</label><input id="rxCrm" value="${esc(S.crm||'')}"></div>
 </div>
 <div id="rxList">${S.rx.map((t,i)=>`<div class="rxi"><span class="rxn">${i+1}.</span><textarea data-rxi="${i}" rows="2">${esc(t)}</textarea><div class="rxb"><button data-rxup="${i}" title="Subir">↑</button><button data-rxdn="${i}" title="Descer">↓</button><button data-rxdel="${i}" title="Remover">✕</button></div></div>`).join('')||'<p style="color:var(--mut)">Nenhum item ainda.</p>'}</div>
 <div class="rxi"><span class="rxn">+</span><textarea id="rxNovo" rows="2" placeholder="Escrever item livre (ex.: Dipirona 1 g — 1 cp VO 6/6h se dor)"></textarea><div class="rxb"><button id="rxAddBtn">Adicionar</button></div></div>
 <div class="fld" style="margin-top:10px"><label>Orientações (opcional)</label><textarea id="rxOri" rows="2" style="width:100%">${esc(S.rxOri||'')}</textarea></div>
 <div class="chips" style="margin-top:12px"><button class="chip on" id="rxCopy">Copiar texto</button><button class="chip" id="rxPrint">Imprimir</button><button class="chip" id="rxClear">Nova receita (limpar)</button></div></div>
 <div class="rx-sheet" id="rxSheet">${rxSheet()}</div>`;
function rxSheet(){return `<div class="rx-h"><b>Receituário</b><span>${hoje()}</span></div><p><b>Paciente:</b> ${esc(rxPac)||'________________________________'}</p><p style="margin:10px 0 4px"><b>Uso oral / conforme indicado</b></p><ol>${S.rx.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>${S.rxOri?`<p><b>Orientações:</b> ${esc(S.rxOri)}</p>`:''}<div class="rx-sig">_______________________________<br>${esc(S.medico||'')}${S.crm?' — CRM '+esc(S.crm):''}</div>`}
function rxText(){return `RECEITUÁRIO — ${hoje()}\nPaciente: ${rxPac}\n\n`+S.rx.map((t,i)=>`${i+1}. ${t}`).join('\n')+(S.rxOri?`\n\nOrientações: ${S.rxOri}`:'')+(S.medico?`\n\n${S.medico}${S.crm?' — CRM '+S.crm:''}`:'')}
function rxRefresh(){const s=$('#rxSheet');if(s)s.innerHTML=rxSheet()}
document.addEventListener('click',e=>{const t=e.target;
 if(t.matches('[data-rx]')){const li=t.closest('li').cloneNode(true);li.querySelectorAll('button').forEach(b=>b.remove());rxAdd(li.textContent);return}
 if(t.matches('[data-rxall]')){t.closest('.blk').querySelectorAll('li').forEach(l=>{const c2=l.cloneNode(true);c2.querySelectorAll('button').forEach(b=>b.remove());rxAdd(c2.textContent)});return}
 if(t.matches('[data-rxmed]')){const m=MEDS.find(x=>x.n==t.dataset.rxmed);rxAdd(m.n+' — '+strip(arr(m.vo,S.w)));return}
 if(t.dataset.rxdel!==undefined){S.rx.splice(+t.dataset.rxdel,1);save();updRxBadge();rerender();return}
 if(t.dataset.rxup!==undefined){const i=+t.dataset.rxup;if(i>0){[S.rx[i-1],S.rx[i]]=[S.rx[i],S.rx[i-1]];save();rerender()}return}
 if(t.dataset.rxdn!==undefined){const i=+t.dataset.rxdn;if(i<S.rx.length-1){[S.rx[i+1],S.rx[i]]=[S.rx[i],S.rx[i+1]];save();rerender()}return}
 if(t.id=='rxAddBtn'){const v=$('#rxNovo').value;if(v.trim()){rxAdd(v);rerender()}return}
 if(t.id=='rxCopy'){const txt=rxText();(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('Receita copiada'),()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Receita copiada')}catch(x){}ta.remove()});return}
 if(t.id=='rxPrint'){try{window.print()}catch(x){toast('Impressão indisponível aqui; use Copiar')}return}
 if(t.id=='rxClear'){S.rx=[];S.rxOri='';rxPac='';save();updRxBadge();rerender();toast('Receita limpa')}
});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.rxi!==undefined){S.rx[+t.dataset.rxi]=t.value;save();rxRefresh();return}
 if(t.id=='rxPac'){rxPac=t.value;rxRefresh()}
 if(t.id=='rxMed'){S.medico=t.value;save();rxRefresh()}
 if(t.id=='rxCrm'){S.crm=t.value;save();rxRefresh()}
 if(t.id=='rxOri'){S.rxOri=t.value;save();rxRefresh()}});
