/* ================= PEDIATRIA — prescrição hospitalar em mL ================= */
const pc=(x,d=1,u='mL')=>c(x,d,u), pcm=(x,mx,d=1,u='mL')=>cm(x,mx,d,u);
function tuboPed(w){ // estimativa de idade pelo peso (APLS) só para tubo
 const id=w<=4?0:w<=10?(w-4)/6:(w-8)/2; return id}
// seringa de 24 mL a 1 mL/h: mL da droga = dose × P × fator ÷ conc
function ser24(ml){return ml>24?`<b style="color:#c0392b">${fmt(ml,1)} mL (passa de 24: usar seringa de 48 mL ou dose menor)</b>`:`${c(ml,1,'mL')} + SG 5% ${c(24-ml,1,'mL')} = 24 mL`}

const MP2=[
{id:'h-iot',t:'IOT na criança: tubo, lâmina e drogas em mL',g:'No hospital — criança',p:1,
html:w=>{const age=tuboPed(w);const sem=age<1?(w<3?'3,0':w<5?'3,5':'3,5–4,0'):fmt(age/4+4,1),com=age<1?(w<3?'3,0':'3,0–3,5'):fmt(age/4+3.5,1);
 const lam=age<0.5?'0 (reta)':age<=2?'1':age<=6?'2':'2–3';
 return table({h:['Item','Regra','Para '+fmt(w)+' kg'],r:[
 ['Tubo sem cuff','idade/4 + 4 (RN 3,0–3,5; 1 m–1 a 3,5–4,0)',`<span class="calc">${sem}</span>`],
 ['Tubo com cuff (preferir quase sempre)','idade/4 + 3,5',`<span class="calc">${com}</span>`],
 ['Fixação (na altura do dente)','tubo × 3 ou idade/2 + 12',age>=1?c(age/2+12,0,'cm'):c(parseFloat(com.replace(',','.'))*3,0,'cm')],
 ['Lâmina','RN/prematuro 0 · até 2 a 1 · criança 2 · maior 3',`<span class="calc">${lam}</span>`]]})+
 `<p class="note">Idade estimada pelo peso (${age<1?'lactente':fmt(age,0)+' anos'}): confira com a idade real.</p>`+
 table({h:['Droga (preparo)','Regra','Para '+fmt(w)+' kg','Dose'],r:[
 ['Fentanil 50 mcg/mL: 1 mL + 4 mL AD (10 mcg/mL)','(peso × 2) ÷ 10 mL = 0,2 mL/kg',pcm(0.2*w,10,1),'2 mcg/kg (1–4)'],
 ['Midazolam 5 mg/mL: 1 mL + 4 mL AD (1 mg/mL)','0,2–0,3 mL/kg',cr(0.2*w,Math.min(0.3*w,10),1,'mL'),'0,2–0,3 mg/kg (máx. 10 mg)'],
 ['Cetamina 50 mg/mL: 1 mL + 4 mL AD (10 mg/mL)','(peso × 2) ÷ 10 mL = 0,2 mL/kg',pcm(0.2*w,15,1),'2 mg/kg (1–2; máx. 150 mg)'],
 ['Succinilcolina 100 mg reconstituída em 5 mL (20 mg/mL): 1 mL + 9 mL AD (2 mg/mL)','(peso × 2) ÷ 2 = peso em mL',pcm(w,75,1),'&lt; 10 kg 2 mg/kg · maior 1–1,5 mg/kg (máx. 150 mg)'],
 ['Rocurônio 10 mg/mL (puro)','peso × 0,1 mL',pcm(0.1*w,10,2),'1 mg/kg (máx. 100 mg)'],
 ['Pancurônio 2 mg/mL (puro)','peso × 0,05 mL',pcm(0.05*w,5,2),'0,1 mg/kg'],
 ['Atropina 0,5 mg/mL (pré-IOT &lt; 1 a ou bradicardia)','peso × 0,04 mL (mín. 0,2 mL)',c(Math.min(Math.max(0.04*w,0.2),1),2,'mL'),'0,02 mg/kg (mín. 0,1 mg; máx. 0,5 mg)'],
 ['Adrenalina 1 mg/mL: 1 mL + 9 mL SF (0,1 mg/mL)','peso ÷ 10 mL',pcm(w/10,10,1),'0,01 mg/kg (máx. 1 mg = 10 mL)']]})},
fix:['Midazolam 1 mg/mL: 0,2–0,3 mL/kg (cuidado: "10% do peso" dá só 0,1 mg/kg).','Succinilcolina: a regra "peso em mL" vale para o frasco de 100 mg reconstituído em 5 mL (20 mg/mL) e diluído 1 + 9. Em 10 mL, a mesma conta dá metade da dose.','Instável: preferir cetamina; fentanil em dose menor ou omitir. Atropina antes da laringoscopia em < 1 ano ou se usar succinilcolina em dose repetida.','Choque/hipotensão: deixe volume (20 mL/kg) e DVA prontos antes da indução.']},

{id:'h-seringa',t:'Sedação e drogas vasoativas em seringa de 24 mL (1 mL/h)',g:'No hospital — criança',p:1,
html:w=>{const rows=[
 ['Midazolam 5 mg/mL','dose × P × 24 ÷ 5',0.2*w*24/5,'0,2 mg/kg/h (0,1–0,6)','1–3 mL/h'],
 ['Fentanil 50 mcg/mL','dose × P × 24 ÷ 50',2*w*24/50,'2 mcg/kg/h (1–4)','1–2 mL/h'],
 ['Morfina 10 mg/mL','dose(mcg) × P × 24 ÷ 10.000',20*w*24/10000,'20 mcg/kg/h (10–40)','1–2 mL/h'],
 ['Cetamina 50 mg/mL','dose(mcg/kg/min) × P × 1,44 ÷ 50',20*w*1.44/50,'20 mcg/kg/min (20–40)','1–3 mL/h'],
 ['Noradrenalina 1 mg/mL (4 mg/4 mL)','dose × P × 1,44',0.3*w*1.44,'0,3 mcg/kg/min (0,05–1)','1 mL/h = 0,3'],
 ['Dobutamina 12,5 mg/mL','dose × P × 1,44 ÷ 12,5',10*w*1.44/12.5,'10 mcg/kg/min (5–20)','1 mL/h = 10'],
 ['Dopamina 5 mg/mL','dose × P × 1,44 ÷ 5',10*w*1.44/5,'10 mcg/kg/min (5–20)','1 mL/h = 10']];
 return table({h:['Droga','Fórmula (mL da droga)','Para '+fmt(w)+' kg','Dose a 1 mL/h','Ajuste'],r:rows.map(r=>[r[0],r[1],ser24(r[2]),r[3],r[4]])})+
 `<div class="blk b-rx"><h4>📋 Adrenalina sem seringa de 24<button class="copy" data-ct>Copiar</button></h4><pre class="mytxt">ADRENALINA 1 MG/ML - 03 ML + 100 ML SF 0,9% (≈ 29 MCG/ML), EV, EM BIC: CORRER ${c(w,1,'ML/H')} (PESO EM ML/H ≈ 0,5 MCG/KG/MIN). FAIXA 0,1–1 MCG/KG/MIN = ${cr(w*0.2,w*2,1,'ML/H')}</pre></div>
 <div class="blk b-rx"><h4>📋 Sedação contínua (midazolam + fentanil na mesma seringa)<button class="copy" data-ct>Copiar</button></h4><pre class="mytxt">MIDAZOLAM 5 MG/ML ${c(0.2*w*24/5,1,'ML')} + FENTANIL 50 MCG/ML ${c(2*w*24/50,1,'ML')} + SG 5% ATÉ COMPLETAR ${c(Math.ceil((0.2*w*24/5+2*w*24/50)/24)*24,0,'ML')}, EV, EM BIC A ${c(Math.ceil((0.2*w*24/5+2*w*24/50)/24),0,'ML/H')} (0,2 MG/KG/H + 2 MCG/KG/H), TITULAR ACM</pre></div>`},
fix:['Lógica: a seringa leva a dose de 24 h; completar com SG 5% até 24 mL (ou múltiplo de 24) e correr a 1 mL/h = dose escolhida. 2 mL/h = dobro.','Morfina: com a ampola de 10 mg/mL divide por 10.000; com a de 1 mg/mL, por 1.000.','Midazolam na crise convulsiva refratária: 0,05–0,4 mg/kg/h, subindo de 0,05–0,1 a cada 15 min.','Propofol em infusão contínua na criança: evitar (síndrome da infusão do propofol); bolus de 1–2 mg/kg na indução é ok.']},

{id:'h-atbev',t:'Antibióticos EV pelo peso (macetes em mL)',g:'No hospital — criança',p:1,
html:w=>table({h:['Antibiótico (preparo)','Regra','Para '+fmt(w)+' kg','Dose · intervalo · máx.'],r:[
 ['Ampicilina 1 g + 10 mL AD (100 mg/mL)','peso ÷ 4 mL (grave: peso ÷ 2)',pcm(w/4,20)+' · grave '+pcm(w/2,20),'25–50 mg/kg 6/6h · máx. 2 g/dose'],
 ['Ampicilina-sulbactam (250 mg/mL de ampicilina)','peso × 0,2 mL + 50 mL SF, 30 min',pcm(0.2*w,8),'50 mg/kg 6/6h · máx. 8 mL (2 g)'],
 ['Oxacilina 500 mg + 5 mL AD (100 mg/mL)','peso ÷ 2 mL + 50–100 mL SF',pcm(w/2,20),'50 mg/kg 6/6h · máx. 2 g/dose'],
 ['Cefalotina 1 g + 10 mL AD (100 mg/mL)','peso ÷ 4 mL',pcm(w/4,20),'25 mg/kg 6/6h · máx. 2 g/dose'],
 ['Cefazolina 1 g + 10 mL AD (100 mg/mL)','leve: peso × 0,25 mL · grave: peso × 0,5 mL',pcm(0.25*w,20)+' · grave '+pcm(0.5*w,20),'25–50 mg/kg 8/8h · máx. 2 g/dose'],
 ['Ceftriaxona 1 g + 10 mL AD (100 mg/mL)','peso ÷ 2 mL + 30 mL SF, 20 min',pcm(w/2,20),'50 mg/kg 12/12h (meningite) ou 50–100 mg/kg 24/24h · máx. 2 g/dose'],
 ['Ceftriaxona IM 1 g + 2 mL lidocaína','peso ÷ 5 a peso ÷ 10 mL (≥ 20 kg: 2 mL)',w>=20?c(2,0,'mL'):cr(w/10,w/5,1,'mL'),'50–100 mg/kg 1x/dia'],
 ['Cefepime 1 g + 10 mL AD (100 mg/mL)','peso ÷ 2 mL + 50 mL SF',pcm(w/2,20),'50 mg/kg 8/8h (12/12h se leve) · máx. 2 g/dose'],
 ['Ceftazidima 1 g + 10 mL AD (100 mg/mL)','peso ÷ 2 mL',pcm(w/2,20),'50 mg/kg 8/8h · máx. 2 g/dose'],
 ['Meropenem 1 g + 20 mL AD (50 mg/mL)','peso × 0,4 mL (meningite: × 0,8)',pcm(0.4*w,20)+' · men. '+pcm(0.8*w,40),'20 mg/kg 8/8h · meningite 40 mg/kg · máx. 2 g'],
 ['Pip-tazo 4,5 g + 20 mL SF (200 mg/mL de pip)','peso × 0,4 mL, rediluir em 50–150 mL SF',pcm(0.4*w,20),'80–100 mg/kg (pip) 6/6–8/8h · máx. 4 g pip'],
 ['Vancomicina 500 mg + 10 mL AD (50 mg/mL)','peso × 0,3 mL, rediluir a ≤ 5 mg/mL, 1 h',pcm(0.3*w,20),'15 mg/kg 6/6h · máx. 1 g/dose'],
 ['Clindamicina 150 mg/mL','peso × 0,067 mL + 50 mL SF, 30 min',pcm(w/15,6,2),'10 mg/kg 8/8h · máx. 900 mg'],
 ['Gentamicina 40 mg/mL','peso × 0,125–0,19 mL, 1x/dia, em 50–100 mL SF',cr(w*5/40,Math.min(w*7.5/40,8),2,'mL'),'5–7,5 mg/kg 24/24h'],
 ['Amicacina 100 mg/2 mL: 1 FR + 18 mL (5 mg/mL)','peso × 3 mL 1x/dia',pcm(3*w,300,0),'15 mg/kg 24/24h · máx. 1,5 g'],
 ['Penicilina cristalina 1.000.000 UI em 20 mL (50.000 UI/mL)','peso em mL',pcm(w,80,0),'50.000 UI/kg 4/4–6/6h (meningite 4/4h)'],
 ['Metronidazol 5 mg/mL (bolsa)','peso × 1,5 mL',pcm(1.5*w,100,0),'7,5 mg/kg 8/8h · máx. 500 mg'],
 ['Ciprofloxacino 2 mg/mL (bolsa)','peso × 5 mL, 60 min',pcm(5*w,200,0),'10 mg/kg 12/12h · máx. 400 mg/dose'],
 ['Aciclovir 250 mg + 10 mL (25 mg/mL)','peso × 0,4 mL, rediluir ≤ 7 mg/mL, 1 h',pcm(0.4*w,20),'10 mg/kg 8/8h (encefalite: 10–15 até 12 a, 20 mg/kg &lt; 3 m)'],
 ['Fluconazol 2 mg/mL','D1: peso × 5 mL · depois peso × 2,5–3 mL',pcm(5*w,200,0)+' → '+pcm(3*w,200,0),'D1 10 mg/kg, depois 6 mg/kg 1x/dia · máx. 400 mg']]}),
fix:['Oxacilina: "peso ÷ 2 mL" vale para 500 mg em 5 mL (100 mg/mL); se diluir em 20 mL, são peso × 2 mL.','Levofloxacino: 10 mg/kg 12/12h (6 m–5 a) ou 10 mg/kg 1x/dia (≥ 5 a), máx. 750 mg/dia.','Vancomicina: 60 mg/kg/dia (15 mg/kg 6/6h) com vale antes da 4ª dose (alvo 10–15; 15–20 em infecção grave/SNC).','Ajuste renal na criança: ver Antimicrobianos ▸ ajuste renal e a ficha do serviço.']},

{id:'h-rcp',t:'PCR e glicose: doses em mL',g:'No hospital — criança',p:1,
html:w=>table({h:['Droga (preparo)','Regra','Para '+fmt(w)+' kg','Dose'],r:[
 ['Adrenalina 1 mg/mL: 1 mL + 9 mL SF (0,1 mg/mL)','peso ÷ 10 mL, 3/3–5/5 min',pcm(w/10,10),'0,01 mg/kg (máx. 1 mg)'],
 ['Amiodarona 50 mg/mL (FV/TV sem pulso)','peso × 0,1 mL, bolus (repetir até 2x)',pcm(0.1*w,6),'5 mg/kg (máx. 300 mg)'],
 ['Lidocaína 2% (20 mg/mL)','peso × 0,05 mL',pcm(0.05*w,5,2),'1 mg/kg'],
 ['Gluconato de cálcio 10%','peso × 0,6 mL, lento',pcm(0.6*w,20),'60 mg/kg (até 100 mg/kg; máx. 2 g) — hipocalcemia, hipercalemia'],
 ['Bicarbonato 8,4%: 10 mL + 10 mL SF (0,5 mEq/mL)','peso × 2 mL, lento',pcm(2*w,100,0),'1 mEq/kg (&lt; 3 meses: usar 4,2%)'],
 ['Glicose 10% (G50% 1 + 4 AD)','peso × 5 mL',pcm(5*w,250,0),'0,5 g/kg'],
 ['Push de glicose RN: G50% 2 mL + 8 mL AD (G10%)','peso × 2 mL',pc(2*w,1),'0,2 g/kg'],
 ['Glicose 25% (G50% + AD em partes iguais)','peso × 2 mL',pcm(2*w,100,0),'0,5 g/kg (veia calibrosa)'],
 ['Glicose 12,5%: G50% 10 mL + 30 mL AD','peso × 4 mL',pcm(4*w,200,0),'0,5 g/kg (pode em veia periférica)']]}),
fix:['Concentração máxima em veia periférica: glicose 12,5%. No RN, preferir G10% 2 mL/kg.','Desfibrilação: 2 J/kg → 4 J/kg → até 10 J/kg (máx. adulto). Cardioversão sincronizada: 0,5–1 J/kg → 2 J/kg.']},

{id:'h-neo',t:'Gentamicina no RN pela idade gestacional',g:'No hospital — criança',p:1,
html:w=>table({h:['IG / idade','Dose','Intervalo','Volume (40 mg/mL: 1 mL + 19 mL SF = 2 mg/mL)'],r:[
 ['&lt; 29 semanas','5 mg/kg','48/48h',`(5 × P) ÷ 2 = ${pc(5*w/2,1)}`],
 ['29–35 semanas','4,5 mg/kg','36/36h',`(4,5 × P) ÷ 2 = ${pc(4.5*w/2,1)}`],
 ['&gt; 35 semanas','4 mg/kg','24/24h',`(4 × P) ÷ 2 = ${pc(4*w/2,1)}`]]}),
fix:['Os intervalos variam com a idade pós-natal; nos primeiros 7 dias de vida do prematuro extremo alguns serviços usam 48/48h mesmo &gt; 29 sem. Siga a tabela da UTI neonatal.','Correr em 30 min. Nível de vale antes da 3ª dose se uso prolongado.']},

{id:'h-infusoes',t:'Imunoglobulina, albumina, hemoderivados e outras infusões',g:'No hospital — criança',p:1,
html:w=>{const steps=[2,2.5,3,3.5].map(v=>v*w*60/50);const v20=steps.slice(0,3).reduce((a,b)=>a+b/3,0);
 const dose2=2*w, vol=dose2*20, rest=Math.max(vol-v20,0), hRest=rest/steps[3];
 return `<div class="blk b-rx"><h4>📋 Imunoglobulina humana (5 g/100 mL) — rampa de velocidade<button class="copy" data-ct>Copiar</button></h4><pre class="mytxt">VELOCIDADE (ML/H) = MG/KG/MIN × PESO × 60 ÷ 50
0–20 MIN: 2 MG/KG/MIN = ${c(steps[0],1,'ML/H')}
20–40 MIN: 2,5 MG/KG/MIN = ${c(steps[1],1,'ML/H')}
40–60 MIN: 3 MG/KG/MIN = ${c(steps[2],1,'ML/H')}
DEPOIS: 3,5 MG/KG/MIN = ${c(steps[3],1,'ML/H')} ATÉ O FIM
DOSE 2 G/KG (KAWASAKI) = ${c(dose2,0,'G')} = ${c(dose2/5,1,'FRASCOS')} = ${c(vol,0,'ML')} → TEMPO TOTAL ≈ ${c(1+hRest,1,'H')}
DOSE 400 MG/KG/DIA × 5 DIAS = ${c(0.4*w,1,'G/DIA')} = ${c(0.4*w*20,0,'ML/DIA')}</pre></div>`+
 table({h:['Infusão','Regra','Para '+fmt(w)+' kg'],r:[
 ['Albumina 20% (10 g/50 mL)','0,5–1 g/kg = 2,5–5 mL/kg, em 1 h (máx. 100 mL)',cr(2.5*w,Math.min(5*w,100),0,'mL')],
 ['Concentrado de hemácias / plasma','10–15 mL/kg (+ 30 mL para o equipo)',cr(10*w,15*w,0,'mL')+' + 30 mL'],
 ['Plaquetas','1 U a cada 10 kg (&lt; 15 kg: 5–10 mL/kg), em 30–60 min',w<15?cr(5*w,10*w,0,'mL'):c(Math.ceil(w/10),0,'U')],
 ['Ferro EV (sacarato, 100 mg/5 mL = 20 mg/mL)','3 mg/kg = 0,15 mL/kg em 100 mL SF, 30 min (máx. 100 mg por dose na criança)',pcm(0.15*w,5,1)],
 ['Ácido tranexâmico 50 mg/mL','peso ÷ 5 mL (10 mg/kg) 8/8h',pcm(w/5,20,1)],
 ['Furosemida 10 mg/mL','0,05–0,1 mL/kg (0,5–1 mg/kg)',cr(0.05*w,Math.min(0.1*w,4),2,'mL')],
 ['Metilprednisolona — pulso','30 mg/kg/dia (máx. 1 g), em SF 1 mL para cada 4 mg (máx. 250 mL), 4 h, PA 30/30 min',c(Math.min(30*w,1000),0,'mg')+' em '+c(Math.min(30*w/4,250),0,'mL')],
 ['Lavagem retal','Solução glicerinada aquecida 10 mL/kg, gota a gota',c(10*w,0,'mL')],
 ['Reposição de resíduo gástrico','Volume ÷ 2 de SF 0,9% + ÷ 2 de SG 5% + KCl 10% 0,8 mL a cada 100 mL, em 2 h','ex.: 180 mL → 90 SF + 90 SG + KCl 1,5 mL']]})},
fix:['Ferro EV (sacarato férrico): 100 mg/5 mL (20 mg/mL); 0,15 mL/kg = 3 mg/kg.','Pulsoterapia: máximo 1 g/dia, 3 dias.','Imunoglobulina: se febre, calafrio ou queda da PA, voltar para a velocidade anterior.']},

{id:'h-uti-calc',t:'Superfície corporal, oferta hídrica e VIG',g:'No hospital — criança',p:1,
html:w=>{const sc=(w*4+7)/(w+90);return table({h:['Cálculo','Fórmula','Para '+fmt(w)+' kg'],r:[
 ['Superfície corporal','(P × 4 + 7) ÷ (P + 90)',c(sc,2,'m²')],
 ['Oferta hídrica','1.200–1.500 mL/m²/dia',cr(1200*sc,1500*sc,0,'mL/dia')],
 ['Restrição','800 mL/m²/dia',c(800*sc,0,'mL/dia')],
 ['Insuficiência renal (perdas insensíveis)','400 mL/m²/dia + diurese',c(400*sc,0,'mL/dia')],
 ['Quota hídrica por peso','80–120 mL/kg/dia',cr(80*w,120*w,0,'mL/dia')],
 ['Glicose para VIG 4–6 mg/kg/min','VIG × P × 1.440 ÷ 1.000 (g/dia)',cr(4*w*1.44,6*w*1.44,0,'g/dia')],
 ['Xarope de KCl 6% / 10% (0,8 mEq/mL)','3 mEq/kg/dia ÷ 0,8',c(3*w/0.8,1,'mL/dia')]]})},
fix:['Divida a oferta entre hidratação e dieta. A superfície corporal pela fórmula de peso serve para &gt; 10 kg; no lactente pequeno, prefira mL/kg.']},

{id:'h-sint-ev',t:'Sintomáticos EV/IM em mL (antiemético, analgésico, corticoide)',g:'No hospital — criança',p:1,
html:w=>table({h:['Medicação','Regra','Para '+fmt(w)+' kg','Dose'],r:[
 ['Dipirona 500 mg/mL EV/IM','peso × 0,03 mL (com AD)',pcm(0.03*w,2,2),'15 mg/kg (máx. 1 g)'],
 ['Escopolamina + dipirona EV','peso × 0,03 mL + AD',pcm(0.03*w,2.5,2),'dipirona 15 mg/kg'],
 ['Cetorolaco 30 mg/mL: 1 mL + 2 mL AD (10 mg/mL)','5% do peso em mL',pcm(0.05*w,3,2),'0,5 mg/kg (máx. 30 mg; &gt; 6 m)'],
 ['Tramadol 50 mg/mL','peso × 0,02–0,04 mL em SF',cr(0.02*w,Math.min(0.04*w,2),2,'mL'),'1–2 mg/kg 6/6h (máx. 100 mg; &gt; 12 a por bula)'],
 ['Morfina 10 mg/mL: 1 mL + 9 mL AD (1 mg/mL)','10% do peso em mL',pcm(0.1*w,5,1),'0,1 mg/kg (0,05–0,2)'],
 ['Bromoprida 5 mg/mL','peso × 0,03–0,04 mL + SF',cr(0.03*w,Math.min(0.04*w,2),2,'mL'),'0,15–0,2 mg/kg 8/8h'],
 ['Ondansetrona 2 mg/mL','peso × 0,075 mL',pcm(0.075*w,4,2),'0,15 mg/kg (máx. 8 mg)'],
 ['Dimenidrinato 50 mg/mL EV','peso × 0,025 mL + 50 mL SF',pcm(0.025*w,1,2),'1,25 mg/kg 6/6–8/8h'],
 ['Difenidramina 50 mg/mL','peso × 0,02 mL (EV em SF ou IM)',pcm(0.02*w,1,2),'1 mg/kg (máx. 50 mg)'],
 ['Hidrocortisona 100 mg + 2 mL AD (50 mg/mL)','peso × 0,08–0,1 mL + 20 mL SF',cr(0.08*w,Math.min(0.1*w,4),2,'mL'),'4–5 mg/kg 6/6h (máx. 200 mg)'],
 ['Hidrocortisona — ataque no mal asmático','peso × 0,2 mL',pcm(0.2*w,4,2),'10 mg/kg (máx. 200 mg)'],
 ['Dexametasona 4 mg/mL','peso × 0,15 mL (EV em 50 mL SF ou IM)',pcm(0.15*w,4,2),'0,6 mg/kg (máx. 16 mg)'],
 ['Metilprednisolona 125 mg + 2 mL (62,5 mg/mL)','peso × 0,016 mL + 50 mL SF',pcm(0.016*w,1,2),'1 mg/kg 6/6h (máx. 60 mg)'],
 ['Sulfato de magnésio 10% (mal asmático)','peso ÷ 2 mL em 50 mL SF, 20–30 min',pcm(w/2,20,1),'50 mg/kg (máx. 2 g)'],
 ['Flumazenil 0,1 mg/mL','1 mL a cada 10 kg',pcm(w/10,2,1),'0,01 mg/kg (máx. 0,2 mg/dose)'],
 ['Naloxona 0,4 mg/mL','intoxicação: peso × 0,25 mL',pcm(0.25*w,5,2),'0,1 mg/kg (máx. 2 mg)']]}),
fix:['Naloxona: intoxicação 0,1 mg/kg (máx. 2 mg); depressão respiratória por opioide em dose terapêutica: 0,001–0,005 mg/kg e repetir.','Midazolam na convulsão: 0,2 mg/kg IM/EV/nasal = peso × 0,04 mL da 5 mg/mL.','Ibuprofeno 100 mg/mL: 10 mg por gota (1 gota/kg = 10 mg/kg). 50 mg/mL: 5 mg por gota (2 gotas/kg).','Sódio corrigido: Na + 1,6 × (glicemia − 100) ÷ 100.','Amoxicilina-clavulanato 400 mg/5 mL: máx. 10 mL por dose; ≥ 40 kg, comprimido 875 mg.']}
];

