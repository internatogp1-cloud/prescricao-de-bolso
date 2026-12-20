/* ================= PEDIATRIA NO HOSPITAL — novos macetes (anotações de 15/12/2023 + receitas EG) ================= */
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
fix:['⚠️ Midazolam: a anotação "fazer 10% do peso" (0,1 mL/kg) dá 0,1 mg/kg, abaixo dos 0,2–0,3 mg/kg escritos ao lado. A tabela usa 0,2–0,3 mL/kg.','⚠️ Succinilcolina: a regra (peso × 2) ÷ 2 só dá 2 mg/kg se o frasco de 100 mg for reconstituído em 5 mL (20 mg/mL). Se reconstituir em 10 mL (10 mg/mL), a mesma conta dá 1 mg/kg.','Adrenalina em bolus: a anotação limitava a 5 mL (0,5 mg); a dose máxima na PCR é 1 mg (10 mL da diluição).','Choque/hipotensão: deixe volume (20 mL/kg) e DVA prontos antes da indução.']},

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
fix:['Lógica: a seringa leva a dose de 24 h; completar com SG 5% até 24 mL (ou múltiplo de 24) e correr a 1 mL/h = dose escolhida. 2 mL/h = dobro.','⚠️ Morfina: a anotação dividia por 1.000 (vale para morfina 1 mg/mL). Com a ampola de 10 mg/mL, dividir por 10.000.','Midazolam na crise convulsiva refratária: 0,05–0,4 mg/kg/h, subindo de 0,05–0,1 a cada 15 min.','Propofol em infusão contínua na criança: evitar (síndrome da infusão do propofol); bolus de 1–2 mg/kg na indução é ok.']},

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
fix:['⚠️ Oxacilina: "P/2" só dá 50 mg/kg com o frasco de 500 mg em 5 mL (100 mg/mL). Em 20 mL (25 mg/mL) a dose seria peso × 2 mL.','⚠️ Cefazolina: na planilha de receitas, "5 a 7,5 mL/kg" (e "0,4 a 1,7 mL/kg") de uma solução de 100 mg/mL daria 500–750 mg/kg por dose — erro de digitação. A dose correta é 25–50 mg/kg 8/8h (0,25–0,5 mL/kg).','⚠️ Meropenem 120 mg/kg/dia é dose de meningite; nas demais infecções, 60 mg/kg/dia.','⚠️ Levofloxacino: a anotação "5 mg/kg/dia" está baixa. Criança: 10 mg/kg 12/12h (6 m–5 a) ou 10 mg/kg 1x/dia (≥ 5 a), máx. 750 mg/dia.','Vancomicina: a anotação usa 40 mg/kg/dia (10 mg/kg 6/6h); hoje se usa 60 mg/kg/dia (15 mg/kg 6/6h) e nível sérico.','Ajuste renal na criança: ver Antimicrobianos ▸ ajuste renal e a ficha do serviço.']},

