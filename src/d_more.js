/* ================= MAIS: backup, gestação/amamentação, dose de criança, gotejamento, documentos, calculadora no tema ================= */
document.head.insertAdjacentHTML('beforeend',`<style>
.gl{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0}
.gb{font-size:.78rem;font-weight:600;border-radius:999px;padding:3px 10px;border:1px solid transparent}
.gb.ok{background:#dcfce7;color:#166534;border-color:#86efac}.gb.c{background:#fef9c3;color:#854d0e;border-color:#fde047}.gb.x{background:#fee2e2;color:#991b1b;border-color:#fca5a5}
[data-theme=dark] .gb.ok{background:#14532d;color:#bbf7d0}[data-theme=dark] .gb.c{background:#713f12;color:#fef08a}[data-theme=dark] .gb.x{background:#7f1d1d;color:#fecaca}
.gtbl{width:100%;border-collapse:collapse;font-size:.85rem}.gtbl td{padding:5px 6px;border-top:1px solid var(--line);vertical-align:top}
.cemb>summary{cursor:pointer;font-weight:600;padding:8px 0;list-style:none}.cemb>summary::-webkit-details-marker{display:none}
.cemb .panel{margin:6px 0 0;box-shadow:none}
.bk textarea{width:100%;min-height:110px;font:inherit;font-size:.8rem;border:1px solid var(--line);border-radius:8px;padding:8px;background:var(--card);color:inherit;box-sizing:border-box;word-break:break-all}
</style>`);

/* ---------- 1. Backup ---------- */
MODS.splice(MODS.findIndex(m=>m.k=='notas')+1,0,{k:'dados',n:'Backup dos meus dados',ic:'💾',d:'Leve seus textos, salvos e anotações para outro aparelho.'});
function bkCode(){const j=JSON.stringify({v:1,em:new Date().toISOString(),S});return btoa(unescape(encodeURIComponent(j)))}
function bkRead(txt){txt=txt.trim();let o;try{o=JSON.parse(txt)}catch(e){o=JSON.parse(decodeURIComponent(escape(atob(txt.replace(/\s+/g,'')))))}return o.S?o:{S:o}}
V.dados=()=>{const n=x=>(x||[]).length;const ed=Object.keys(S.mt||{}).length;
 return `<h2 class="sec">💾 Backup dos meus dados</h2><p class="lead">Tudo que você personaliza fica guardado só neste aparelho e neste navegador. Use o backup para passar do celular para o computador (ou o contrário), trocar de celular ou não perder nada se limpar o navegador.</p>
 <div class="panel bk"><h3>Neste aparelho agora</h3><ul><li>${n(S.favs)} temas salvos · ${n(S.mc)} textos criados · ${ed} textos editados</li><li>${n(S.notes)} erros anotados · pesos ${fmt(S.w)} kg / ${fmt(S.wp)} kg${S.medico?` · assinatura: ${esc(S.medico)}`:''}</li></ul>
 <h3>1. Guardar</h3><div class="mtools"><button class="copy" data-bkcopy>📋 Copiar código</button><button class="copy" data-bkfile>⬇️ Baixar arquivo</button></div>
 <small>O código pode ser colado numa conversa sua no WhatsApp ou nas Notas. Ele contém seu nome/CRM se você preencheu a assinatura.</small>
 <h3 style="margin-top:16px">2. Restaurar em outro aparelho</h3><textarea id="bkIn" placeholder="Cole aqui o código…"></textarea>
 <div class="mtools"><button class="copy" data-bkimp>✅ Restaurar código colado</button><label class="copy" style="cursor:pointer">📂 Abrir arquivo<input type="file" id="bkF" accept=".json,.txt,application/json,text/plain" hidden></label></div>
 <small>Restaurar substitui os dados deste aparelho pelos do backup.</small></div>`};
function bkApply(txt){let o;try{o=bkRead(txt)}catch(e){toast('Código inválido');return}
 if(!o.S||typeof o.S!='object'){toast('Código inválido');return}
 if(!confirm('Substituir os dados deste aparelho pelos do backup?'))return;
 try{localStorage.setItem('rxbolso',JSON.stringify(Object.assign({},S,o.S)))}catch(e){toast('Não deu para salvar');return}
 toast('Restaurado');setTimeout(()=>location.reload(),600)}