/* ---------- Antibióticos e corticoide VO ---------- */
MP2.push({id:'h-vo',t:'Antibióticos e corticoide VO pelo peso (receitas em mL)',g:'No hospital — criança',p:1,
html:w=>table({h:['Medicação','Regra','Para '+fmt(w)+' kg','Dose · máx.'],r:[
 ['Amoxicilina 250 mg/5 mL','peso ÷ 2 mL 12/12h, 7–10 dias',pcm(w/2,20),'50 mg/kg/dia · máx. 500 mg/dose (10 mL)'],
 ['Amoxicilina 400 mg/5 mL (dose alta: OMA, PAC)','peso ÷ 2 mL 12/12h',pcm(w/2,12.5),'80 mg/kg/dia · máx. 1 g/dose (12,5 mL)'],
 ['Amoxicilina-clavulanato 250 mg/5 mL','peso ÷ 3 mL 8/8h',pcm(w/3,10),'50 mg/kg/dia · máx. 500 mg/dose'],
 ['Amoxicilina-clavulanato 400 mg/5 mL','peso ÷ 3 mL 12/12h',pcm(w/3,10),'≈ 50 mg/kg/dia · máx. 10 mL (≈ 875 mg); ≥ 40 kg comprimido'],
 ['Amoxicilina-clavulanato 600 mg/5 mL (ES)','peso ÷ 2,7 mL 12/12h',pcm(w/2.7,7.5),'90 mg/kg/dia · máx. 7,5 mL'],
 ['Azitromicina 200 mg/5 mL','peso ÷ 4 mL 1x/dia por 3 dias',pcm(w/4,12.5),'10 mg/kg/dia · máx. 500 mg (12,5 mL)'],
 ['Claritromicina 250 mg/5 mL','peso × 0,15 mL 12/12h',pcm(0.15*w,10),'15 mg/kg/dia · máx. 500 mg/dose'],
 ['Cefalexina 250 mg/5 mL','peso ÷ 4 mL 6/6h (ou peso ÷ 2 12/12h)',pcm(w/4,10)+' · ou '+pcm(w/2,20),'50 mg/kg/dia · máx. 500 mg (6/6h) ou 1 g (12/12h)'],
 ['Cefaclor 250 mg/5 mL','peso ÷ 2,5 mL 12/12h',pcm(w/2.5,10),'40 mg/kg/dia · máx. 1 g/dia'],
 ['Cefuroxima 250 mg/5 mL','peso × 0,3 mL 12/12h',pcm(0.3*w,10),'30 mg/kg/dia · máx. 500 mg/dose'],
 ['Prednisolona 3 mg/mL','peso ÷ 3 mL 1x/dia, 3–5 dias',pcm(w/3,13.5),'1 mg/kg · máx. 40 mg (13,5 mL)'],
 ['Prednisolona 11 mg/mL gotas','1,8 gota/kg 1x/dia',pcm(1.8*w,73,0,'gotas'),'1 mg/kg · máx. 40 mg']]}),
fix:['Azitromicina: 10 mg/kg/dia por 3 dias, ou 10 mg/kg no D1 e 5 mg/kg (peso ÷ 8 mL) do D2 ao D5. Faringite: 12 mg/kg/dia por 5 dias.','Ondansetrona EV: 0,15 mg/kg (peso × 0,075 mL da 2 mg/mL), máx. 4 mg em < 40 kg.']});