{id:'h-rcp',t:'PCR e glicose: doses em mL',g:'No hospital — criança',p:1,
html:w=>table({h:['Droga (preparo)','Regra','Para '+fmt(w)+' kg','Dose'],r:[
 ['Adrenalina 1 mg/mL: 1 mL + 9 mL SF (0,1 mg/mL)','peso ÷ 10 mL, 3/3–5/5 min',pcm(w/10,10),'0,01 mg/kg (máx. 1 mg)'],
 ['Amiodarona 50 mg/mL (FV/TV sem pulso)','peso × 0,1 mL, bolus (repetir até 2x)',pcm(0.1*w,6),'5 mg/kg (máx. 300 mg)'],
 ['Lidocaína 2% (20 mg/mL)','peso × 0,05 mL',pcm(0.05*w,5,2),'1 mg/kg'],
 ['Gluconato de cálcio 10%','peso × 0,6 mL, lento',pcm(0.6*w,20),'60 mg/kg (máx. 2 g) — hipocalcemia, hipercalemia'],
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
fix:['⚠️ Ferro EV: a anotação dizia "ampola de 5 mL com 200 mg". O sacarato férrico (Noripurum EV) tem 100 mg/5 mL (20 mg/mL); 0,15 mL/kg = 3 mg/kg.','Pulsoterapia: a anotação não trazia o teto — máximo 1 g/dia.','Imunoglobulina: se febre, calafrio ou queda da PA, voltar para a velocidade anterior.']},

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
fix:['⚠️ Cetorolaco: "10% do peso" da diluição 10 mg/mL dá 1 mg/kg; a dose pediátrica é 0,5 mg/kg (5% do peso), máx. 30 mg.','⚠️ Difenidramina: a anotação "P × 0,5 ÷ 50" dá 0,5 mg/kg; a dose usual é 1 mg/kg (peso ÷ 50 mL), máx. 50 mg.','⚠️ Naloxona "0,5 mL para todo mundo": na intoxicação a dose é por peso (0,1 mg/kg); para depressão respiratória por opioide terapêutico, doses menores (0,001–0,005 mg/kg) e repetir.','⚠️ Midazolam na convulsão: "P ÷ 50 mL" da ampola 5 mg/mL dá 0,1 mg/kg; a dose é 0,15–0,3 mg/kg (IM/EV 0,2 mg/kg).','⚠️ Ibuprofeno 100 mg/mL: são 10 mg por gota (não 20). 1 gota/kg = 10 mg/kg.','⚠️ Sódio corrigido na CAD: (glicemia − 100) ÷ 100 × 1,6 → glicemia 400 = 1,6 × 3 = 4,8 (a anotação escreveu 1,6 × 4).','Amoxicilina-clavulanato 400 mg/5 mL: no máximo 10 mL por dose (≈ dose adulta); a partir de 40 kg, comprimido.']}
];

/* ---------- Antibióticos e corticoide VO (planilha de receitas) ---------- */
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
fix:['⚠️ Azitromicina: na planilha está "peso ÷ 4 mL por 5 dias" (10 mg/kg/dia × 5 = dose total dobrada). Use 10 mg/kg/dia por 3 dias, ou 10 mg/kg no 1º dia e 5 mg/kg (peso ÷ 8 mL) do 2º ao 5º.','⚠️ Ondansetrona EV da planilha "0,1 × peso mL" dá 0,2 mg/kg; a dose é 0,15 mg/kg (0,075 × peso mL), máx. 4 mg em < 40 kg.']});

