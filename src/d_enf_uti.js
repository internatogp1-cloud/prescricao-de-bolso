/* ================= UTI ================= */
const VASO=[
 // n, prep, conc (por mL), unid dose, faixa, inicial, unidConc
 ['Noradrenalina','16 mg (base) + SG 5% até 250 mL',64,'mcg/kg/min',[0.05,1],0.1,'mcg'],
 ['Adrenalina','4 mg + SG 5% 246 mL',16,'mcg/kg/min',[0.01,0.5],0.05,'mcg'],
 ['Vasopressina','20 UI + SF 100 mL',0.2,'UI/min',[0.01,0.04],0.03,'UI'],
 ['Dobutamina','250 mg + SG 5% 230 mL',1000,'mcg/kg/min',[2.5,20],5,'mcg'],
 ['Dopamina','400 mg + SG 5% 240 mL',1600,'mcg/kg/min',[5,20],5,'mcg'],
 ['Nitroglicerina','50 mg + SG 5% 240 mL',200,'mcg/min',[5,200],10,'mcg'],
 ['Nitroprussiato','50 mg + SG 5% 248 mL',200,'mcg/kg/min',[0.3,3],0.5,'mcg'],
 ['Esmolol','2.500 mg em 250 mL',10000,'mcg/kg/min',[50,300],50,'mcg'],
 ['Amiodarona (manutenção)','900 mg + SG 5% até 500 mL',1.8,'mg/min',[0.5,1],1,'mg'],
 ['Milrinona','20 mg + SF 80 mL',200,'mcg/kg/min',[0.125,0.75],0.375,'mcg']
];
const SEDO=[
 ['Fentanil','2.500 mcg (50 mL) + SF 200 mL',10,'mcg/kg/h',[0.5,3],1,'mcg'],
 ['Midazolam','150 mg (30 mL) + SF 120 mL',1,'mg/kg/h',[0.02,0.2],0.05,'mg'],
 ['Propofol 1%','puro (10 mg/mL)',10,'mg/kg/h',[0.3,4],1,'mg'],
 ['Dexmedetomidina','200 mcg + SF 48 mL',4,'mcg/kg/h',[0.2,1.4],0.4,'mcg'],
 ['Cetamina','500 mg + SF 240 mL',2,'mg/kg/h',[0.1,2],0.3,'mg'],
 ['Morfina','50 mg + SF 240 mL',0.2,'mg/h',[1,10],2,'mg'],
 ['Rocurônio','500 mg (50 mL) puro',10,'mg/kg/h',[0.3,0.6],0.3,'mg'],
 ['Insulina regular','100 UI + SF 100 mL',1,'UI/kg/h',[0.05,0.14],0.1,'UI']
];
function rate(d,dose,w){const [,, conc,u]=d;let perH;
 if(u.includes('/kg/min'))perH=dose*w*60;else if(u.includes('/kg/h'))perH=dose*w;else if(u.endsWith('/min'))perH=dose*60;else perH=dose;
 return perH/conc}