/* ---------- Upgrades: asma grave, crise convulsiva, CAD ---------- */
(function(){const f=id=>PED.find(t=>t.id==id);
const a=f('asmaped');
a.blocks=[['Crise grave / mal asmático (prescrição)',w=>{const v100=w*10<=100;return H(`1) MONITORIZAÇÃO + ACESSO VENOSO + GLICEMIA CAPILAR
2) O2 EM MÁSCARA COM RESERVATÓRIO 6 L/MIN OU VENTURI 50% 12 L/MIN
3) SALBUTAMOL 5 MG/ML - 10 GOTAS + 5 ML SF 0,9%, INALATÓRIO COM O2 6 L/MIN, 20/20 MIN (3 ETAPAS), INTERCALADO COM IPRATRÓPIO, POR ATÉ 3 H
   (OU SPRAY 100 MCG: §puf§ JATOS COM ESPAÇADOR — 1 JATO A CADA 2 KG, 6 A 10)
4) IPRATRÓPIO 0,25 MG/ML - §atr§ GOTAS + 5 ML SF 0,9%, INALATÓRIO COM O2 6 L/MIN, 20/20 MIN (3 ETAPAS), INTERCALADO COM SALBUTAMOL
5) HIDROCORTISONA §hfr§ - 01 FR + 5 ML AD (§hc§ MG/ML) - FAZER §hat§ ML (10 MG/KG = §hmg§ MG), EV LENTO EM 20 MIN, AGORA (ATAQUE)
6) HIDROCORTISONA §hfr§ - 01 FR + 5 ML AD - FAZER §hmt§ ML (5 MG/KG = §hmm§ MG), EV EM 20 MIN, 6/6H (PRIMEIRAS 24 H)
   SEM ACESSO: HIDROCORTISONA 100 MG - 01 FR + 2 ML AD, IM, AGORA
   OU PREDNISOLONA 3 MG/ML - FAZER §pred§ ML (1 MG/KG), VO, 1X/DIA
7) SE REFRATÁRIO: SULFATO DE MAGNÉSIO 10% - FAZER §mg§ ML (PESO ÷ 2 = 50 MG/KG) + 30 ML SF 0,9%, EV, EM 30 MIN (PODE REPETIR EM 4-6 H)
8) MANTER SALBUTAMOL 1/1H; CONSIDERAR VNI; REAVALIAR A CADA 30-60 MIN
9) EXAMES: RX DE TÓRAX, GASOMETRIA, ELETRÓLITOS, HEMOGRAMA, PCR, GLICEMIA`,
{puf:c(Math.max(6,Math.min(10,Math.round(w/2))),0),atr:c(w<20?20:40,0),hfr:v100?'100 MG':'500 MG',hc:v100?'20':'100',hat:c(Math.min(10*w,500)/(v100?20:100),1),hmg:c(Math.min(10*w,500),0),hmt:c(5*w/(v100?20:100),1),hmm:c(5*w,0),pred:c(Math.min(w,60)/3,1),mg:c(Math.min(w/2,20),1)})}]];
a.fix=['Hidrocortisona: ataque 10 mg/kg, manutenção 5 mg/kg 6/6h nas primeiras 24 h. Frasco de 100 mg em 5 mL = 20 mg/mL (10 × peso ÷ 20); de 500 mg em 5 mL = 100 mg/mL (10 × peso ÷ 100). Até 10 kg o cálculo usa o de 100 mg.','Acima de ~40 kg, 5 mg/kg 6/6h passa da dose de adulto (100–200 mg 6/6h): use a dose de adulto como teto.','Sem resposta a beta-2 + corticoide + magnésio + VNI: IOT e vaga de UTI. SNG aberta e SVD (diurese 1–2 mL/kg/h) se necessário.'];
a.src='GINA 2024; SBP.';

const cv=f('convped');
cv.fl=w=>[`<b>0–5 min:</b> via aérea, O₂ 100%, oximetria, monitor, acesso, glicemia capilar. Hipoglicemia: SG 10% 2,5 mL/kg = ${c(2.5*w,0,'mL')}; sem acesso: glucagon 0,03 mg/kg = ${cm(0.03*w,1,2,'mg')} IM/SC (1 mg/mL: ${cm(0.03*w,1,2,'mL')}).`,
 `<b>Crise &gt; 5 min — benzodiazepínico:</b> diazepam 0,2–0,3 mg/kg EV em 1 min = ${cm(0.3*w,10,1,'mg')} (10 mg/2 mL: ${cm(0.06*w,2,2,'mL')}, sem diluir) · sem acesso: midazolam 0,2 mg/kg IM/nasal/bucal = ${cm(0.2*w,10,1,'mg')} (5 mg/mL: ${cm(0.04*w,2,2,'mL')}) ou diazepam retal 0,5 mg/kg = ${cm(0.5*w,20,1,'mg')}.`,
 'Persiste após 5 min: repetir o benzodiazepínico 1 vez.',
 `<b>2ª linha (persiste):</b> fenitoína 20 mg/kg = ${cm(20*w,1500,0,'mg')} (50 mg/mL: ${cm(0.4*w,30,1,'mL')}) em SF, ≤ 1 mg/kg/min (máx. 50 mg/min); pode completar +10 mg/kg · em uso crônico de fenitoína: fenobarbital 20 mg/kg = ${c(20*w,0,'mg')} (100 mg/mL: ${c(0.2*w,1,'mL')}) · levetiracetam 40–60 mg/kg = ${cr(40*w,Math.min(60*w,4500),0,'mg')} EV em 10–15 min · ácido valproico 40 mg/kg = ${cm(40*w,3000,0,'mg')} (evitar &lt; 2 anos e hepatopatia).`,
 `<b>Refratário (&gt; 30–60 min) — UTI:</b> midazolam 0,2 mg/kg = ${cm(0.2*w,10,1,'mg')} em bolus, depois 0,1 mg/kg/h = ${c(0.1*w,2,'mg/h')} (titular até 0,4) · ou tiopental 1–3 mg/kg e 3–5 mg/kg/h · ou propofol · IOT e EEG.`];
cv.fix=['Crise febril simples (6 m–5 a, generalizada, &lt; 15 min, única em 24 h): não precisa de exames, EEG nem imagem; procurar e tratar o foco; observar ~2 h e orientar.','Crise febril complexa (&gt; 15 min, focal ou repetida): internar/observar, investigar. Punção lombar obrigatória se sinais meníngeos; considerar se 6–12 meses com vacinação incompleta ou se já em antibiótico.','Letargia, petéquias, rigidez de nuca, fontanela abaulada: tratar como meningite.','Pós-TCE: TC de crânio. Punção só com o paciente estável e sem sinais de hipertensão intracraniana.','Fenitoína: 20 mg/kg; se não cessar, mais 10 mg/kg (total 30).'];
cv.src='AES 2016; ILAE; SBP.';

const cd=f('cadped');
cd.tab={h:['Gravidade','pH','Bicarbonato'],r:[['Leve','&lt; 7,3','&lt; 18'],['Moderada','&lt; 7,2','&lt; 10'],['Grave','&lt; 7,1','&lt; 5']]};
cd.blocks=[['Insulina e potássio (prescrição)',w=>H(`INSULINA REGULAR 100 UI/ML - 0,25 ML (25 UI) + 250 ML SF 0,9% (0,1 UI/ML), EV, EM BIC: §r1§ ML/H (0,1 UI/KG/H) OU §r05§ ML/H (0,05 UI/KG/H)
  — INICIAR APÓS A EXPANSÃO, SEM BOLUS; CORRER 30-50 ML NO EQUIPO ANTES (ADSORÇÃO)
ALTERNATIVA (LEVE): INSULINA ULTRARRÁPIDA §uu§ UI (0,15 UI/KG), SC, 2/2H
POTÁSSIO 40 MEQ/L NO SORO (SE K 3,5-5,5 E DIURESE): KCL 19,1% 8 ML OU KCL 10% 15 ML EM CADA 500 ML
GASOMETRIA VENOSA, NA, K, CL, MG, P, UREIA E CREATININA 2/2-4/4H; GLICEMIA CAPILAR 1/1H; BALANÇO HÍDRICO`,{r1:c(w,1),r05:c(w/2,1),uu:c(0.15*w,1)})]];
cd.fix=['Todos internam; moderada/grave, &lt; 5 anos ou alteração neurológica: UTI até resolver a acidose. Quadro leve que aceita VO: dispensa soro EV.','Sódio corrigido = Na + 1,6 × (glicemia − 100) ÷ 100.','K &lt; 3,5: repor antes/junto e segurar a insulina; K &gt; 5,5: só após diurese e queda do K. Fósforo &lt; 1: fosfato de potássio EV.','Edema cerebral: cefaleia, rebaixamento, bradicardia, HAS, queda da saturação → tratar já (manitol ou NaCl 3%) e reduzir a velocidade do soro.'];
cd.src='ISPAD 2022.';
})();