/* ---------- Protocolos que ela mandou: asma PMI, crise convulsiva, CAD ---------- */
(function(){const f=id=>PED.find(t=>t.id==id);
const a=f('asmaped');
a.blocks=[['Mal asmático grave — protocolo PMI (prescrição)',w=>{const v100=w*10<=100;return H(`1) MONITORIZAÇÃO + ACESSO VENOSO + GLICEMIA CAPILAR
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
a.fix=['Protocolo PMI: ataque de hidrocortisona 10 mg/kg (máx. 500 mg), manutenção 5 mg/kg 6/6h nas primeiras 24 h. Frasco de 100 mg em 5 mL = 20 mg/mL (10 × peso ÷ 20); de 500 mg em 5 mL = 100 mg/mL (10 × peso ÷ 100). O site escolhe o frasco de 100 mg até 10 kg.','Acima de ~40 kg, 5 mg/kg 6/6h passa da dose de adulto (100–200 mg 6/6h): use a dose de adulto como teto.','Sem resposta a beta-2 + corticoide + magnésio + VNI: IOT e vaga de UTI. SNG aberta e SVD (diurese 1–2 mL/kg/h) se necessário.'];
a.src='Protocolo de mal asmático grave — Prontomed Infantil (PMI) 2022.';

const cv=f('convped');
cv.fl=w=>[`<b>0–5 min:</b> via aérea, O₂ 100%, oximetria, monitor, acesso, glicemia capilar. Hipoglicemia: SG 10% 2,5 mL/kg = ${c(2.5*w,0,'mL')}; sem acesso: glucagon 0,03 mg/kg = ${cm(0.03*w,1,2,'mg')} IM/SC (1 mg/mL: ${cm(0.03*w,1,2,'mL')}).`,
 `<b>Crise &gt; 5 min — benzodiazepínico:</b> diazepam 0,2–0,3 mg/kg EV em 1 min = ${cm(0.3*w,10,1,'mg')} (10 mg/2 mL: ${cm(0.06*w,2,2,'mL')}, sem diluir) · sem acesso: midazolam 0,2 mg/kg IM/nasal/bucal = ${cm(0.2*w,10,1,'mg')} (5 mg/mL: ${cm(0.04*w,2,2,'mL')}) ou diazepam retal 0,5 mg/kg = ${cm(0.5*w,20,1,'mg')}.`,
 'Persiste após 5 min: repetir o benzodiazepínico 1 vez.',
 `<b>2ª linha (persiste):</b> fenitoína 20 mg/kg = ${cm(20*w,1500,0,'mg')} (50 mg/mL: ${cm(0.4*w,30,1,'mL')}) em SF, ≤ 1 mg/kg/min (máx. 50 mg/min); pode completar +10 mg/kg · em uso crônico de fenitoína: fenobarbital 20 mg/kg = ${c(20*w,0,'mg')} (100 mg/mL: ${c(0.2*w,1,'mL')}) · levetiracetam 40–60 mg/kg = ${cr(40*w,Math.min(60*w,4500),0,'mg')} EV em 10–15 min · ácido valproico 40 mg/kg = ${cm(40*w,3000,0,'mg')} (evitar &lt; 2 anos e hepatopatia).`,
 `<b>Refratário (&gt; 30–60 min) — UTI:</b> midazolam 0,2 mg/kg = ${cm(0.2*w,10,1,'mg')} em bolus, depois 0,1 mg/kg/h = ${c(0.1*w,2,'mg/h')} (titular até 0,4) · ou tiopental 1–3 mg/kg e 3–5 mg/kg/h · ou propofol · IOT e EEG.`];
cv.fix=['Crise febril simples (6 m–5 a, generalizada, &lt; 15 min, única em 24 h): não precisa de exames, EEG nem imagem; procurar e tratar o foco; observar ~2 h e orientar.','Crise febril complexa (&gt; 15 min, focal ou repetida): internar/observar, investigar. Punção lombar obrigatória se sinais meníngeos; considerar se 6–12 meses com vacinação incompleta ou se já em antibiótico.','Letargia, petéquias, rigidez de nuca, fontanela abaulada: tratar como meningite.','Pós-TCE: TC de crânio. Punção só com o paciente estável e sem sinais de hipertensão intracraniana.','O artigo cita fenitoína 25–30 mg/kg; o habitual é 20 mg/kg, com mais 10 mg/kg se necessário (total 30).'];
cv.src='Manejo das crises convulsivas na emergência pediátrica (Acta Médica); suas anotações.';

const cd=f('cadped');
cd.tab={h:['Gravidade','pH','Bicarbonato'],r:[['Leve','&lt; 7,3','&lt; 18'],['Moderada','&lt; 7,2','&lt; 10'],['Grave','&lt; 7,1','&lt; 5']]};
cd.blocks=[['Insulina e potássio (prescrição)',w=>H(`INSULINA REGULAR 100 UI/ML - 0,25 ML (25 UI) + 250 ML SF 0,9% (0,1 UI/ML), EV, EM BIC: §r1§ ML/H (0,1 UI/KG/H) OU §r05§ ML/H (0,05 UI/KG/H)
  — INICIAR APÓS A EXPANSÃO, SEM BOLUS; CORRER 30-50 ML NO EQUIPO ANTES (ADSORÇÃO)
ALTERNATIVA (LEVE): INSULINA ULTRARRÁPIDA §uu§ UI (0,15 UI/KG), SC, 2/2H
POTÁSSIO 40 MEQ/L NO SORO (SE K 3,5-5,5 E DIURESE): KCL 19,1% 8 ML OU KCL 10% 15 ML EM CADA 500 ML
GASOMETRIA VENOSA, NA, K, CL, MG, P, UREIA E CREATININA 2/2-4/4H; GLICEMIA CAPILAR 1/1H; BALANÇO HÍDRICO`,{r1:c(w,1),r05:c(w/2,1),uu:c(0.15*w,1)})]];
cd.fix=['Todos internam; o protocolo indica UTI até resolver a acidose. Quadro leve que aceita VO: dispensa soro EV.','Sódio corrigido = Na + 1,6 × (glicemia − 100) ÷ 100.','K &lt; 3,5: repor antes/junto e segurar a insulina; K &gt; 5,5: só após diurese e queda do K. Fósforo &lt; 1: fosfato de potássio EV.','Edema cerebral: cefaleia, rebaixamento, bradicardia, HAS, queda da saturação → tratar já (manitol ou NaCl 3%) e reduzir a velocidade do soro.'];
cd.src='Guia do episódio de cuidado CAD em crianças (Einstein, 2023) / ISPAD 2022.';
})();