function vasoTable(arr,w){
 return `<div class="tw"><table><tr><th>Droga</th><th>Diluição</th><th>Conc.</th><th>Dose inicial</th><th>mL/h</th><th>Faixa (mL/h)</th></tr>${arr.map(d=>`<tr><td><b>${d[0]}</b></td><td>${d[1]}${d[7]?`<br><small style="color:var(--mut)">${d[7]}</small>`:''}</td><td>${fmt(d[2],3)} ${d[6]}/mL</td><td>${fmt(d[5],3)} ${d[3]}</td><td>${c(rate(d,d[5],w),1)}</td><td>${fmt(rate(d,d[4][0],w),1)}–${fmt(rate(d,d[4][1],w),1)} <small>(${fmt(d[4][0],3)}–${fmt(d[4][1],3)} ${d[3]})</small></td></tr>`).join('')}</table></div>`;
}
function convWidget(arr,id){
 return `<div class="panel" style="margin-top:10px"><b>Conversor dose ↔ mL/h</b><div class="fields"><div class="fld"><label>Droga</label><select id="${id}d">${arr.map((d,i)=>`<option value="${i}">${d[0]} (${fmt(d[2],3)} ${d[6]}/mL)</option>`).join('')}</select></div><div class="fld"><label>Dose (unidade da droga)</label><input id="${id}x" type="number" step="any"></div><div class="fld"><label>ou vazão (mL/h)</label><input id="${id}m" type="number" step="any"></div></div><div class="result" id="${id}r">Digite a dose ou a vazão.</div></div>`;
}
document.addEventListener('input',e=>{const t=e.target;const m=t.id&&t.id.match(/^(cv[12])([dxm])$/);if(!m)return;const p=m[1],arr=p=='cv1'?curVaso():curSedo();const d=arr[+$('#'+p+'d').value];const w=S.w;
 const one=rate(d,1,w);
 if(m[2]=='x'||m[2]=='d'){const x=+$('#'+p+'x').value;if(x>0){$('#'+p+'m').value='';$('#'+p+'r').innerHTML=`${fmt(x,3)} ${d[3]} = <span class="big">${fmt(x*one,1)} mL/h</span> para ${fmt(w)} kg`;return}}
 const ml=+$('#'+p+'m').value;if(ml>0){$('#'+p+'x').value='';$('#'+p+'r').innerHTML=`${fmt(ml,1)} mL/h = <span class="big">${fmt(ml/one,3)} ${d[3]}</span> para ${fmt(w)} kg`}});