/* ---------- Lactente: fórmulas, regurgitação/DRGE, APLV, cólica, constipação ---------- */
function formVol(w){const dia=Math.min(150*w,1000);return {dia,m8:dia/8,m6:dia/6,g:dia*4.5/30,lat:dia*4.5/30*30/400}}
function formRx(nome,w){const v=formVol(w);return H(`${nome} - 1 MEDIDA RASA PARA CADA 30 ML DE ÁGUA FERVIDA (MORNA)
OFERECER §m8§ ML (§k8§ MEDIDAS) DE 3/3H (8X/DIA) OU §m6§ ML (§k6§ MEDIDAS) DE 4/4H (6X/DIA) — META ≈ §dia§ ML/DIA
PREPARAR NA HORA; DESPREZAR SOBRAS APÓS 1 H
CONSUMO ≈ §g§ G/DIA = §lat§ LATAS DE 400 G POR MÊS`,{m8:c(Math.max(30,Math.round(v.m8/30)*30),0),k8:c(Math.max(1,Math.round(v.m8/30)),0),m6:c(Math.max(30,Math.round(v.m6/30)*30),0),k6:c(Math.max(1,Math.round(v.m6/30)),0),dia:c(v.dia,0),g:c(v.g,0),lat:c(Math.ceil(v.lat),0)})}
const LACT=[
{id:'formulas',t:'Fórmulas infantis: qual usar, preparo e volume',g:'Recém-nascido e lactente',p:1,kw:'fórmula leite artificial nan aptamil enfamil pepti neocate alfamino althera alfaré pregomin nutramigen AR sem lactose soja',
tab:{h:['Tipo','Quando usar','Exemplos no Brasil'],r:[
 ['Partida (1) / seguimento (2)','Sem aleitamento ou complemento. 1 até 6 meses, 2 de 6–12 meses','Nan Supreme/Comfor 1 e 2, Aptamil Profutura 1 e 2, Enfamil Premium 1 e 2'],
 ['Prematuro','RN pré-termo / baixo peso até ~40–52 semanas corrigidas','Pré-Nan, Aptamil Pré, Enfamil Prematuros'],
 ['Antirregurgitação (AR)','Regurgitação que incomoda com bom ganho de peso, sem suspeita de APLV','Nan AR, Aptamil AR, Enfamil AR'],
 ['Sem lactose','Raramente: diarreia persistente com intolerância secundária. Não serve para APLV','Nan Sem Lactose, Aptamil Sem Lactose, Enfamil O-Lac'],
 ['Parcialmente hidrolisada (HA)','Não trata APLV (não usar no diagnóstico nem no tratamento)','Nan HA, Aptamil HA'],
 ['Soja','APLV mediada por IgE, &gt; 6 meses, sem sintomas gastrointestinais','Aptamil Soja 1/2, Nan Soy'],
 ['<b>Extensamente hidrolisada (FEH)</b>','<b>1ª escolha na APLV</b> e na prova terapêutica de regurgitação/DRGE com suspeita de APLV','Proteína do soro: Aptamil Pepti, Althéra (com lactose), Alfaré (sem lactose, com TCM), Pregomin Pepti · Caseína: Nutramigen, Pregestimil'],
 ['<b>Aminoácidos (FAA)</b>','Anafilaxia, falha da FEH após 2–4 sem, enterocolite (FPIES) grave, desnutrição/sangramento importante, esofagite eosinofílica, múltiplas alergias','Neocate LCP, Alfamino, Puramino, AminoMed']]},
blocks:[['Prescrição de fórmula pelo peso (150 mL/kg/dia, máx. 1 L)',w=>formRx('FÓRMULA INFANTIL [NOME]',w)]],
fix:['Preparo: quase todas são 1 medida rasa (4,3–4,6 g) para 30 mL de água fervida e amornada — 4 medidas = 120 mL. Não concentrar nem diluir mais.','Volume: 150 mL/kg/dia até 6 meses (100–120 kcal/kg/dia), sem passar de ~1 L/dia; depois dos 6 meses, 500–700 mL/dia + alimentação complementar.','Volume aproximado por mamada: 1º mês 60–90 mL (8x) · 2º mês 90–120 mL (7x) · 3–4 m 120–150 mL (6x) · 4–6 m 150–210 mL (5–6x).','Composto lácteo e leite de vaca integral não são fórmula: não usar &lt; 1 ano. Leite de cabra e bebidas vegetais não tratam APLV.','Prioridade sempre: aleitamento materno exclusivo até 6 meses.']},

{id:'drge',t:'Regurgitação e DRGE do lactente: o que fazer',g:'Recém-nascido e lactente',p:1,kw:'refluxo drge regurgitação vômito lactente omeprazol esomeprazol fórmula AR espessada',
fl:w=>[{q:'Tem sinal de alarme?',b:[['Sim — investigar (não é refluxo até provar)','Vômito bilioso ou em jato progressivo (2–8 sem: estenose de piloro → USG)','Hematêmese, melena, sangue nas fezes','Perda/parada de ganho de peso, desidratação','Início após 6 meses ou persistência após 12–18 meses','Febre, letargia, fontanela abaulada, convulsão, macro/microcefalia (SNC, ITU, sepse)','Distensão abdominal (obstrução, Hirschsprung)'],['Não','Seguir os passos abaixo']]},
 '<b>Regurgitador feliz</b> (ganha peso, sem irritabilidade importante): só orientar. Melhora até 12–18 meses. Não precisa de exame nem remédio.',
 `<b>1. Ajustar a alimentação:</b> evitar superalimentação (fórmula: ~150 mL/kg/dia = ${c(Math.min(150*w,1000),0,'mL/dia')}), mamadas menores e mais frequentes, arrotar no meio e no fim. Dormir sempre de barriga para cima (não elevar cabeceira nem posição prona). Evitar fumaça de cigarro.`,
 '<b>2. Engrossar:</b> se em fórmula, trocar por fórmula AR (Nan AR, Aptamil AR, Enfamil AR) na mesma diluição (1 medida/30 mL). Não acrescentar cereal à fórmula AR. Em aleitamento materno, não suspender a amamentação.',
 '<b>3. Prova terapêutica para APLV por 2–4 semanas</b> (refluxo + irritabilidade, eczema, sangue nas fezes, baixo ganho): amamentado → dieta materna sem leite de vaca e derivados; em fórmula → fórmula extensamente hidrolisada (Aptamil Pepti, Althéra, Pregomin Pepti, Nutramigen). Melhorou: manter e tratar como APLV.',
 `<b>4. Supressão ácida só na DRGE</b> (esofagite, recusa alimentar com baixo ganho, sintomas que persistem após 1–3) por 4–8 semanas: omeprazol 1 mg/kg/dia (0,7–2) = ${cm(w,20,1,'mg')} 1x/dia em jejum (suspensão manipulada 2 mg/mL: ${cm(w/2,10,1,'mL')}) <i>ou</i> esomeprazol sachê ${w<5?'2,5 mg (3–5 kg)':w<7.5?'5 mg (5–7,5 kg)':w<20?'10 mg (7,5–20 kg)':'10–20 mg (≥ 20 kg)'} 1x/dia. Reavaliar em 4–8 semanas; sem resposta, suspender e encaminhar ao gastropediatra.`,
 '<b>5. Encaminhar</b> (gastroped): falha da prova com IBP, alarme, sintomas respiratórios recorrentes (pneumonia de repetição, apneia).'],
alta:w=>[`Orientações: mamadas menores e mais frequentes; arrotar; dormir de barriga para cima; não deitar logo após mamar (manter no colo 20–30 min)`,'Retorno se vômito verde, sangue, perda de peso, recusa alimentar ou choro inconsolável'],
fix:['Não usar de rotina: domperidona, bromoprida, metoclopramida (sem benefício e com efeitos adversos), antiácido, IBP em lactente que só regurgita.','IBP aumenta risco de pneumonia, GECA e candidíase: usar pelo menor tempo.'],src:'NASPGHAN/ESPGHAN 2018.'},

{id:'aplv',t:'APLV: diagnóstico, dieta da mãe e qual fórmula',g:'Recém-nascido e lactente',p:1,kw:'alergia proteína leite de vaca aplv proctocolite fpies enterocolite fórmula extensamente hidrolisada aminoácidos',
tab:w=>({h:['Forma','Como aparece','O que fazer'],r:[
 ['Imediata (IgE)','Minutos a 2 h após o leite: urticária, angioedema, vômito, sibilância, anafilaxia',`Anafilaxia: adrenalina IM 0,01 mg/kg = ${cm(0.01*w,0.3,2,'mg')}. Excluir leite. FEH (ou FAA se anafilaxia). IgE específica/prick com alergista`],
 ['Proctocolite','Lactente bem, ganhando peso, com muco e raias de sangue nas fezes (geralmente amamentado)','Manter amamentação + dieta materna sem leite 2–4 sem. Melhora em 72 h a 2 sem'],
 ['Enterocolite (FPIES)','Vômitos repetidos 1–4 h após ingerir, palidez, letargia, hipotonia, pode chocar; sem lesões de pele',`SF 0,9% 20 mL/kg = ${c(20*w,0,'mL')} EV + ondansetrona 0,15 mg/kg = ${cm(0.15*w,4,1,'mg')}. Corticoide se grave. Depois FEH (FAA se grave)`],
 ['Enteropatia / DRGE / cólica','Diarreia crônica, baixo ganho, refluxo e irritabilidade que não melhoram','Prova terapêutica com exclusão por 2–4 sem e reexposição']]}),
blocks:[['Dieta da mãe (amamentando)',`DIETA ISENTA DE LEITE DE VACA E DERIVADOS (LEITE, QUEIJO, IOGURTE, REQUEIJÃO, MANTEIGA, CREME DE LEITE, DOCE DE LEITE, CHOCOLATE AO LEITE)
LER RÓTULOS: EVITAR "CASEÍNA, CASEINATO, SORO DE LEITE, WHEY, LACTOALBUMINA, LACTOGLOBULINA, COMPOSTO LÁCTEO"
LEITE DE CABRA, OVELHA E BÚFALA TAMBÉM CAUSAM REAÇÃO
CARBONATO DE CÁLCIO 500 MG ------ 1 CP VO 12/12H (1.000 MG/DIA DE CÁLCIO) + VITAMINA D 1.000 UI/DIA
REAVALIAR EM 2-4 SEMANAS`],
 ['Fórmula para o bebê (pelo peso)',w=>formRx('FÓRMULA EXTENSAMENTE HIDROLISADA (APTAMIL PEPTI / ALTHÉRA / PREGOMIN PEPTI / NUTRAMIGEN)',w)]],
fix:['Diagnóstico: excluir por 2–4 semanas → melhorou → reexpor (teste de provocação). Piorou de novo = APLV confirmada. Na forma IgE com reação grave, não reexpor fora do hospital.','Escolha da fórmula: FEH é a 1ª opção em qualquer idade &lt; 2 anos. FAA se anafilaxia, falha da FEH em 2–4 semanas, FPIES grave, desnutrição grave, sangramento importante ou esofagite eosinofílica. Soja só &gt; 6 meses, forma IgE sem sintoma GI.','Não servem: fórmula HA (parcialmente hidrolisada), sem lactose, leite de cabra, bebidas vegetais (arroz, aveia, amêndoa).','Duração: pelo menos 6 meses de dieta ou até 9–12 meses de idade; depois teste de provocação (escada do leite em casa nas formas não IgE leves).','Pelo SUS: FEH, FAA e soja de 0–24 meses com laudo — o bloco acima já calcula latas/mês.','Introdução alimentar aos 6 meses normalmente, sem leite e derivados; sem atraso de outros alergênicos.'],src:'Consenso Brasileiro de Alergia Alimentar (SBP/ASBAI) 2018; ESPGHAN 2023.'},

{id:'colica',t:'Cólica do lactente e choro excessivo',g:'Recém-nascido e lactente',p:1,kw:'cólica choro lactente probiótico reuteri simeticona',
fl:w=>[{q:'Algum sinal de doença orgânica?',b:[['Sim — investigar a causa','Febre (ITU, sepse, meningite)','Vômitos, baixo ganho de peso, sangue nas fezes (APLV, invaginação)','Choro agudo em crise com palidez e "geleia de morango" (invaginação → USG)','Hérnia endurecida, testículo doloroso, fio de cabelo em dedo/pênis (torniquete)','Choro que começa após 4 meses'],['Não — cólica (&lt; 5 meses, choro de fim de tarde, bebê bem e ganhando peso)','Seguir abaixo']]},
 '<b>Explicar e acolher:</b> é benigno e passa até 4–5 meses. Pausa para os pais se exaustos (risco de sacudir o bebê).',
 '<b>Acalmar:</b> colo, contato pele a pele, ninar, ruído branco, banho morno, massagem abdominal, passeio; evitar excesso de estímulo.',
 '<b>Amamentado:</b> Lactobacillus reuteri DSM 17938 5 gotas VO 1x/dia por 21–28 dias (reduz o choro). Mãe sem leite de vaca por 2 semanas se houver outros sinais de APLV (eczema, refluxo importante, sangue nas fezes).',
 '<b>Em fórmula:</b> conferir preparo e volume (superalimentação); se outros sinais de APLV, trocar por fórmula extensamente hidrolisada por 2–4 semanas.'],
fix:['Não usar: simeticona (não é melhor que placebo), antiespasmódico (contraindicado em lactente), chás, fórmula sem lactose ou de soja "para cólica".']},

{id:'constip-lact',t:'Constipação e disquesia no lactente',g:'Recém-nascido e lactente',p:1,kw:'constipação intestino preso lactente peg lactulose disquesia',
rx:w=>['<b>Disquesia</b> (&lt; 9 meses, faz força e chora 10–20 min e sai fezes moles): normal — não usar laxante nem estímulo retal.','<b>Amamentado</b> sem evacuar vários dias com fezes moles: normal.',
 `<b>Constipação real</b> (fezes duras, dor): fórmula — conferir diluição; &gt; 6 meses — água, frutas (ameixa, mamão, pera), fibras.`,
 `Lactulose 667 mg/mL: 1–2 mL/kg/dia = ${cr(w,Math.min(2*w,30),0,'mL/dia')} em 1–2 tomadas (opção &lt; 6 meses).`,
 `PEG 4000 (&gt; 6 meses): manutenção 0,4–0,8 g/kg/dia = ${cr(0.4*w,Math.min(0.8*w,17),1,'g/dia')} · desimpactação 1–1,5 g/kg/dia = ${cr(w,Math.min(1.5*w,100),0,'g/dia')} por 3–6 dias.`,
 `Fecaloma/dor intensa: supositório de glicerina infantil ou enema glicerinado 10 mL/kg = ${c(10*w,0,'mL')} aquecido.`],
al:['Atraso na eliminação de mecônio (&gt; 48 h), distensão, vômitos ou baixo ganho: pensar em Hirschsprung, hipotireoidismo, fibrose cística.']}
];
{const i=PED.findIndex(t=>t.id=='lact');PED.splice(i,1,...LACT)}
{const rn=PED.find(t=>t.id=='rn');rn.rx=w=>['<b>Normal:</b> perda de até 10% do peso, recuperado em 10–14 dias; regurgitação; acne neonatal; milium; eritema tóxico; soluço; espirros; crise genital (pseudomenstruação).',
 '<b>Sinais de alarme:</b> febre ≥ 37,8 °C ou hipotermia, icterícia nas primeiras 24 h ou abaixo do umbigo, vômito bilioso, gemência, apneia, recusa alimentar, letargia, cianose, perda &gt; 10% do peso.',
 `<b>Febre em &lt; 28 dias:</b> internar, hemograma, PCR, hemocultura, urina com urocultura, LCR. Ampicilina 50 mg/kg = ${c(50*w,0,'mg')} EV 8/8h (≤ 7 dias) ou 6/6h (&gt; 7 dias) + gentamicina 4 mg/kg = ${c(4*w,1,'mg')} 24/24h (ou cefotaxima 50 mg/kg 8/8h se suspeita de meningite) + aciclovir 20 mg/kg = ${c(20*w,0,'mg')} 8/8h se vesículas, convulsão, LCR alterado ou mãe com herpes.`,
 '<b>Icterícia:</b> &lt; 24 h de vida = patológica → bilirrubina total e frações, tipagem da mãe e do RN, Coombs, Hb/reticulócitos. Após 24 h: dosar BT se icterícia até o abdome ou fator de risco e plotar no nomograma da AAP 2022 (idade em horas × IG) para decidir fototerapia. Direta &gt; 1 mg/dL ou acolia/colúria = colestase → investigar atresia de vias biliares já.',
 '<b>Hipoglicemia</b> (HGT &lt; 45 sintomático ou &lt; 25 nas 1ªs 4 h): G10% 2 mL/kg EV em bolus e depois VIG 4–6 mg/kg/min (ver Prescrição hospitalar em mL).',
 '<b>Coto umbilical:</b> álcool 70% até cair (7–15 dias). Hiperemia periumbilical que avança = onfalite → internar, oxacilina + gentamicina.',
 '<b>Monilíase oral:</b> nistatina 100.000 UI/mL 1 mL em cada lado da boca 6/6h por 7–14 dias (tratar mamilos da mãe).',
 '<b>Regurgitação, cólica, intestino:</b> ver os temas abaixo.']}