document.addEventListener('click',e=>{const t=e.target;
 if(t.matches('[data-bkcopy]')){const c=bkCode();(navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(()=>toast('Código copiado'),()=>{const i=document.getElementById('bkIn');i.value=c;i.select();toast('Selecione e copie o código')});return}
 if(t.matches('[data-bkfile]')){const b=new Blob([bkCode()],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='prescricao-de-bolso-backup-'+new Date().toISOString().slice(0,10)+'.txt';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);return}
 if(t.matches('[data-bkimp]')){bkApply(document.getElementById('bkIn').value);return}});
document.addEventListener('change',e=>{if(e.target.id!='bkF')return;const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>bkApply(r.result);r.readAsText(f)});

/* ---------- 2. Gestação e amamentação ---------- */
// g/l: ok = pode usar · c = cautela/só se necessário · x = evitar/contraindicado
const GL={
'AAS (ácido acetilsalicílico)':['c','c','Dose baixa (100–150 mg) é indicada na prevenção de pré-eclâmpsia; como analgésico, evitar, sobretudo no 3º tri.'],
'Acetilcisteína':['ok','ok'],'Aciclovir':['ok','ok'],'Adenosina':['ok','ok'],'Adrenalina':['ok','ok','Na anafilaxia/PCR, usar sem hesitar.'],'Albumina 20%':['ok','ok'],
'Alopurinol':['c','ok'],'Alteplase':['c','ok','Indicação grave (TEP maciço, AVC): risco-benefício.'],'Amicacina':['c','ok','Ototoxicidade fetal: só se necessário.'],
'Amiodarona':['x','x','Hipotireoidismo fetal: só arritmia grave sem alternativa.'],'Amitriptilina':['c','ok'],'Amoxicilina':['ok','ok'],'Amoxicilina-clavulanato':['ok','ok'],
'Ampicilina':['ok','ok'],'Ampicilina-sulbactam':['ok','ok'],'Anfotericina B lipossomal':['c','c'],'Anlodipino':['c','ok'],'Apixabana':['x','x','Usar enoxaparina.'],
'Atenolol':['c','c','Restrição de crescimento: preferir metildopa, nifedipino ou labetalol.'],'Atorvastatina':['x','x','Suspender na gestação.'],'Atropina':['ok','ok'],
'Azitromicina':['ok','ok'],'Benzilpenicilina benzatina':['ok','ok','Único tratamento eficaz para a sífilis na gestação.'],'Bicarbonato de sódio 8,4%':['ok','ok'],
'Bisoprolol':['c','c'],'Bromoprida':['c','c','Poucos dados: preferir metoclopramida ou ondansetrona após o 1º tri.'],'Budesonida-formoterol':['ok','ok'],
'Captopril':['x','ok','IECA: contraindicado na gestação (lesão renal fetal). Na amamentação pode.'],'Carbamazepina':['x','ok','Teratogênica (tubo neural). Não suspender sem neurologia; ácido fólico 5 mg.'],
'Carvão ativado':['ok','ok'],'Carvedilol':['c','c'],'Cefalexina':['ok','ok'],'Cefazolina':['ok','ok'],'Cefepima':['ok','ok'],'Ceftazidima-avibactam':['c','c'],'Ceftriaxona':['ok','ok'],
'Cetamina':['c','c'],'Cetoprofeno':['x','c','AINE: evitar; contraindicado a partir de 20 semanas (oligoâmnio, fechamento do canal arterial). Na amamentação, prefira ibuprofeno.'],
'Ciclobenzaprina':['c','c'],'Ciprofloxacino':['c','c','Evitar se houver alternativa.'],'Claritromicina':['c','ok','Preferir azitromicina na gestação.'],'Clindamicina':['ok','ok'],
'Clonazepam':['c','c','Sedação no RN; usar a menor dose pelo menor tempo.'],'Clopidogrel':['c','c'],'Cloreto de potássio 19,1%':['ok','ok'],'Colchicina':['c','ok'],
'Complexo protrombínico (4 fatores)':['c','ok'],'Dabigatrana':['x','x','Usar enoxaparina.'],'Dapagliflozina':['x','x'],'Dexametasona':['ok','ok','Também usada para maturação pulmonar fetal.'],
'Dexclorfeniramina':['ok','c','Pode sedar o lactente; preferir loratadina.'],'Dexmedetomidina':['c','c'],'Diazepam':['c','c','Sedação/hipotonia no RN.'],
'Diclofenaco':['x','c','AINE: evitar; contraindicado a partir de 20 semanas.'],'Digoxina':['ok','ok'],'Diltiazem':['c','ok'],'Dimenidrinato':['ok','c'],
'Dipirona':['c','c','Evitar no 1º e no 3º tri; preferir paracetamol. Uso pontual no 2º tri é aceitável.'],'Dobutamina':['c','ok'],'Domperidona':['c','ok'],
'Doxiciclina':['x','c','Dentes e ossos fetais. Na amamentação, curso curto é aceitável.'],'Enalapril':['x','ok','IECA: contraindicado na gestação; na amamentação é o IECA de escolha.'],
'Enoxaparina':['ok','ok','Anticoagulante de escolha na gestação.'],'Ertapenem':['c','ok'],'Escitalopram':['c','ok','Na gestação, sertralina é a mais estudada.'],
'Escopolamina (butilbrometo)':['ok','c'],'Esmolol':['c','c'],'Espironolactona':['x','ok'],'Etomidato':['c','ok'],
'Fenitoína':['x','ok','Teratogênica; na crise convulsiva aguda, usar se necessário. Eclâmpsia: sulfato de magnésio.'],'Fenobarbital':['c','c'],'Fentanil':['c','ok'],
'Fexofenadina':['c','ok','Preferir loratadina.'],'Fluconazol':['c','ok','Dose única de 150 mg tem baixo risco; evitar doses altas ou prolongadas. Candidíase vaginal: preferir creme.'],
'Flumazenil':['c','c'],'Fosfomicina':['ok','ok','Boa opção para cistite na gestante.'],'Furosemida':['c','c'],'Gabapentina':['c','ok'],'Gentamicina':['c','ok'],
'Glicose 50%':['ok','ok'],'Gluconato de cálcio 10%':['ok','ok'],'Haloperidol':['c','c'],'Heparina não fracionada':['ok','ok'],
'Hidralazina':['ok','ok','Escolha na crise hipertensiva da gestante.'],'Hidroclorotiazida':['c','c'],'Hidrocortisona':['ok','ok'],
'Ibuprofeno':['x','ok','AINE: evitar; contraindicado a partir de 20 semanas. Na amamentação é o AINE de escolha.'],'Insulina regular':['ok','ok'],'Ipratrópio':['ok','ok'],
'Isossorbida, dinitrato':['c','c'],'Ivermectina':['x','c','Evitar na gestação; escabiose: permetrina.'],'Lactulose':['ok','ok'],
'Levetiracetam':['ok','ok','Anticonvulsivante preferido na gestação.'],'Levofloxacino':['c','c'],'Levotiroxina':['ok','ok','A dose costuma subir na gestação.'],
'Lidocaína':['ok','ok'],'Linezolida':['c','c'],'Loratadina':['ok','ok','Anti-histamínico de escolha.'],'Losartana':['x','c','BRA: contraindicado na gestação.'],
'Manitol 20%':['c','ok'],'Meropenem':['c','ok'],'Metformina':['ok','ok'],'Metilprednisolona':['ok','ok'],'Metoclopramida':['ok','ok'],'Metoprolol':['c','ok'],
'Metronidazol':['ok','c','Dose única de 2 g: suspender a amamentação por 12–24 h. Esquema de 7 dias: pode amamentar.'],'Midazolam':['c','c'],
'Morfina':['c','c','Perto do parto: depressão respiratória no RN.'],'Naloxona':['ok','ok'],'Naproxeno':['x','c','AINE: evitar; contraindicado a partir de 20 semanas.'],
'Nifedipino retard':['ok','ok','Anti-hipertensivo de escolha na gestação.'],'Nitrofurantoína':['c','c','Evitar a termo (≥ 38 sem). Amamentação: evitar se RN < 1 mês, prematuro ou G6PD.'],
'Nitroglicerina':['c','c'],'Nitroprussiato de sódio':['x','c','Tiocianato fetal: só se refratário.'],'Noradrenalina':['c','c','No choque, usar sem hesitar.'],'Octreotida':['c','c'],
'Olanzapina':['c','c'],'Omeprazol':['ok','ok'],'Ondansetrona':['c','ok','Preferir após o 1º tri; antes, metoclopramida/dimenidrinato.'],'Oseltamivir':['ok','ok','Gestante com gripe: tratar sempre.'],
'Oxacilina':['ok','ok'],'Paracetamol':['ok','ok','Analgésico e antitérmico de escolha.'],'Piperacilina-tazobactam':['ok','ok'],'Polietilenoglicol 4000':['ok','ok'],'Polimixina B':['c','c'],
'Prednisona':['ok','ok'],'Pregabalina':['c','c'],'Prometazina':['c','c'],'Propofol':['c','ok'],'Propranolol':['c','ok'],'Rivaroxabana':['x','x','Usar enoxaparina.'],
'Rocurônio':['c','ok'],'Salbutamol':['ok','ok'],'Sulfametoxazol-trimetoprima':['c','c','Evitar no 1º tri (antifolato) e a termo (kernicterus). Amamentação: evitar se RN < 2 meses ou ictérico.'],
'Sulfato de magnésio 50%':['ok','ok','Neuroproteção e prevenção de eclâmpsia.'],'Succinilcolina':['c','ok'],'Sugamadex':['c','ok'],'Tansulosina':['c','c'],'Tenecteplase':['c','ok'],
'Terlipressina':['x','c'],'Tiamina':['ok','ok'],'Ticagrelor':['c','c'],'Tramadol':['c','c'],'Valaciclovir':['ok','ok'],'Vancomicina':['ok','ok'],
'Varfarina':['x','ok','Embriopatia: trocar por enoxaparina. Na amamentação pode.'],'Vasopressina':['c','c'],'Vitamina K (fitomenadiona)':['ok','ok'],'Ácido tranexâmico':['ok','ok'],
'Protamina':['c','ok'],'Idarucizumabe':['c','c'],'Cefuroxima':['ok','ok'],'Ceftazidima':['ok','ok'],'Penicilina G cristalina':['ok','ok'],'Micafungina':['c','c'],'Daptomicina':['c','c'],
'Teicoplanina':['c','c'],'Quetiapina':['c','c'],'Risperidona':['c','c'],'Sertralina':['ok','ok','Antidepressivo de escolha na gestação e amamentação.'],'Clonidina':['c','c'],
'Metildopa':['ok','ok','Anti-hipertensivo de escolha na gestação.'],'Pantoprazol':['ok','ok'],'Insulina NPH':['ok','ok'],'Insulina glargina':['ok','ok'],
'Cetorolaco':['x','c','AINE: evitar; contraindicado a partir de 20 semanas.'],'Tenoxicam':['x','c','AINE: evitar; contraindicado a partir de 20 semanas.'],
'Codeína':['c','x','Amamentação: evitar (metabolizadoras ultrarrápidas → depressão respiratória no bebê).'],'Hidroxizina':['c','c','Evitar no 1º tri.'],'Prednisolona':['ok','ok'],
'Budesonida inalatória':['ok','ok','Corticoide inalatório de escolha.'],'Montelucaste':['ok','ok'],'Loperamida':['c','ok'],'Bisacodil':['ok','ok'],'Nistatina':['ok','ok'],
'Albendazol':['x','ok','Evitar na gestação (sobretudo 1º tri).'],'Permetrina':['ok','ok','Escabiose na gestante: escolha.'],'Propiltiouracil':['ok','c','Preferido no 1º tri; depois, metimazol.'],
'Metimazol':['c','ok','Evitar no 1º tri; preferido a partir do 2º.'],'Sulfato ferroso':['ok','ok'],'Ácido fólico':['ok','ok'],'Cianocobalamina (B12)':['ok','ok'],'Hidroxocobalamina':['c','c'],'Fosfato de potássio':['ok','ok']};
const GLT={ok:'pode usar',c:'cautela / só se necessário',x:'evitar'};
function glBadges(m){const g=GL[m.n];if(!g)return '';return `<div class="gl"><span class="gb ${g[0]}">🤰 Gestação: ${GLT[g[0]]}</span><span class="gb ${g[1]}">🤱 Amamentação: ${GLT[g[1]]}</span></div>${g[2]?`<div style="font-size:.85rem;margin-top:4px">${g[2]}</div>`:''}`}

/* ---------- 3. Dose de criança no A–Z ---------- */
const mlx=(mg,conc,d=1)=>`<span class="calc">${fmt(mg/conc,d)} mL</span>`;
const mx=(x,m)=>Math.min(x,m);
const PD={
'Dipirona':w=>{const d=mx(20*w,1000);return `20 mg/kg/dose 6/6h = ${c(d,0,'mg')} → solução 50 mg/mL ${mlx(d,50)} ou gotas 500 mg/mL ${c(d/25,0,'gotas')}. Evitar &lt; 3 meses ou &lt; 5 kg.`},
'Paracetamol':w=>`10–15 mg/kg/dose 6/6h = ${cr(mx(10*w,750),mx(15*w,750),0,'mg')} → gotas 200 mg/mL ${c(mx(w,35),0,'gotas')} (1 gota/kg, máx. 35) · máx. 75 mg/kg/dia.`,
'Ibuprofeno':w=>{const d=mx(10*w,400);return `5–10 mg/kg/dose 6/6–8/8h = ${c(d,0,'mg')} → gotas 50 mg/mL ${c(mx(2*w,40),0,'gotas')} ou 100 mg/mL ${c(mx(w,40),0,'gotas')}. A partir de 6 meses.`},
'Amoxicilina':w=>`50 mg/kg/dia 8/8h: ${c(mx(50*w/3,500),0,'mg')}/dose = ${mlx(mx(50*w/3,500),50)} (250 mg/5 mL) · OMA/PAC 90 mg/kg/dia 12/12h: ${c(mx(45*w,1000),0,'mg')}/dose = ${mlx(mx(45*w,1000),80)} (400 mg/5 mL).`,
'Amoxicilina-clavulanato':w=>{const d=mx(45*w,875);return `90 mg/kg/dia de amoxicilina 12/12h (OMA/sinusite) = ${c(d,0,'mg')}/dose → 400+57 mg/5 mL ${mlx(d,80)} · dose habitual 50 mg/kg/dia: ${mlx(mx(25*w,875),80)} 12/12h.`},
'Azitromicina':w=>{const d=mx(10*w,500);return `10 mg/kg 1x/dia por 3 dias (ou 5 dias se faringite: 12 mg/kg) = ${c(d,0,'mg')} → 200 mg/5 mL ${mlx(d,40)}.`},
'Cefalexina':w=>{const d=mx(12.5*w,500);return `50 mg/kg/dia 6/6h = ${c(d,0,'mg')}/dose → 250 mg/5 mL ${mlx(d,50)} (celulite/ITU: até 100 mg/kg/dia).`},
'Cefuroxima':w=>{const d=mx(15*w,500);return `30 mg/kg/dia 12/12h = ${c(d,0,'mg')}/dose → 250 mg/5 mL ${mlx(d,50)}.`},
'Claritromicina':w=>{const d=mx(7.5*w,500);return `15 mg/kg/dia 12/12h = ${c(d,0,'mg')}/dose → 250 mg/5 mL ${mlx(d,50)}.`},
'Ceftriaxona':w=>`50–100 mg/kg/dia (1x ou 12/12h) = ${cr(mx(50*w,2000),mx(100*w,4000),0,'mg')}/dia (meningite 100 mg/kg/dia, máx. 4 g). Evitar em RN com icterícia ou com cálcio EV.`,
'Ampicilina':w=>`50 mg/kg/dose 6/6h = ${c(mx(50*w,2000),0,'mg')} EV · meningite 75–100 mg/kg/dose 6/6h (máx. 2 g).`,
'Oxacilina':w=>`50 mg/kg/dose 6/6h = ${c(mx(50*w,2000),0,'mg')} EV.`,
'Clindamicina':w=>`10 mg/kg/dose 8/8h = ${c(mx(10*w,600),0,'mg')} (VO ou EV).`,
'Gentamicina':w=>`5–7,5 mg/kg 1x/dia = ${cr(5*w,7.5*w,0,'mg')} EV/IM (RN: ver dose neonatal).`,
'Vancomicina':w=>`15 mg/kg/dose 6/6h = ${c(mx(15*w,1000),0,'mg')} EV em 60 min.`,
'Sulfametoxazol-trimetoprima':w=>{const t=mx(4*w,160);return `8 mg/kg/dia de TMP 12/12h = ${c(t,0,'mg')} TMP/dose → 200+40 mg/5 mL ${mlx(t,8)}. A partir de 2 meses.`},
'Metronidazol':w=>{const d=mx(10*w,500);return `30 mg/kg/dia 8/8h = ${c(d,0,'mg')}/dose → 40 mg/mL ${mlx(d,40)} · giardíase 15 mg/kg/dia por 5–7 dias.`},
'Nitrofurantoína':w=>`5–7 mg/kg/dia 6/6h = ${c(mx(1.5*w,100),0,'mg')}/dose → 5 mg/mL ${mlx(mx(1.5*w,100),5)} · profilaxia 1–2 mg/kg à noite.`,
'Aciclovir':w=>{const d=mx(20*w,800);return `Varicela VO 20 mg/kg/dose 6/6h por 5 dias = ${c(d,0,'mg')} → 200 mg/5 mL ${mlx(d,40)} · EV 10–20 mg/kg 8/8h.`},
'Oseltamivir':w=>{const d=w<=15?30:w<=23?45:w<=40?60:75;return `${w<10?`&lt; 1 ano: 3 mg/kg = ${c(3*w,0,'mg')} 12/12h. `:''}≥ 1 ano: ${c(d,0,'mg')} 12/12h por 5 dias → 6 mg/mL ${mlx(w<10?3*w:d,6)}.`},
'Benzilpenicilina benzatina':w=>`${w<27?c(600000,0,'UI'):c(1200000,0,'UI')} IM dose única (faringite: &lt; 27 kg 600.000 UI; ≥ 27 kg 1.200.000 UI).`,
'Prednisolona':w=>{const d=mx(2*w,40);return `1–2 mg/kg/dia (máx. 40 mg) = ${c(d,0,'mg')} → 3 mg/mL ${mlx(d,3)} 1x/dia.`},
'Prednisona':w=>`1–2 mg/kg/dia (máx. 40 mg) = ${c(mx(2*w,40),0,'mg')}.`,
'Dexametasona':w=>`Crupe 0,15–0,6 mg/kg (máx. 16 mg) = ${cr(0.15*w,mx(0.6*w,16),1,'mg')} VO/IM/EV → 4 mg/mL ${mlx(mx(0.6*w,16),4)} · elixir 0,1 mg/mL ${mlx(mx(0.15*w,16),0.1)} (dose 0,15).`,
'Hidrocortisona':w=>`Asma/anafilaxia 4–5 mg/kg = ${c(mx(5*w,200),0,'mg')} EV 6/6h (máx. 200 mg).`,
'Metilprednisolona':w=>`1–2 mg/kg/dia = ${c(mx(2*w,60),0,'mg')} EV.`,
'Ondansetrona':w=>`0,15 mg/kg = ${c(mx(0.15*w,8),1,'mg')} → 2 mg/mL ${mlx(mx(0.15*w,8),2)} EV · VO: 8–15 kg 2 mg; 15–30 kg 4 mg; &gt; 30 kg 8 mg.`,
'Salbutamol':w=>`Spray 100 mcg com espaçador: ${c(mx(Math.round(w/2),10),0,'jatos')} (1 jato/2 kg, máx. 10) · nebulização 0,15 mg/kg = ${c(Math.min(Math.max(0.15*w,2.5),5),1,'mg')} → 5 mg/mL ${mlx(Math.min(Math.max(0.15*w,2.5),5),5,2)}.`,
'Ipratrópio':w=>`Nebulização com salbutamol: ${w<20?c(250,0,'mcg')+' = 20 gotas':c(500,0,'mcg')+' = 40 gotas'} (0,25 mg/mL).`,
'Sulfato de magnésio 50%':w=>`Asma grave 25–50 mg/kg (máx. 2 g) = ${c(mx(50*w,2000),0,'mg')} → ${mlx(mx(50*w,2000),500)} de MgSO4 50% diluído em SF, em 20 min.`,
'Budesonida inalatória':w=>`Crupe: 2 mg nebulizado (dose única).`,
'Loratadina':w=>`${w<30?c(5,0,'mg')+' = 5 mL (1 mg/mL)':c(10,0,'mg')+' = 10 mL ou 1 cp'} 1x/dia. A partir de 2 anos.`,
'Dexclorfeniramina':w=>`0,15 mg/kg/dia 8/8h = ${c(mx(0.05*w,2),2,'mg')}/dose → 0,4 mg/mL ${mlx(mx(0.05*w,2),0.4)}. Evitar &lt; 2 anos.`,
'Hidroxizina':w=>`0,5–1 mg/kg/dose 8/8h = ${c(mx(w,25),0,'mg')} → 2 mg/mL ${mlx(mx(w,25),2)}.`,
'Ivermectina':w=>w<15?'Contraindicada &lt; 15 kg.':`200 mcg/kg = ${ivermec(w)}, dose única; repetir em 7–10 dias.`,
'Albendazol':w=>`≥ 2 anos 400 mg dose única (1–2 anos: 200 mg) · estrongiloidíase/teníase: 400 mg/dia por 3 dias.`,
'Omeprazol':w=>`1 mg/kg/dia = ${c(mx(w,40),0,'mg')} 1x/dia em jejum.`,
'Nistatina':w=>`100.000 UI/mL: ${w<10?'1–2 mL':'4–6 mL'} 6/6h (metade em cada lado da boca) por 7–14 dias.`,
'Lactulose':w=>`0,5–1 mL/kg/dia = ${cr(0.5*w,mx(w,30),0,'mL')}/dia em 1–2 tomadas.`,
'Polietilenoglicol 4000':w=>`Manutenção 0,4–0,8 g/kg/dia = ${cr(0.4*w,0.8*w,1,'g')} · desimpactação 1–1,5 g/kg/dia por 3–6 dias.`,
'Sulfato ferroso':w=>`Tratamento 3–5 mg/kg/dia de ferro elementar = ${c(mx(4*w,60),0,'mg')} → gotas 25 mg/mL (1,25 mg/gota) ${c(mx(4*w,60)/1.25,0,'gotas')}/dia · profilaxia 1 mg/kg/dia.`,
'Dimenidrinato':w=>`≥ 2 anos 1–1,25 mg/kg/dose 6/6h = ${c(mx(1.25*w,50),0,'mg')} (gotas 25 mg/mL: ${mlx(mx(1.25*w,50),25)}).`,
'Diazepam':w=>`EV 0,2–0,3 mg/kg = ${c(mx(0.3*w,10),1,'mg')} → 5 mg/mL ${mlx(mx(0.3*w,10),5)} · retal 0,5 mg/kg = ${c(mx(0.5*w,20),1,'mg')}.`,
'Midazolam':w=>`Crise: IM/intranasal 0,2 mg/kg = ${c(mx(0.2*w,10),1,'mg')} → 5 mg/mL ${mlx(mx(0.2*w,10),5,2)} · EV 0,1–0,2 mg/kg.`,
'Fenobarbital':w=>`Ataque 20 mg/kg = ${c(mx(20*w,1000),0,'mg')} EV em 20 min → 100 mg/mL ${mlx(mx(20*w,1000),100)}.`,
'Fenitoína':w=>`Ataque 20 mg/kg = ${c(mx(20*w,1500),0,'mg')} EV (≤ 1 mg/kg/min, em SF) → 50 mg/mL ${mlx(mx(20*w,1500),50)}.`,
'Levetiracetam':w=>`Ataque 40–60 mg/kg = ${c(mx(60*w,4500),0,'mg')} EV em 15 min → 100 mg/mL ${mlx(mx(60*w,4500),100)}.`,
'Adrenalina':w=>`Anafilaxia IM 0,01 mg/kg = ${c(mx(0.01*w,0.5),2,'mg')} → 1 mg/mL ${mlx(mx(0.01*w,0.5),1,2)} · PCR EV 0,01 mg/kg = ${c(mx(0.01*w,1),2,'mg')} → 1 mL + 9 mL SF (0,1 mg/mL) ${mlx(mx(0.01*w,1),0.1)}.`,
'Atropina':w=>`0,02 mg/kg (máx. 0,5 mg) = ${c(mx(0.02*w,0.5),2,'mg')} → 0,25 mg/mL ${mlx(mx(0.02*w,0.5),0.25,2)}.`,
'Amiodarona':w=>`5 mg/kg = ${c(mx(5*w,300),0,'mg')} → 50 mg/mL ${mlx(mx(5*w,300),50)} (PCR: bolus; com pulso: em 20–60 min).`,
'Adenosina':w=>`0,1 mg/kg (máx. 6 mg) = ${c(mx(0.1*w,6),1,'mg')} → 3 mg/mL ${mlx(mx(0.1*w,6),3,2)}; 2ª dose 0,2 mg/kg (máx. 12 mg) = ${c(mx(0.2*w,12),1,'mg')}, em flush rápido.`,
'Bicarbonato de sódio 8,4%':w=>`1 mEq/kg = ${c(w,0,'mEq')} = ${mlx(w,1)} de 8,4% (diluir 1:1 em AD em &lt; 2 anos).`,
'Gluconato de cálcio 10%':w=>`0,5–1 mL/kg (máx. 20 mL) = ${cr(0.5*w,mx(w,20),1,'mL')} EV lento.`,
'Glicose 50%':w=>`Hipoglicemia: 0,5 g/kg → glicose 10% ${c(5*w,0,'mL')} (RN: 2 mL/kg de G10% = ${c(2*w,0,'mL')}). G50% só diluída.`,
'Naloxona':w=>`0,1 mg/kg (máx. 2 mg) = ${c(mx(0.1*w,2),2,'mg')} → 0,4 mg/mL ${mlx(mx(0.1*w,2),0.4)}.`,
'Flumazenil':w=>`0,01 mg/kg (máx. 0,2 mg) = ${c(mx(0.01*w,0.2),2,'mg')} → 0,1 mg/mL ${mlx(mx(0.01*w,0.2),0.1)}.`,
'Cetamina':w=>`Sedação EV 1–1,5 mg/kg = ${cr(w,1.5*w,0,'mg')} → 50 mg/mL ${mlx(1.5*w,50,2)} · IM 4 mg/kg = ${c(4*w,0,'mg')}.`,
'Fentanil':w=>`1–2 mcg/kg = ${cr(w,mx(2*w,100),0,'mcg')} EV → 50 mcg/mL ${mlx(mx(2*w,100),50,2)} · intranasal 1,5 mcg/kg = ${c(mx(1.5*w,100),0,'mcg')}.`,
'Morfina':w=>`0,05–0,1 mg/kg = ${cr(0.05*w,mx(0.1*w,5),1,'mg')} EV.`,
'Succinilcolina':w=>`1–2 mg/kg (lactente 2) = ${cr(w,2*w,0,'mg')} → 20 mg/mL ${mlx(2*w,20)}.`,
'Rocurônio':w=>`1–1,2 mg/kg = ${cr(w,1.2*w,0,'mg')} → 10 mg/mL ${mlx(1.2*w,10)}.`,
'Etomidato':w=>`0,3 mg/kg = ${c(mx(0.3*w,20),1,'mg')} → 2 mg/mL ${mlx(mx(0.3*w,20),2)}.`,
'Propofol':w=>`1–2 mg/kg = ${cr(w,2*w,0,'mg')} → 10 mg/mL ${mlx(2*w,10)}.`,
'Montelucaste':w=>`6 meses–5 anos: 4 mg (sachê/cp mastigável) · 6–14 anos: 5 mg · ≥ 15 anos: 10 mg, à noite.`,
'Permetrina':w=>`Loção 5% a partir de 2 meses: aplicar no corpo todo (incluindo couro cabeludo em lactente), retirar após 8–12 h, repetir em 7 dias.`};

/* ---- render: wrap medHTML ---- */
const _medHTML=medHTML;
medHTML=function(m){let h=_medHTML(m);const extra=(PD[m.n]?`<div class="blk b-ok"><h4>🧸 Criança · ${fmt(S.wp)} kg<button class="copy" data-cb>Copiar</button></h4><div>${PD[m.n](S.wp)}</div><small>Confira a concentração do frasco (mg/mL e gotas/mL variam entre marcas).</small></div>`:'')+(GL[m.n]?`<div class="blk"><h4>🤰 Gestação e amamentação</h4>${glBadges(m)}</div>`:'');
 const i=h.lastIndexOf('</div></details>');return i>0?h.slice(0,i)+extra+h.slice(i):h};

/* ---- filtro gestante na lista de medicamentos ---- */
let medG='';
const _Vmed=V.med;
V.med=(...a)=>{let h=_Vmed(...a);
 const chips=`<div class="chips" style="margin-top:8px"><button class="chip ${medG==''?'on':''}" data-medg="">Todos</button><button class="chip ${medG=='g'?'on':''}" data-medg="g">🤰 Pode na gestação</button><button class="chip ${medG=='l'?'on':''}" data-medg="l">🤱 Pode amamentando</button><button class="chip ${medG=='p'?'on':''}" data-medg="p">🧸 Tem dose de criança</button></div>`;
 h=h.replace('<div class="az">',chips+'<div class="az">');
 if(medG){const ok=m=>medG=='p'?!!PD[m.n]:(GL[m.n]&&GL[m.n][medG=='g'?0:1]=='ok');
  const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('details.topic').forEach(x=>{const n=x.querySelector('.t').childNodes[0].textContent.trim();const m=MEDS.find(y=>y.n==n);if(m&&!ok(m))x.remove()});
  d.querySelectorAll('h3.grp').forEach(g=>{const nx=g.nextElementSibling;if(!nx||nx.tagName=='H3')g.remove()});h=d.innerHTML}
 return h};
document.addEventListener('click',e=>{const t=e.target;if(t.matches('[data-medg]')){medG=t.dataset.medg;rerender()}});

/* ---- gestante/amamentando nos textos de adulto ---- */
S.gx=S.gx||'';
function findMeds(txt){const x=norm(txt);const out=[];MEDS.forEach(m=>{const keys=(typeof RENAL_ALIAS!='undefined'&&RENAL_ALIAS[m.n])||[norm(m.n).split(/[\s\-(,]/)[0]];if(!keys.some(k=>k.length>=5&&x.includes(k)))return;if(m.n=='Amoxicilina'&&x.includes('clavulan'))return;if(!out.includes(m))out.push(m)});return out}
const _meusBody2=meusBody;
meusBody=function(tp){let h=_meusBody2(tp);if(tp.p||!S.gx)return h;
 const all=(tp.blocks||[]).map((b,i)=>S.mt[tp.id+'#'+i]||(typeof b[1]=='function'?b[1](S.w).replace(/<[^>]+>/g,''):b[1])).join('\n');
 const ms=findMeds(all).filter(m=>GL[m.n]);if(!ms.length)return h;const k=S.gx=='g'?0:1;
 const box=`<div class="blk ${ms.some(m=>GL[m.n][k]=='x')?'b-al':''}"><h4>${S.gx=='g'?'🤰 Gestante':'🤱 Amamentando'}: remédios deste texto</h4><table class="gtbl">${ms.map(m=>`<tr><td><b>${m.n}</b></td><td><span class="gb ${GL[m.n][k]}">${GLT[GL[m.n][k]]}</span>${GL[m.n][2]?`<div style="font-size:.8rem;margin-top:3px">${GL[m.n][2]}</div>`:''}</td></tr>`).join('')}</table></div>`;
 return box+h};
const _Vmeus2=V.meus;
V.meus=(...a)=>{let h=_Vmeus2(...a);if(meusMode!='a')return h;
 return h.replace('<button class="chip" data-mnew>',`<span class="sxsw"><button data-gx="" class="${S.gx==''?'on':''}">—</button><button data-gx="g" class="${S.gx=='g'?'on':''}">🤰 Gestante</button><button data-gx="l" class="${S.gx=='l'?'on':''}">🤱 Amamentando</button></span><button class="chip" data-mnew>`)};
document.addEventListener('click',e=>{const t=e.target;if(t.matches('[data-gx]')){S.gx=t.dataset.gx;save();rerender()}});

/* ---------- 4. Gotejamento ---------- */
CALCS.push({id:'gotas',n:'Gotejamento: mL/h, gotas e microgotas',d:'Volume e tempo → mL/h, gotas/min e microgotas/min (sem bomba de infusão).',tags:['PS','Enfermaria','UTI','Pediatria'],e:'Fluidos e eletrólitos',
 fields:[{id:'vol',l:'Volume',u:'mL',v:500},{id:'tempo',l:'Tempo',u:'h',v:8}],
 r:v=>{if(!(v.vol>0&&v.tempo>0))return 'Preencha volume e tempo.';const mlh=v.vol/v.tempo;return `${big(fmt(mlh,1)+' mL/h')}<br>${big(fmt(mlh/3,0))} gotas/min (macrogotas, 20 gotas = 1 mL)<br>${big(fmt(mlh,0))} microgotas/min (60 microgotas = 1 mL)<br><small>Gotas/min = volume ÷ (tempo em h × 3) · microgotas/min = mL/h.</small>`}});

/* ---------- 5. Documentos e termos ---------- */
const DOCS=[
{id:'d-vaga',t:'Pedido de vaga / regulação',g:'Documentos e termos',kw:'regulacao central de leitos vaga transferencia samu solicitacao',blocks:[
['Solicitação de vaga',`SOLICITAÇÃO DE VAGA – CENTRAL DE REGULAÇÃO

PACIENTE: ____ | IDADE: ____ | SEXO: ____ | PESO: ____ KG
UNIDADE DE ORIGEM: ____ | DATA/HORA DA ADMISSÃO: ____
VAGA SOLICITADA: ( ) ENFERMARIA ( ) UTI ( ) SALA VERMELHA ( ) CIRURGIA ( ) ESPECIALIDADE: ____
MOTIVO DA SOLICITAÇÃO: ____

HIPÓTESE DIAGNÓSTICA: ____
RESUMO CLÍNICO: ____
COMORBIDADES: ____ | ALERGIAS: ____

SINAIS VITAIS ATUAIS: PA ____ MMHG | FC ____ BPM | FR ____ IRPM | SATO2 ____% EM ____ | TAX ____ °C | HGT ____ MG/DL | GLASGOW ____
SUPORTE EM USO: ( ) O2 ____ L/MIN ( ) VM ( ) DROGA VASOATIVA ____ ( ) SEDAÇÃO ____
DISPOSITIVOS: ( ) AVP ( ) CVC ( ) SVD ( ) SNG/SNE ( ) DRENO ( ) TOT Nº ____

EXAMES RELEVANTES: ____
CONDUTAS JÁ REALIZADAS: ____

MÉDICO(A) SOLICITANTE: ____ | CRM: ____ | CONTATO: ____`]],
fix:['Atualize a regulação sempre que o quadro mudar (piora, intubação, droga vasoativa): muda a prioridade.','Registre no prontuário o número da solicitação e cada contato com a central.']},
{id:'d-transf',t:'Relatório de transferência (acompanha o paciente)',g:'Documentos e termos',kw:'transferencia relatorio encaminhamento samu remocao',blocks:[
['Relatório',`RELATÓRIO MÉDICO DE TRANSFERÊNCIA

PACIENTE: ____ | IDADE: ____ | DATA: ____ | HORA: ____
ORIGEM: ____ → DESTINO: ____ | REGULAÇÃO Nº: ____ | MÉDICO(A) QUE ACEITOU: ____
MOTIVO DA TRANSFERÊNCIA: ____

HISTÓRIA: ____
EXAME FÍSICO NA SAÍDA: ____
SINAIS VITAIS NA SAÍDA: PA ____ MMHG | FC ____ BPM | FR ____ IRPM | SATO2 ____% | GLASGOW ____ | HGT ____ MG/DL
HIPÓTESES DIAGNÓSTICAS: ____

EXAMES: ____ (CÓPIAS ANEXAS)
MEDICAÇÕES ADMINISTRADAS (COM HORÁRIO): ____
EM CURSO NO TRANSPORTE: ____
DISPOSITIVOS: ____
INTERCORRÊNCIAS: ____
PENDÊNCIAS / O QUE FALTA FAZER: ____

TRANSPORTE: ( ) USA ( ) USB ( ) AMBULÂNCIA DA UNIDADE | ACOMPANHA: ( ) MÉDICO ( ) ENFERMAGEM ( ) FAMILIAR

MÉDICO(A): ____ | CRM: ____`],
['Registro no prontuário',`#TRANSFERÊNCIA: PACIENTE TRANSFERIDO PARA ____ ÀS ____, VIA REGULAÇÃO Nº ____, ACEITO POR DR(A). ____. SAI EM ____ (USA/USB), ACOMPANHADO DE ____. SINAIS VITAIS NA SAÍDA: PA ____ MMHG, FC ____ BPM, SATO2 ____%. ENTREGUE RELATÓRIO MÉDICO E CÓPIA DOS EXAMES.`]]},
{id:'d-recusatransf',t:'Termo de recusa de transferência regulada (saída por meios próprios)',g:'Documentos e termos',kw:'meios proprios sem regulacao recusa transferencia alta a pedido termo responsabilidade',blocks:[
['Termo',`TERMO DE RECUSA DE TRANSFERÊNCIA REGULADA E SAÍDA POR MEIOS PRÓPRIOS (ALTA A PEDIDO)

EU, ____, RG/CPF ____, NASCIDO(A) EM ____, ( ) PACIENTE ( ) RESPONSÁVEL LEGAL PELO(A) PACIENTE ____, GRAU DE PARENTESCO ____, DECLARO QUE:

1. FUI ATENDIDO(A) NESTE SERVIÇO, ____, EM ____, ÀS ____, COM HIPÓTESE DIAGNÓSTICA DE ____.
2. O(A) MÉDICO(A) ASSISTENTE, DR(A). ____, CRM ____, ME EXPLICOU, EM LINGUAGEM QUE ENTENDI, QUE A CONDUTA INDICADA É ____ (EX.: TRANSFERÊNCIA PARA SERVIÇO DE REFERÊNCIA VIA CENTRAL DE REGULAÇÃO, EM AMBULÂNCIA E COM ACOMPANHAMENTO DA EQUIPE DE SAÚDE).
3. FUI INFORMADO(A) DE QUE SAIR POR MEIOS PRÓPRIOS, SEM REGULAÇÃO E SEM TRANSPORTE ADEQUADO, PODE TRAZER RISCOS COMO: PIORA DO QUADRO NO TRAJETO, ATRASO NO TRATAMENTO, AUSÊNCIA DE VAGA OU RECUSA DE ATENDIMENTO NO DESTINO, COMPLICAÇÕES GRAVES, SEQUELAS PERMANENTES E RISCO DE MORTE. RISCOS ESPECÍFICOS DO MEU CASO: ____.
4. MESMO ASSIM, POR DECISÃO LIVRE E CONSCIENTE, RECUSO A TRANSFERÊNCIA REGULADA E DECIDO SEGUIR POR MEIOS PRÓPRIOS PARA ____. MOTIVO (OPCIONAL): ____.
5. PUDE FAZER PERGUNTAS E TODAS FORAM RESPONDIDAS. SEI QUE POSSO VOLTAR A ESTE SERVIÇO A QUALQUER MOMENTO E QUE, SE PIORAR NO CAMINHO, DEVO PROCURAR O SERVIÇO DE URGÊNCIA MAIS PRÓXIMO OU LIGAR PARA O SAMU (192).
6. RECEBI: ( ) RELATÓRIO MÉDICO/ENCAMINHAMENTO ( ) CÓPIA DOS EXAMES ( ) RECEITA ( ) OUTROS: ____.
7. ASSUMO A RESPONSABILIDADE PELAS CONSEQUÊNCIAS DESTA DECISÃO, TOMADA CONTRA A ORIENTAÇÃO MÉDICA.

LOCAL: ____, ____, ÀS ____.

_______________________________________
PACIENTE OU RESPONSÁVEL LEGAL

_______________________________________
MÉDICO(A) – NOME, CRM E CARIMBO

TESTEMUNHAS:
1. ____ NOME/RG: ____
2. ____ NOME/RG: ____

RECUSA DE ASSINATURA (SE HOUVER): O(A) PACIENTE/RESPONSÁVEL SE RECUSOU A ASSINAR ESTE TERMO APÓS SER INFORMADO(A) DOS RISCOS ACIMA, NA PRESENÇA DAS TESTEMUNHAS QUE ASSINAM ABAIXO.
_______________________________________ / _______________________________________`],
['Registro no prontuário',`#SAÍDA POR MEIOS PRÓPRIOS (RECUSA DE TRANSFERÊNCIA REGULADA): PACIENTE ( ) / RESPONSÁVEL ( ) ____, LÚCIDO(A) E ORIENTADO(A), CAPAZ DE COMPREENDER A SITUAÇÃO, RECUSA A TRANSFERÊNCIA VIA REGULAÇÃO E OPTA POR SEGUIR POR MEIOS PRÓPRIOS PARA ____.
QUADRO NO MOMENTO: ____. SINAIS VITAIS: PA ____ MMHG, FC ____ BPM, FR ____ IRPM, SATO2 ____%, GLASGOW ____.
EXPLICADOS DE FORMA CLARA OS RISCOS (PIORA NO TRAJETO, ATRASO NO TRATAMENTO, AUSÊNCIA DE VAGA NO DESTINO, SEQUELAS E RISCO DE MORTE) E OFERECIDA A ALTERNATIVA (REGULAÇÃO E TRANSPORTE EM AMBULÂNCIA). MANTÉM A DECISÃO.
NÃO HÁ, NO MOMENTO, RISCO IMINENTE DE MORTE QUE JUSTIFIQUE IMPEDIR A SAÍDA.
ENTREGUE RELATÓRIO MÉDICO E CÓPIA DOS EXAMES. ORIENTADO(A) A PROCURAR O SERVIÇO MAIS PRÓXIMO OU O SAMU (192) SE PIORA E QUE PODE RETORNAR A QUALQUER MOMENTO. TERMO ASSINADO ( ) / RECUSOU ASSINAR NA PRESENÇA DE TESTEMUNHAS ( ).
SOLICITAÇÃO NA REGULAÇÃO CANCELADA/COMUNICADA ( ). ENFERMAGEM CIENTE.`]],
fix:['Risco iminente de morte muda tudo: o Código de Ética Médica permite agir contra a vontade do paciente nesse caso — o termo não se aplica, a conduta é manter e regular.','Paciente sem capacidade de decidir (confusão, intoxicação, rebaixamento) também não pode consentir: registre que estava lúcido e orientado.','Fora dessas situações, segurar o paciente contra a vontade pode configurar constrangimento ilegal ou cárcere privado.','O termo não isenta de responsabilidade: o que mais protege é o registro completo no prontuário (bloco acima), o relatório entregue e a comunicação à regulação e à enfermagem.','Em dúvida pontual: jurídico do hospital ou CRM do estado.']},
{id:'d-altapedido',t:'Termo de alta a pedido (contra orientação médica)',g:'Documentos e termos',kw:'alta a pedido evasao termo responsabilidade contra orientacao',blocks:[
['Termo',`TERMO DE ALTA A PEDIDO

EU, ____, RG/CPF ____, ( ) PACIENTE ( ) RESPONSÁVEL LEGAL PELO(A) PACIENTE ____, DECLARO QUE SOLICITO A ALTA DESTE SERVIÇO, ____, EM ____, ÀS ____, CONTRA A ORIENTAÇÃO MÉDICA.

FUI INFORMADO(A) PELO(A) DR(A). ____, CRM ____, DE QUE O QUADRO ATUAL (____) EXIGE ____, E DE QUE A SAÍDA NESTE MOMENTO PODE CAUSAR: ____ (EX.: PIORA DO QUADRO, COMPLICAÇÕES, SEQUELAS E RISCO DE MORTE).
TIVE MINHAS DÚVIDAS ESCLARECIDAS, RECEBI ORIENTAÇÕES ESCRITAS E SEI QUE POSSO RETORNAR A QUALQUER MOMENTO.
ASSUMO A RESPONSABILIDADE PELAS CONSEQUÊNCIAS DESTA DECISÃO.

_______________________________________
PACIENTE OU RESPONSÁVEL LEGAL

_______________________________________
MÉDICO(A) – NOME, CRM E CARIMBO

TESTEMUNHAS: 1. ____ 2. ____`],
['Registro no prontuário',`#ALTA A PEDIDO: PACIENTE ( ) / RESPONSÁVEL ( ) SOLICITA ALTA CONTRA ORIENTAÇÃO MÉDICA. LÚCIDO(A), ORIENTADO(A) E CAPAZ DE COMPREENDER A SITUAÇÃO. SINAIS VITAIS: PA ____ MMHG, FC ____ BPM, SATO2 ____%.
EXPLICADOS OS RISCOS (____) E A CONDUTA INDICADA (____). OFERECIDA A PERMANÊNCIA PARA ____. MANTÉM A DECISÃO. SEM RISCO IMINENTE DE MORTE NO MOMENTO.
ENTREGUE RECEITA/ORIENTAÇÕES E RELATÓRIO. ORIENTADO(A) A RETORNAR SE ____. TERMO ASSINADO ( ) / RECUSOU ASSINAR NA PRESENÇA DE TESTEMUNHAS ( ).`]],
fix:['Em menor de idade, a decisão é do responsável legal; se a recusa coloca a criança em risco, acionar o Conselho Tutelar.','Mesmo na alta a pedido, entregue receita e orientações: abandonar o seguimento não é opção.']},
{id:'d-recusatrat',t:'Termo de recusa de procedimento ou tratamento',g:'Documentos e termos',kw:'recusa de tratamento procedimento exame transfusao medicacao termo',blocks:[
['Termo',`TERMO DE RECUSA DE PROCEDIMENTO / TRATAMENTO

EU, ____, RG/CPF ____, ( ) PACIENTE ( ) RESPONSÁVEL LEGAL PELO(A) PACIENTE ____, DECLARO QUE O(A) DR(A). ____, CRM ____, ME INDICOU ____ (PROCEDIMENTO / EXAME / MEDICAÇÃO / TRANSFUSÃO / INTERNAÇÃO), PELO MOTIVO: ____.
FUI INFORMADO(A) DOS BENEFÍCIOS ESPERADOS, DAS ALTERNATIVAS (____) E DOS RISCOS DE NÃO REALIZAR: ____.
MESMO ASSIM, DE FORMA LIVRE E CONSCIENTE, RECUSO ____. SEI QUE POSSO MUDAR DE IDEIA A QUALQUER MOMENTO.

LOCAL E DATA: ____, ____, ÀS ____.

_______________________________________
PACIENTE OU RESPONSÁVEL LEGAL

_______________________________________
MÉDICO(A) – NOME, CRM E CARIMBO

TESTEMUNHAS: 1. ____ 2. ____`],
['Registro no prontuário',`#RECUSA TERAPÊUTICA: PACIENTE ( ) / RESPONSÁVEL ( ), LÚCIDO(A) E CAPAZ DE DECIDIR, RECUSA ____ APÓS EXPLICAÇÃO DOS BENEFÍCIOS, ALTERNATIVAS E RISCOS (____). OFERECIDA A ALTERNATIVA: ____. SEM RISCO IMINENTE DE MORTE NO MOMENTO. TERMO ASSINADO ( ) / RECUSOU ASSINAR ( ). MANTIDOS OS DEMAIS CUIDADOS: ____.`]],
fix:['Com risco iminente de morte, o médico pode agir mesmo sem consentimento (Código de Ética Médica) — registre a justificativa.','Recusa de transfusão por convicção religiosa em adulto capaz: respeitar e buscar alternativas; em criança com risco de morte, transfundir e comunicar.']},
{id:'d-evasao',t:'Registro de evasão',g:'Documentos e termos',kw:'evasao fuga abandono paciente saiu sem alta',blocks:[
['Registro no prontuário',`#EVASÃO: ÀS ____ A EQUIPE DE ENFERMAGEM COMUNICOU QUE O(A) PACIENTE NÃO FOI ENCONTRADO(A) NO LEITO/SETOR. REALIZADA BUSCA NA UNIDADE, SEM SUCESSO.
ÚLTIMA AVALIAÇÃO MÉDICA ÀS ____: ____ (QUADRO, SINAIS VITAIS, CONDUTA EM CURSO).
PACIENTE ESTAVA CIENTE DO DIAGNÓSTICO E DA INDICAÇÃO DE PERMANECER PARA ____.
TENTATIVA DE CONTATO COM PACIENTE/FAMILIAR PELO TELEFONE ____ ÀS ____: ____.
COMUNICADOS: ( ) ENFERMAGEM ( ) SEGURANÇA ( ) SERVIÇO SOCIAL ( ) REGULAÇÃO ( ) CONSELHO TUTELAR (MENOR) ( ) AUTORIDADE POLICIAL (SE RISCO A SI OU A TERCEIROS).`]],
fix:['Menor de idade, paciente psiquiátrico com risco ou incapaz: comunicar o responsável e acionar Conselho Tutelar / autoridade conforme o caso.']}
];
DOCS.forEach(t=>{t.a=1;t.p=1;MEUS.push(t)});
{const at=MEUS.find(x=>x.id=='r-atestado');if(at){at.g='Documentos e termos';at.p=1}}
MORD_A.splice(1,0,'Documentos e termos');MORD_P.splice(1,0,'Documentos e termos');

/* ---------- 6. Calculadora dentro do tema ---------- */
const TCALC={
'ps:sepse':['qsofa','news2'],'ps:pac':['curb'],'ps:tep':['wellstep','perc','spesi'],'ps:dortor':['heart'],'ps:sca':['heart'],'ps:rnc':['glasgow'],'ps:trauma':['glasgow','choque'],
'ps:avch':['glasgow'],'ps:hda':['gbs'],'ps:pancreatite':['bisap'],'ps:abdagudo':['alvarado'],'ps:faringite':['centor'],'ps:cad':['ag','nacorr'],'ps:hipoNa':['nacorr','adrogue','nadef'],
'ps:hiperNa':['h2o','adrogue'],'ps:alcool':['ciwa'],'ps:queimadura':['parkland'],'ps:entorse':['ottawa'],'ps:rx-trauma':['ctHead','ottawa'],'ps:lra':['kdigo','fena','cg'],
'ps:taqui':['chads','qtc'],'ps:intox':['ag','osm','qtc'],'ps:choque':['choque'],'ps:proc-local':['anest'],'ps:analgesia':['opioide'],'ps:dispneia':['oxi'],'ps:o2':['oxi','rox'],
'enf:tev':['padua'],'enf:anticoag':['enox','hasbled'],'enf:fa':['chads','hasbled'],'enf:cirrose':['child','meld','gasa'],'enf:delirium':['cam'],'enf:i-agit':['cam'],
'enf:alcoolint':['ciwa'],'enf:glic':['insul'],'enf:pacint':['curb'],'enf:hiponaint':['adrogue','nadef'],'enf:lraint':['kdigo','fena'],'enf:anemia':['hemo'],'enf:idoso':['cg'],'enf:hidrat':['gotas'],
'uti:vm':['vc','oxi'],'uti:sdra':['vc','oxi'],'uti:abcdef':['rass','cam'],'uti:sedo':['rass'],'uti:hemo':['hemo'],'uti:tsr':['kdigo'],'uti:vni-cnaf':['rox','oxi'],'uti:antic':['enox'],'uti:tmacica':['choque'],
'ped:liq':['holliday','gotas'],'ped:crupe':['westley'],'ped:avalia':['pesoidade'],'ped:faixas':['pesoidade']};
function calcEmbed(c){return calcPanel(c).replace(/^<button class="back"[^>]*>[^<]*<\/button>/,'').replace('class="panel" id="cp"','class="panel cpe"').replace('class="result" id="cres"','class="result cres"')}
function runE(p){const c=CALCS.find(x=>x.id==p.dataset.id);if(!c)return;const v={};p.querySelectorAll('[data-f]').forEach(e=>{v[e.dataset.f]=e.tagName=='SELECT'?(isNaN(+e.value)?e.value:+e.value):(e.value===''?NaN:+e.value)});
 let s=0;const sel=[];p.querySelectorAll('[data-i]').forEach(e=>{const it=c.items[+e.dataset.i];if(e.type=='checkbox'){if(e.checked){s+=it.p;sel.push(+e.dataset.i)}}else s+=+e.value});
 let out;try{out=c.items?c.r(s,sel,v):c.r(v)}catch(err){out='Preencha os campos.'}p.querySelector('.cres').innerHTML=out}
const _topicFoot=topicFoot;
topicFoot=function(tp,mod){const ids=TCALC[mod+':'+tp.id]||[];const cs=ids.map(i=>CALCS.find(c=>c.id==i)).filter(Boolean);
 return (cs.length?cs.map(c=>`<details class="cemb blk"><summary>🧮 Calcular aqui: ${c.n} ▾</summary>${calcEmbed(c)}</details>`).join(''):'')+_topicFoot(tp,mod)};
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{const p=e.target.closest&&e.target.closest('.cpe');if(p)runE(p)}));
document.addEventListener('toggle',e=>{if(e.target.matches&&e.target.matches('details.cemb')&&e.target.open)e.target.querySelectorAll('.cpe').forEach(runE)},true);