const UTI=[
{id:'diaria',t:'Prescrição diária na UTI: checklist',g:'A prescrição na UTI',kw:'FAST HUGS BID',
rx:w=>['<b>F</b>eeding: nutrição enteral precoce (24–48 h) se estável','<b>A</b>nalgesia primeiro (escala BPS/CPOT)','<b>S</b>edação leve (RASS 0 a −2), despertar diário','<b>T</b>romboprofilaxia','<b>H</b>ead: cabeceira 30–45°','<b>U</b>lcer: profilaxia de úlcera de estresse só se indicação','<b>G</b>licemia 140–180','<b>S</b>pontaneous breathing trial: teste de respiração espontânea diário','<b>B</b>owel: evacuação','<b>I</b>ndwelling catheters: retirar o que não for necessário','<b>D</b>e-escalonamento de antibiótico (D?, culturas)']},
{id:'dil',t:'Diluições de urgência: como preparar (adulto)',g:'Sedação, analgesia e drogas vasoativas',kw:'diluição diluir preparar ampola bolus',html:w=>dilTable('a'),fix:['Nas doses da Sala vermelha e dos temas, o 💉 mostra o preparo e quantos mL aspirar para o peso.']},
{id:'vaso',t:'Drogas vasoativas: diluições e vazões',g:'Sedação, analgesia e drogas vasoativas',kw:'noradrenalina dobutamina vasopressina',
html:w=>stdChips()+vasoTable(curVaso(),w)+convWidget(curVaso(),'cv1'),
fix:['Noradrenalina: algumas apresentações vêm rotuladas em hemitartarato (8 mg/4 mL ≈ 4 mg de base). Confira o rótulo.','Vasopressina: dose fixa (não por kg), 0,03 UI/min.','Nitroprussiato > 2 mcg/kg/min por > 24 h: risco de cianeto.']},
{id:'sedo',t:'Sedoanalgesia contínua: diluições e vazões',g:'Sedação, analgesia e drogas vasoativas',kw:'fentanil midazolam propofol dexmedetomidina',
html:w=>stdChips()+vasoTable(curSedo(),w)+convWidget(curSedo(),'cv2'),
fix:['Analgesia primeiro (fentanil), depois sedação leve (propofol/dexmedetomidina preferíveis ao midazolam).','Propofol > 4 mg/kg/h por > 48 h: síndrome da infusão do propofol; dosar triglicerídeos.']},
{id:'abcdef',t:'Sedação leve, delirium e mobilização (ABCDEF)',g:'Sedação, analgesia e drogas vasoativas',
rx:w=>['A: avaliar e tratar dor (BPS/CPOT)','B: despertar + respiração espontânea diários','C: escolha de sedativo (evitar benzodiazepínico)','D: delirium (CAM-ICU)','E: mobilização precoce','F: família presente']},
{id:'vm',t:'Ventilação mecânica: prescrição inicial',g:'Ventilação',kw:'volume corrente PEEP',
html:w=>`<div class="panel" style="padding:12px 16px"><span class="inline-in">Altura <input id="vmH" type="number" value="170"> cm</span><select id="vmS" class="chip"><option value="m">Masculino</option><option value="f">Feminino</option></select><div class="result" id="vmR"></div></div>`,
rx:w=>['Modo volume controlado (VCV) ou PCV','VC 6–8 mL/kg de peso PREDITO (6 mL/kg na SDRA)','FR 14–20 ipm (ajustar pela PaCO₂/pH)','PEEP 5–8 cmH₂O inicial (tabela PEEP/FiO₂ na SDRA)','FiO₂ para SpO₂ 92–96% (reduzir assim que possível)','Pressão de platô ≤ 30; driving pressure ≤ 15 cmH₂O','Gasometria 30 min após IOT/ajuste']},
{id:'sdra',t:'SDRA: ventilação protetora, prona e adjuvantes',g:'Ventilação',
rx:w=>['VC 6 mL/kg de peso predito (4–8), platô ≤ 30, DP ≤ 15','PEEP mais alta se SDRA moderada/grave','P/F < 150: prona ≥ 16 h/dia; BNM (cisatracúrio) nas primeiras 48 h se assincronia grave','Balanço hídrico neutro/negativo após estabilização','ECMO venovenosa se refratária em centro de referência']},
{id:'desmame',t:'Desmame e extubação',g:'Ventilação',
rx:w=>['Critérios para TRE: causa revertendo, PaO₂/FiO₂ > 150 com PEEP ≤ 8, estável sem vasopressor alto, acordado','TRE: PSV 5–8 / PEEP 5 por 30–120 min ou tubo T','Falha: FR > 35, SpO₂ < 90%, FC > 140, agitação, sudorese','Alto risco (> 65 anos, IC, DPOC, IMC > 30): extubar para VNI ou CNAF','Índice de respiração rápida e superficial (FR/VC em L) < 105 favorece']},
{id:'chseptico',t:'Choque séptico: prescrição de emergência',g:'Choque e circulação',
rx:w=>[`Cristaloide balanceado 30 mL/kg = ${c(30*w,0,'mL')} nas 3 primeiras horas, guiado por responsividade.`,`Noradrenalina 64 mcg/mL: 0,1 mcg/kg/min = ${c(mlh(0.1,w,64),1,'mL/h')}; titular para PAM ≥ 65.`,`Vasopressina 0,03 UI/min = ${c(9,0,'mL/h')} (20 UI/100 mL) se nora ≥ 0,25 mcg/kg/min.`,`Dobutamina 2,5–5 mcg/kg/min = ${cr(mlh(2.5,w,1000),mlh(5,w,1000),1,'mL/h')} se disfunção miocárdica com hipoperfusão.`,'Hidrocortisona 50 mg EV 6/6h (+ fludrocortisona 50 mcg VO/dia opcional)','Antibiótico na 1ª hora; controle do foco','Lactato 2/2–4/4h até normalizar; TEC como alvo']},
{id:'chcardio',t:'Choque cardiogênico: prescrição de emergência',g:'Choque e circulação',
rx:w=>[`Noradrenalina para PAM ≥ 65: 0,1 mcg/kg/min = ${c(mlh(0.1,w,64),1,'mL/h')}.`,`Dobutamina 2,5–10 mcg/kg/min = ${cr(mlh(2.5,w,1000),mlh(10,w,1000),1,'mL/h')} se baixo débito.`,'IAM: cateterismo de emergência','Suporte mecânico (BIA, Impella, ECMO VA) em centro com equipe','Evitar volume sem resposta comprovada; diurético se congesto e perfundido']},
{id:'pospcr',t:'Cuidados pós-PCR na UTI',g:'Choque e circulação',
rx:w=>['PAM ≥ 65 (considerar > 80 se HAS crônica); SpO₂ 92–98%; PaCO₂ 35–45','Controle de temperatura 32–37,5 °C; prevenir febre (> 37,7 °C) por ≥ 72 h','Glicemia 140–180','EEG se comatoso (estado de mal não convulsivo)','Prognóstico neurológico multimodal após ≥ 72 h']},
{id:'tepalto',t:'TEP de alto risco: trombólise',g:'Choque e circulação',
rx:w=>['Alteplase 100 mg EV em 2 h (10 mg bolus + 90 mg em 2 h); PCR: 50 mg em bolus',`Tenecteplase (off-label no TEP) pelo peso: <span class="calc">${w<60?'30':w<70?'35':w<80?'40':w<90?'45':'50'} mg</span> em bolus`,`HNF após trombólise quando TTPa < 2x: 18 UI/kg/h = ${c(18*w,0,'UI/h')} (sem bolus)`,'Contraindicação absoluta: trombectomia/embolectomia']},
{id:'hic',t:'Hipertensão intracraniana',g:'Neurointensivismo',kw:'manitol salina hipertônica PIC',
rx:w=>['Cabeceira 30°, pescoço neutro, sedação/analgesia adequadas','Normotermia, normoglicemia, Na 145–155','Osmoterapia: manitol 20% 0,5–1 g/kg = '+cr(2.5*w,5*w,0,'mL')+' EV em 15–20 min <b>ou</b> NaCl 3% 250 mL / NaCl 20% 20–30 mL em acesso central','PaCO₂ 35–40; hiperventilação (30–35) só como ponte em herniação','Meta: PIC < 22 mmHg; PPC 60–70','Refratária: coma barbitúrico, craniectomia descompressiva']},
{id:'tce',t:'TCE grave na UTI',g:'Neurointensivismo',
rx:w=>['PAS ≥ 100 (50–69 anos) / ≥ 110 (15–49 e > 70)','SpO₂ > 94%; PaCO₂ 35–45','Profilaxia de crise: levetiracetam 500–1.000 mg 12/12h por 7 dias','Ácido tranexâmico 1 g EV em 10 min + 1 g em 8 h se < 3 h do trauma (TCE leve/moderado)','Profilaxia de TEV química após 24–72 h com TC estável']},
{id:'hsa',t:'HSA aneurismática na UTI',g:'Neurointensivismo',
rx:w=>['Nimodipino 60 mg VO/SNE 4/4h por 21 dias (30 mg 2/2h se hipotensão)','PAS < 160 até tratar o aneurisma','Euvolemia; Na normal','Doppler transcraniano diário (vasoespasmo dias 3–14)','Tratamento do aneurisma (clipagem/embolização) em 24 h']},
{id:'emr',t:'Estado de mal epiléptico refratário',g:'Neurointensivismo',
rx:w=>[`Midazolam: bolus 0,2 mg/kg = ${c(0.2*w,0,'mg')}, infusão 0,05–2 mg/kg/h (1 mg/mL → 0,1 mg/kg/h = ${c(0.1*w,1,'mL/h')})`,`Propofol: bolus 1–2 mg/kg, infusão 2–5 mg/kg/h (10 mg/mL → 2 mg/kg/h = ${c(0.2*w,1,'mL/h')})`,`Cetamina: bolus 1,5 mg/kg, infusão 1–5 mg/kg/h`,'EEG contínuo; meta de supressão de surtos 24–48 h','Manter anticonvulsivante de base']},
{id:'eletro',t:'Reposição de eletrólitos na UTI',g:'Rim, fígado e metabolismo',kw:'potássio magnésio fósforo cálcio',
tab:{h:['Eletrólito','Nível','Reposição EV'],r:[['K','3,0–3,5','KCl 19,1% 20–40 mEq em 100–250 mL SF, 10–20 mEq/h (central)'],['K','< 3,0','40–80 mEq em etapas, até 20 mEq/h central com monitor'],['Mg','< 1,8','MgSO₄ 50% 2 g (4 mL) em 100 mL SF em 1 h; < 1,0: 4 g em 4 h'],['P','1,0–2,5','Fosfato de potássio 15–30 mmol em 250 mL SF em 4–6 h'],['P','< 1,0','30–45 mmol em 6 h (checar K)'],['Ca iônico','< 1,0 mmol/L ou sintomático','Gluconato de cálcio 10% 20 mL em 100 mL SG 5% em 10–20 min, depois infusão']]},
fix:['Fosfato de potássio 2 mEq/mL de K: cada 10 mL = 20 mEq de K e ~13,6 mmol de P (verificar a apresentação).']},
{id:'insEV',t:'Insulina EV contínua no crítico',g:'Rim, fígado e metabolismo',
rx:w=>['Insulina regular 100 UI + SF 100 mL (1 UI/mL)','Iniciar se 2 glicemias > 180: velocidade (UI/h) = glicemia ÷ 100 (arredondar)','Glicemia capilar 1/1h até estável, depois 2/2h','Meta 140–180; < 100: reduzir 50%; < 70: suspender + glicose 50% 20–50 mL']},
{id:'tsr',t:'Terapia renal substitutiva na UTI',g:'Rim, fígado e metabolismo',
rx:w=>['Indicações: hipercalemia/acidose refratárias, congestão refratária, uremia, intoxicação dialisável','Instável: contínua (CVVHDF) dose 20–25 mL/kg/h = '+cr(20*w,25*w,0,'mL/h')+' efluente','Anticoagulação regional com citrato quando disponível','Ajustar antibióticos para TSR']},
{id:'hemo',t:'Como prescrever hemocomponentes',g:'Hemocomponentes e coagulação',kw:'transfusão plaquetas plasma crio',
rx:w=>[`Concentrado de hemácias: 1 unidade eleva Hb ≈ 1 g/dL; 10–15 mL/kg em criança. Alvo Hb 7 (8 coronariopata).`,`Plaquetas: 1 unidade/10 kg (${c(Math.ceil(w/10),0,'unidades')} randômicas) ou 1 aférese. Profilática < 10 mil; procedimento < 50 mil; SNC/neuro < 100 mil.`,`Plasma fresco: 10–20 mL/kg = ${cr(10*w,20*w,0,'mL')} (≈ ${fmt(Math.round(15*w/250))} bolsas de 250 mL) se sangramento com INR > 1,5–2.`,`Crioprecipitado: 1 unidade/10 kg (${c(Math.ceil(w/10),0,'unidades')}) se fibrinogênio < 150–200 com sangramento.`,'Complexo protrombínico 25–50 UI/kg para reversão de varfarina (+ vitamina K 10 mg EV).']},
{id:'tmacica',t:'Transfusão maciça e coagulopatia',g:'Hemocomponentes e coagulação',
rx:w=>['Ativar protocolo: hemácias : plasma : plaquetas 1:1:1','Ácido tranexâmico 1 g EV em 10 min + 1 g em 8 h (trauma < 3 h; HPP)','Cálcio: gluconato 10% 30 mL a cada 4 unidades (Ca iônico > 1,1)','Fibrinogênio > 150–200 (crio ou concentrado)','Evitar hipotermia e acidose; hipotensão permissiva até controle (sem TCE)']},
{id:'antic',t:'Anticoagulação plena e reversão',g:'Hemocomponentes e coagulação',kw:'heparina idarucizumabe andexanet protamina',
rx:w=>[`HNF (TEV): 80 UI/kg = ${c(80*w,0,'UI')} bolus + 18 UI/kg/h = ${c(18*w,0,'UI/h')} = ${c(0.18*w,1,'mL/h')} de 100 UI/mL; TTPa 6/6h (alvo 1,5–2,5x).`,`Reverter HNF: protamina 1 mg para cada 100 UI recebidas nas últimas 2–3 h (máx. 50 mg).`,`Varfarina com sangramento grave: complexo protrombínico 25–50 UI/kg = ${cr(25*w,50*w,0,'UI')} + vitamina K 10 mg EV.`,'Dabigatrana: idarucizumabe 5 g EV.','Rivaroxabana/apixabana: andexanet alfa (se disponível) ou CCP 50 UI/kg.']}
];