/* ---------- Pediatria: temas completados (problema → conduta) ---------- */
(function(){const f=id=>PED.find(t=>t.id==id);let t;
t=f('bronq');
t.rx=w=>['<b>Diagnóstico clínico:</b> &lt; 2 anos, 1º episódio de sibilância/crepitações após 2–3 dias de coriza. Sem exames de rotina (RX só se dúvida ou gravidade).',
 `<b>Lavagem nasal</b> com SF 0,9% 1–2 mL em cada narina + aspiração antes das mamadas e quando obstruir.`,
 `<b>O₂</b> se SatO₂ &lt; 90–92% (cateter 0,5–2 L/min). Desconforto moderado/grave ou falha do O₂: <b>CNAF 2 L/kg/min</b> = ${cm(2*w,40,0,'L/min')}, FiO₂ para Sat 92–97%.`,
 `<b>Hidratação:</b> se aceita &lt; 50% da dieta, SNG com leite/fórmula fracionada; se não tolera, EV isotônico (SF 0,9% ou RL + glicose 5%) a 70–80% da manutenção.`,
 '<b>Internado:</b> salina hipertônica 3% 4 mL NBZ 8/8h pode reduzir o tempo de internação (preparo: 4 mL de NaCl 20% + 26 mL de AD → 2,7%; ou pronta).',
 '<b>Não usar de rotina:</b> salbutamol, adrenalina, corticoide, antibiótico, fisioterapia respiratória, antitussígeno.',
 'Piora com cansaço, apneia, gemência, hipercapnia: UTI (CPAP/VNI, IOT).'];
t.alta=w=>['Soro fisiológico 0,9% ---- 1 frasco: aplicar 1–2 mL em cada narina antes das mamadas e quando estiver obstruído, e aspirar','Dipirona gotas 500 mg/mL: '+Math.max(1,Math.round(w/2))+' gotas VO até 6/6h se febre ≥ 37,8 °C','Oferecer mamadas menores e mais frequentes; cabeceira 30° acordado','Retornar se: cansaço, costelas afundando, gemido, pausas na respiração, lábios roxos, mamar menos da metade, febre &gt; 3 dias. Duração esperada: 2–3 semanas de tosse'];
t.al=['Internar: SatO₂ &lt; 90–92%, desconforto moderado/grave, apneia, aceita &lt; 50% da dieta ou desidratado, &lt; 3 meses (ou &lt; 6 com fator de risco), prematuro &lt; 35 sem, cardiopatia, pneumopatia crônica, imunodeficiência, família sem condição de retorno.'];
t.fix=['Prevenção: nirsevimabe dose única antes da sazonalidade (programas públicos) ou palivizumabe 15 mg/kg IM mensal nos grupos de risco.'];

t=f('crupe');
t.rx=w=>['<b>Leve</b> (tosse ladrante, sem estridor em repouso): dexametasona dose única e alta.',
 `Dexametasona 0,15–0,6 mg/kg = ${cr(0.15*w,Math.min(0.6*w,16),1,'mg')} VO ou IM, dose única (4 mg/mL: ${cr(0.15*w/4,Math.min(0.6*w,16)/4,2,'mL')}). VO tem o mesmo efeito: usar a solução injetável pela boca se não tiver elixir.`,
 `<b>Moderado/grave</b> (estridor em repouso, tiragem): dexametasona 0,6 mg/kg = ${cm(0.6*w,16,1,'mg')} + adrenalina NBZ 0,5 mL/kg da 1 mg/mL pura = ${cm(0.5*w,5,1,'mL')} (máx. 5 mL; no protocolo do hospital, máx. 3 mL) com O₂ 6–8 L/min; pode repetir a cada 15–20 min. Observar 2–4 h após a última adrenalina (efeito rebote).`,
 'O₂ se SatO₂ &lt; 92%. Manter a criança no colo, sem procedimentos que a agitem.',
 'Insuficiência respiratória: IOT com tubo 0,5–1 número menor que o previsto, pelo profissional mais experiente.'],
t.alta=w=>[`Dexametasona já feita (dose única). Se a solução foi IM/VO aqui, não precisa repetir em casa`,'Ambiente calmo, hidratação; febre: dipirona/paracetamol','Retornar se: barulho ao respirar parado, costelas afundando, lábios roxos, salivação/dificuldade de engolir, sonolência'];
t.al=['Toxemia + febre alta + salivação/disfagia: epiglotite ou traqueíte bacteriana — não examinar a garganta, chamar via aérea difícil.','Início súbito sem pródromo: corpo estranho.'];

t=f('anafped');
t.rx=w=>[`<b>Adrenalina IM</b> na face anterolateral da coxa: 0,01 mg/kg da 1 mg/mL = ${cm(0.01*w,w>=40?0.5:0.3,2,'mL')} (máx. 0,3 mL pré-púbere / 0,5 mL adolescente). Repetir a cada 5–15 min se não melhorar.`,
 'Deitar com pernas elevadas (sentado se dispneia; decúbito lateral se vomitando). O₂ 10 L/min em máscara.',
 `Hipotensão/má perfusão: SF 0,9% 20 mL/kg = ${c(20*w,0,'mL')} rápido, repetir.`,
 `Broncoespasmo persistente: salbutamol NBZ (2,5 mg &lt; 20 kg; 5 mg ≥ 20 kg) ou spray.`,
 `Refratária a 2–3 doses IM: adrenalina contínua 0,1–1 mcg/kg/min (1 mg + 100 mL SF = 10 mcg/mL → 0,1 mcg/kg/min = ${c(0.1*w*60/10,1,'mL/h')}).`,
 `Adjuvantes (não substituem adrenalina): difenidramina 1 mg/kg = ${cm(w,50,0,'mg')} EV/IM; metilprednisolona 1–2 mg/kg = ${cm(1.5*w,60,0,'mg')} EV.`,
 'Observar 6–12 h (24 h se reação grave, asma ou necessidade de 2+ doses).'];
t.alta=w=>[`Prednisolona 3 mg/mL: ${fmt(Math.min(w,40)/3,1)} mL VO 1x/dia por 3 dias`,`Desloratadina 0,5 mg/mL: ${w<10?'2':w<20?'2,5':w<40?'5':'10'} mL VO 1x/dia por 5 dias`,`Adrenalina autoinjetável ${w<25?'0,15':'0,3'} mg: aplicar na coxa e procurar o PS se nova reação (orientar demonstração)`,'Evitar o desencadeante; encaminhar ao alergista; plano de ação escrito'];

t=f('sepseped');
t.rx=w=>['<b>Reconhecer:</b> infecção + taquicardia/taquipneia, alteração da perfusão (TEC &gt; 2 s, pulsos finos, pele moteada), alteração da consciência, hipotensão (tardia).',
 'O₂, monitor, 2 acessos ou intraósseo em 5 min; glicemia, lactato, hemograma, culturas.',
 `<b>Antibiótico em até 1 h:</b> ceftriaxona 100 mg/kg = ${cm(100*w,4000,0,'mg')} EV (1 g/10 mL: ${cm(w,40,1,'mL')}) + vancomicina 15 mg/kg = ${cm(15*w,1000,0,'mg')} se choque, pele/cateter ou MRSA. &lt; 1 mês: ampicilina 50 mg/kg + gentamicina 4 mg/kg (ou cefotaxima). Abdome: + metronidazol.`,
 `<b>Bolus</b> de cristaloide balanceado 10–20 mL/kg = ${cr(10*w,20*w,0,'mL')} em 5–20 min, reavaliando após cada um, até 40–60 mL/kg. Parar se estertores, hepatomegalia ou piora respiratória.`,
 `<b>Vasoativo</b> após 40–60 mL/kg (ou antes se sobrecarga), pode ser periférico: adrenalina 0,05–0,3 mcg/kg/min (choque frio) ou noradrenalina 0,05–0,3 mcg/kg/min (choque quente). Seringa 24 mL: ver Sedação e analgesia ▸ seringa de 24 mL.`,
 `Refratário a catecolamina: hidrocortisona 2 mg/kg = ${cm(2*w,100,0,'mg')} EV e depois 50 mg/m²/dia.`,
 'Corrigir hipoglicemia (SG 10% 2 mL/kg) e hipocalcemia (gluconato de cálcio 10% 0,5 mL/kg).',
 '<b>Metas:</b> TEC ≤ 2 s, pulsos normais, PA para a idade, diurese &gt; 1 mL/kg/h, lactato em queda, consciência normal.'];

t=f('pals');
t.fix=['Na criança, bradicardia costuma ser hipóxia: ventilar primeiro.','Causas reversíveis (5H/5T): hipóxia, hipovolemia, H⁺ (acidose), hipo/hipercalemia, hipotermia · tensão no tórax, tamponamento, tóxicos, trombose pulmonar e coronária.','Doses em mL e diluições: Emergências ▸ PCR e glicose: doses em mL.'];

t=f('pacped');
t.rx=w=>[`<b>Ambulatorial</b> (sem sinais de gravidade): amoxicilina 50 mg/kg/dia (até 90 se resistência/creche) — 250 mg/5 mL: ${cm(w/2,20,1,'mL')} VO 12/12h (= 50 mg/kg/dia) por 5–7 dias.`,
 `Alergia não grave à penicilina: cefuroxima 15 mg/kg = ${cm(15*w,500,0,'mg')} 12/12h. Atípica (&gt; 5 anos, tosse arrastada, sem toxemia): azitromicina 10 mg/kg = ${cm(10*w,500,0,'mg')} no D1 e 5 mg/kg D2–D5.`,
 'Reavaliar em 48–72 h: sem melhora → RX, hemograma, pensar em derrame/complicação ou trocar para amoxicilina-clavulanato.',
 `<b>Internada:</b> ampicilina 50 mg/kg = ${cm(50*w,2000,0,'mg')} EV 6/6h ou penicilina cristalina 50.000 UI/kg = ${cm(50000*w,4000000,0,'UI')} 6/6h.`,
 `<b>Grave / complicada / &lt; 2 meses:</b> ceftriaxona 50 mg/kg = ${cm(50*w,2000,0,'mg')} 12/12h; empiema, pneumatocele ou suspeita de S. aureus: + oxacilina 50 mg/kg = ${cm(50*w,2000,0,'mg')} 6/6h (MRSA: vancomicina/clindamicina).`,
 'Derrame pleural significativo: USG e drenagem/cirurgia pediátrica.'];
t.al=['Internar: &lt; 2 meses, SatO₂ &lt; 92%, tiragem subcostal importante, gemência, apneia, recusa alimentar/vômitos, toxemia, derrame, falha do tratamento oral em 48–72 h, condição social.'];
t.alta=w=>[`Amoxicilina 250 mg/5 mL ---- ${Math.ceil(w/2*2*7/150)} frasco(s): dar ${fmt(Math.min(w/2,20),1)} mL VO de 12/12h por 7 dias`,`Dipirona gotas 500 mg/mL: ${Math.max(1,Math.round(w/2))} gotas VO até 6/6h se febre ou dor`,'Retornar em 48–72 h para reavaliação, ou antes se cansaço, febre persistente, piora ou não aceitar líquidos'];

t=f('oma');
t.rx=w=>[`<b>Dor/febre (todos):</b> ibuprofeno 10 mg/kg = ${cm(10*w,400,0,'mg')} 8/8h ou dipirona 15 mg/kg.`,
 `<b>OMA — antibiótico se:</b> &lt; 6 meses; 6–24 meses bilateral ou com otorreia/grave; &gt; 2 anos grave (febre ≥ 39 °C, dor intensa, &gt; 48 h). Leve &gt; 2 anos: observar 48–72 h com analgesia.`,
 `Amoxicilina 80–90 mg/kg/dia (400 mg/5 mL: ${cm(w/2,12.5,1,'mL')} 12/12h) por 10 dias (&lt; 2 anos) ou 5–7 dias (≥ 2 anos).`,
 `Amoxicilina-clavulanato (600 mg/5 mL ES: ${cm(w/2.7,7.5,1,'mL')} 12/12h) se: amoxicilina nos últimos 30 dias, conjuntivite purulenta associada, OMA recorrente ou falha em 48–72 h.`,
 `Alergia não grave: cefuroxima 15 mg/kg 12/12h · vômitos/não aceita VO: ceftriaxona 50 mg/kg IM 1x/dia por 1–3 dias = ${cm(50*w,1000,0,'mg')}.`,
 `<b>Faringite estreptocócica</b> (&gt; 3 anos, febre, exsudato, adenomegalia dolorosa, sem tosse/coriza): amoxicilina 50 mg/kg/dia = ${cm(50*w,1000,0,'mg')} 1x/dia (ou ÷ 12/12h) por 10 dias, ou penicilina benzatina ${w<27?'600.000':'1.200.000'} UI IM dose única. Alergia: azitromicina 12 mg/kg/dia 5 dias.`,
 `<b>Sinusite bacteriana</b> (&gt; 10 dias sem melhora, piora após melhora, ou febre ≥ 39 °C + secreção purulenta 3 dias): amoxicilina 90 mg/kg/dia 10 dias (clavulanato se &lt; 2 anos, creche ou ATB recente). Lavagem nasal com SF.`];
t.al=['Mastoidite (dor/edema atrás da orelha, pavilhão deslocado): internar, ceftriaxona EV e TC. Abscesso periamigdaliano/retrofaríngeo: ORL.'];

t=f('ganem');
t.rx=w=>[`<b>Profilaxia:</b> ferro elementar 1 mg/kg/dia dos 6 aos 24 meses (a termo) = ${c(w,1,'mg/dia')}; prematuro/baixo peso: 2 mg/kg/dia desde 30 dias de vida.`,
 `<b>Tratamento da anemia ferropriva:</b> ferro elementar 3–5 mg/kg/dia = ${cr(3*w,Math.min(5*w,120),0,'mg/dia')} em 1–2 tomadas.`,
 `Sulfato ferroso gotas (25 mg de Fe/mL, ≈ 1,25 mg/gota): ${cr(3*w/1.25,Math.min(5*w,120)/1.25,0,'gotas/dia')} · ferro quelato glicinato 50 mg/mL (≈ 2,5 mg/gota): ${cr(3*w/2.5,Math.min(5*w,120)/2.5,0,'gotas/dia')}.`,
 'Tomar 30 min antes das refeições, com suco cítrico; longe de leite, chá e café. Fezes escuras são esperadas.',
 'Controle: Hb em 4 semanas (deve subir ≥ 1 g/dL); manter por mais 3 meses após normalizar (repor estoque).',
 'Sem resposta: conferir adesão e dose; investigar perda (sangue oculto, parasitas), doença celíaca, talassemia (eletroforese).',
 '<b>Vitamina D:</b> 400 UI/dia até 1 ano (600 UI no 2º ano); prematuro 400–800 UI.',
 'Ferro EV (sacarato férrico) só se intolerância ou má absorção: ver Prescrição hospitalar em mL.'];

t=f('menped');
t.rx=w=>[`<b>ATB empírico</b> (após hemocultura; LCR se estável, sem atrasar o ATB): &gt; 1 mês: ceftriaxona 100 mg/kg/dia = ${cm(50*w,2000,0,'mg')} EV 12/12h (máx. 4 g/dia) + vancomicina 15 mg/kg 6/6h se suspeita de pneumococo resistente/gravidade. &lt; 1 mês: ampicilina + cefotaxima (ou gentamicina) ± aciclovir.`,
 `<b>Dexametasona</b> 0,15 mg/kg = ${cm(0.15*w,10,1,'mg')} EV 6/6h por 2–4 dias, antes ou junto com a 1ª dose do ATB (&gt; 6 semanas; benefício no Hib/pneumococo).`,
 'TC antes da punção só se: déficit focal, papiledema, Glasgow &lt; 13, convulsão recente, imunossupressão.',
 'Hidratação em manutenção normal (não restringir de rotina); tratar convulsão; cabeceira 30°; isolamento respiratório por 24 h de ATB.',
 'Duração: meningococo 7 dias; Hib 7–10; pneumococo 10–14; sem agente 10.',
 `<b>Quimioprofilaxia dos contactantes íntimos</b> (meningococo, Hib): rifampicina 10 mg/kg 12/12h por 2 dias (&lt; 1 mês 5 mg/kg; máx. 600 mg) · alternativa: ceftriaxona IM dose única 125 mg (&lt; 15 anos) / 250 mg · adulto: ciprofloxacino 500 mg dose única. Notificar.`];

t=f('itu');
t.rx=w=>['Coleta por sondagem ou punção suprapúbica (&lt; 2 anos sem controle); jato médio nos maiores. Saco coletor só serve para excluir.',
 `<b>VO</b> (bom estado, aceita VO, &gt; 2–3 meses): cefuroxima 15 mg/kg = ${cm(15*w,500,0,'mg')} 12/12h <b>ou</b> amoxicilina-clavulanato 40–50 mg/kg/dia (400 mg/5 mL: ${cm(w/3,10,1,'mL')} 12/12h) <b>ou</b> cefalexina 50 mg/kg/dia (250 mg/5 mL: ${cm(w/4,10,1,'mL')} 6/6h). Ajustar pela urocultura.`,
 `<b>EV</b> (&lt; 2–3 meses, toxemia, vômitos, desidratação, uropatia): ceftriaxona 50–75 mg/kg/dia = ${cm(75*w,2000,0,'mg')} 1x/dia; &lt; 1 mês: ampicilina + gentamicina. Passar a VO após 48–72 h afebril.`,
 'Duração: febril (pielonefrite) 7–10 dias; cistite em maiores 3–5 dias.',
 'USG de rins e vias urinárias após o 1º episódio febril em &lt; 2 anos, ou se recorrente/atípica. Profilaxia antibiótica não é rotina.',
 'Reavaliar em 48 h: persistência da febre → nova cultura, USG (abscesso, obstrução).'];
t.alta=w=>[`Cefuroxima 250 mg/5 mL: ${fmt(Math.min(0.3*w,10),1)} mL VO 12/12h por 10 dias (ou conforme antibiograma)`,'Dipirona/paracetamol se febre','Retornar em 48 h para checar febre e urocultura; antes se vômitos, prostração ou não urinar'];
})();
