/* ================= ECG NA PRÁTICA ================= */
const ECG=[
{id:'conferir',t:'Antes de ler: o ECG foi bem feito?',g:'Leitura do ECG',kw:'calibração eletrodos troca de cabos 25 mm/s 10 mm/mv',
rx:w=>['<b>Calibração:</b> 10 mm/mV (o pulso de calibração tem 2 quadrados grandes de altura) e 25 mm/s. Se aparecer N/2 ou 2N, a amplitude está errada.',
'<b>aVR:</b> no ECG normal, P, QRS e T são negativas em aVR. P/QRS positivos em aVR → suspeitar de troca dos cabos dos braços (ou dextrocardia).',
'<b>DI e DII:</b> onda P positiva nas duas. P negativa em DI com aVR positivo = troca de braços.',
'<b>V1:</b> QRS predominantemente negativo (rS). Progressão da onda R de V1 a V6.',
'Linha de base tremida ou com ruído: pedir para repetir antes de interpretar.',
'No monitor só há 3 derivações: fora de PCR, suspeita de arritmia ou isquemia pede ECG de 12 derivações (e registro no prontuário).'],
fix:['Derivações extras: V3R/V4R (VD) em todo IAM inferior; V7–V9 (posterior) se infra de V1–V3 ou dor típica com ECG "normal".']},

{id:'sistematica',t:'Leitura sistemática em 7 passos',g:'Leitura do ECG',kw:'frequência ritmo eixo pr qrs qt',
html:w=>`<div class="flow">${[
'<b>Ritmo:</b> há P antes de todo QRS e QRS após toda P? P positiva em DI, DII e aVF = sinusal. RR regular ou irregular?',
'<b>FC:</b> 300 ÷ nº de quadrados grandes entre dois R (regular) ou 1500 ÷ quadradinhos. Irregular: nº de QRS em 10 s (tira toda) × 6.',
'<b>Eixo:</b> DI e aVF positivos = normal. DI + e aVF − = olhar DII (positivo: normal; negativo: desvio à esquerda). DI − e aVF + = desvio à direita.',
'<b>PR:</b> 120–200 ms (3–5 quadradinhos). Curto: pré-excitação. Longo: BAV 1º grau.',
'<b>QRS:</b> &lt; 120 ms estreito. ≥ 120 ms: bloqueio de ramo, ritmo ventricular, marcapasso, hipercalemia, intoxicação por bloqueador de sódio.',
'<b>ST e T:</b> supra, infra, T invertida, T apiculada. Comparar com ECG anterior.',
'<b>QTc:</b> normal &lt; 450 ms (homem) e &lt; 460–470 ms (mulher); ≥ 500 ms = risco de torsades.'].map((s,i)=>`<div class="fstep"><div class="fnum">${i+1}</div><div class="fbox">${s}</div></div>`).join('')}</div>
<div class="panel" style="margin-top:10px"><b>QT corrigido</b><div class="fields"><div class="fld"><label>QT medido (ms)</label><input id="qtm" type="number" step="any" placeholder="ex.: 400"></div><div class="fld"><label>FC (bpm)</label><input id="qtf" type="number" step="any" placeholder="ex.: 90"></div></div><div id="qtr" class="res" style="margin-top:6px"></div></div>`},

{id:'supra',t:'IAM com supra de ST: critérios e paredes',g:'Isquemia',kw:'iamcsst supra st parede artéria v3r v7',
tab:w=>({h:['Parede','Derivações','Artéria provável'],r:[
['Anterosseptal','V1–V4','DA'],['Anterior extensa','V1–V6, DI, aVL','DA proximal'],['Lateral alta','DI, aVL','Diagonal / circunflexa'],['Lateral','V5–V6','Circunflexa'],
['Inferior','DII, DIII, aVF','CD (~80%) ou circunflexa'],['VD','V3R, V4R (supra ≥ 0,5–1 mm)','CD proximal'],['Posterior (dorsal)','V7–V9 (supra ≥ 0,5 mm); em V1–V3 aparece infra + R alta','Circunflexa / CD']]}),
rx:w=>['<b>Supra de ST</b> no ponto J em ≥ 2 derivações contíguas: ≥ 1 mm em qualquer derivação, exceto V2–V3: ≥ 2 mm (homem ≥ 40 anos), ≥ 2,5 mm (homem &lt; 40) e ≥ 1,5 mm (mulher).',
'Infra de ST "em espelho" na parede oposta reforça IAM (ajuda a separar de pericardite e repolarização precoce).',
'Inferior com supra em DIII &gt; DII: pensar em CD → fazer V3R/V4R. IAM de VD: evitar nitrato e morfina, fazer volume.',
'BRE novo não é mais critério isolado: usar Sgarbossa (próximo tema).'],
al:['Supra em aVR (≥ 1 mm) com infra difuso em ≥ 6 derivações e dor: lesão de tronco ou multiarterial — cateterismo de urgência.','ECG normal não afasta IAM: repetir a cada 15–30 min se a dor continua.'],
fix:['Conduta imediata (sem contraindicação): AAS 300 mg mastigado + clopidogrel 300 mg (600 mg se for para angioplastia; 75 mg se &gt; 75 anos e trombólise). Doses e trombólise completas em PS ▸ SCA.','Porta-balão ≤ 90 min (≤ 120 min se precisa transferir); senão, trombolisar em até 30 min.']},

{id:'equivalentes',t:'Equivalentes de IAM e BRE (Sgarbossa, Wellens, De Winter)',g:'Isquemia',kw:'sgarbossa wellens de winter bre marcapasso oclusão',
rx:w=>['<b>Sgarbossa (BRE ou marcapasso):</b> supra ≥ 1 mm concordante com o QRS (5 pts); infra ≥ 1 mm concordante em V1–V3 (3 pts). ≥ 3 pontos = IAM.',
'<b>Smith-Sgarbossa:</b> supra discordante com ST/S ≥ 25% da profundidade do S também indica oclusão.',
'<b>De Winter:</b> infra ascendente de ST com T alta e simétrica em V1–V6 = oclusão da DA, conduta igual ao supra.',
'<b>Wellens:</b> T bifásica (tipo A) ou profundamente invertida (tipo B) em V2–V3, já sem dor = estenose crítica da DA. Não fazer teste de esforço; cateterismo.',
'<b>IAM posterior:</b> infra horizontal em V1–V3 com R alta e T positiva → fazer V7–V9.'],
fix:['Diagnóstico diferencial de supra: pericardite (supra côncavo difuso + infra de PR; PR supra em aVR), repolarização precoce (entalhe no ponto J, jovem, sem espelho), aneurisma de VE, hipercalemia, Brugada.']},

{id:'bloqueios',t:'Bloqueios de ramo e hemibloqueios',g:'Condução',kw:'bre brd bdas bloqueio de ramo',
tab:w=>({h:['Bloqueio','Critérios'],r:[
['BRE','QRS ≥ 120 ms; V1 com QS ou rS largo; DI, aVL, V5–V6 com R alargada/entalhada sem q; ST-T discordante'],
['BRD','QRS ≥ 120 ms; rSR\' ("orelha de coelho") em V1–V2; S larga em DI e V6'],
['BDAS','Eixo ≤ −45°; qR em DI/aVL e rS em DII, DIII, aVF'],
['BDPI','Eixo ≥ +90° (sem outra causa); rS em DI/aVL e qR em DIII/aVF']]}),
fix:['BRD novo + taquicardia + dispneia: lembrar de TEP (também S1Q3T3 e T invertida de V1–V4).','Bloqueio bifascicular (BRD + BDAS) com síncope: investigar BAV intermitente.']},

{id:'taqui',t:'Taquiarritmias: como pensar e o que fazer',g:'Arritmias',kw:'taquicardia supraventricular adenosina valsalva fa flutter tv cardioversão',
fl:w=>[{q:'Paciente instável? (hipotensão, rebaixamento, dor torácica isquêmica, congestão/choque)',b:[['Sim',`Cardioversão elétrica sincronizada sob sedação`,'QRS estreito regular (TSV, flutter): 50–100 J','QRS estreito irregular (FA): 120–200 J','QRS largo regular (TV monomórfica): 100 J','QRS largo irregular / TV polimórfica: desfibrilar (não sincronizar)'],['Não','Seguir pelo QRS e pela regularidade (abaixo)']]},
{q:'QRS estreito (&lt; 120 ms) e regular',b:[['Taqui supra (TRN/TAV)','Valsalva modificada: soprar uma seringa de 10 mL por 15 s sentado e deitar com as pernas elevadas logo depois',`Adenosina 6 mg EV em bolus rápido + flush 20 mL SF com elevação do braço; se não reverter, 12 mg (pode repetir 12 mg)`,'Falhou: verapamil/diltiazem ou betabloqueador'],['Flutter (FC ~150, serrilhado em DII/DIII/aVF)','Controle de FC como na FA; reversão elétrica com baixa energia']]},
{q:'QRS estreito e irregular',b:[['FA / flutter variável',`Controle de FC: metoprolol 5 mg EV até 3x; ou diltiazem 0,25 mg/kg (${c(w*0.25,0,' mg')}) em 2 min`,'IC/FE reduzida: amiodarona ou digital (deslanosídeo 0,4 mg)','&lt; 48 h e anticoagulação pensada: considerar reversão; ≥ 48 h ou incerto: anticoagular antes (ou ECO transesofágico)'],['Taquicardia atrial multifocal','Tratar a causa (DPOC, hipoxemia, distúrbio eletrolítico)']]},
{q:'QRS largo (≥ 120 ms)',b:[['Regular: tratar como TV até prova em contrário',`Amiodarona 150 mg em 100 mL SG 5% em 10 min (repetir se preciso), depois 1 mg/min por 6 h e 0,5 mg/min por 18 h`,'Se instabilizar: CVE'],['Polimórfica com QT longo (torsades)','Sulfato de magnésio 2 g EV em 5–10 min','Corrigir K e Mg; suspender drogas que alargam QT'],['Irregular e muito rápida (&gt; 250) com pré-excitação','FA no WPW: procainamida/amiodarona ou CVE','Não usar adenosina, verapamil, diltiazem, betabloqueador ou digital']]}],
rx:w=>[`<b>Sedação para cardioversão (${fmt(w)} kg):</b> fentanil 1 mcg/kg (${c(w,0,' mcg')}) + etomidato 0,15–0,2 mg/kg (${cr(w*0.15,w*0.2,0,' mg')}) <i>ou</i> propofol 0,5–1 mg/kg (${cr(w*0.5,w,0,' mg')}) em bolus lentos`,'Pré-oxigenar, monitorizar, deixar o material de via aérea pronto.'],
fix:['Antes de chamar de TSV aberrante, pense em TV: idade &gt; 50, cardiopatia, IAM prévio = TV até prova em contrário.']},

{id:'bradi',t:'Bradiarritmias e bloqueios AV',g:'Arritmias',kw:'bav bavt mobitz atropina marcapasso transcutâneo',
tab:w=>({h:['Ritmo','No ECG','Risco'],r:[['BAV 1º grau','PR &gt; 200 ms, toda P conduz','Benigno'],['BAV 2º Mobitz I (Wenckebach)','PR vai aumentando até uma P não conduzir','Geralmente benigno (nodal)'],['BAV 2º Mobitz II','PR fixo e de repente uma P bloqueada','Alto: evolui para BAVT'],['BAV 2:1','Uma P conduz e outra não','Tratar como alto risco se QRS largo'],['BAVT','P e QRS sem relação, escape lento','Alto: marcapasso']]}),
rx:w=>['<b>Instável</b> (hipotensão, rebaixamento, dor, congestão):',`Atropina 1 mg EV a cada 3–5 min (máx 3 mg) — pouco efeito em Mobitz II/BAVT com QRS largo`,`Se não responder: marcapasso transcutâneo <i>ou</i> dopamina 5–20 mcg/kg/min <i>ou</i> adrenalina 2–10 mcg/min`,'Chamar cardiologia para marcapasso transvenoso.'],
fix:['Bradicardia com hipercalemia, intoxicação por betabloqueador/bloqueador de canal de cálcio/digital: tratar a causa (cálcio, glucagon, insulina em dose alta, antídoto).','Dopamina e adrenalina: veja preparo e mL/h em UTI ▸ Drogas vasoativas.']},

{id:'eletrolitos',t:'ECG em hipercalemia, TEP, pericardite e outras',g:'Situações especiais',kw:'hipercalemia hipocalemia tep pericardite brugada wpw digital hipotermia',
tab:w=>({h:['Situação','No ECG','O que fazer'],r:[
['Hipercalemia','T apiculada → PR longo, P some → QRS largo → onda sinusoidal',`Gluconato de cálcio 10% 30 mL EV em 5–10 min (repetir se ECG não melhorar) + insulina regular 10 UI + G50% 100 mL EV + salbutamol NBZ 10–20 mg; bicarbonato se acidose; furosemida/resina; diálise se refratária`],
['Hipocalemia','Infra de ST, T achatada, onda U, QT(U) longo',`KCl 19,1% 10 mL (25 mEq) em 250–500 mL SF em 2–3 h (periférico ≤ 10 mEq/h); repor magnésio junto`],
['Hipercalcemia','QT curto',`SF 0,9% 200–300 mL/h (diurese 100–150 mL/h) + zoledronato 4 mg EV em 15 min; calcitonina 4 UI/kg se grave`],
['Hipocalcemia','QT longo (pelo segmento ST)',`Gluconato de cálcio 10% 10–20 mL EV em 10 min, depois infusão; corrigir magnésio`],
['TEP','Taquicardia sinusal, BRD novo, S1Q3T3, T invertida V1–V4, desvio à direita',`Wells/PERC → D-dímero ou angio-TC. Anticoagular (enoxaparina ${c(w,0,'mg')} SC 12/12h). Instável: alteplase 100 mg em 2 h`],
['Pericardite','Supra difuso côncavo, infra de PR, supra de PR em aVR, sem espelho',`Ibuprofeno 600 mg 8/8h (ou AAS 750–1.000 mg 8/8h) por 1–2 semanas + colchicina 0,5 mg 12/12h (1x/dia se &lt; 70 kg) por 3 meses; ECO para derrame`],
['Brugada tipo 1','Supra "em barbatana" ≥ 2 mm em V1–V2 + T negativa',`Tratar febre agressivamente; evitar bloqueadores de sódio; síncope/TV → internar e cardiologia (CDI)`],
['WPW','PR curto + onda delta + QRS alargado',`TRAV ortodrômica: adenosina. FA pré-excitada: CVE ou procainamida/amiodarona — nunca adenosina, BCC, betabloqueador ou digital. Encaminhar para ablação`],
['Intoxicação digitálica','Infra "em colher" + arritmias (TA com bloqueio, bidirecional, BAV)',`Suspender digoxina, corrigir K e Mg; arritmia grave/K &gt; 5 → anticorpo antidigoxina; bradicardia: atropina`],
['Hipotermia','Onda J de Osborn, bradicardia, QT longo',`Reaquecer (ativo externo; interno se &lt; 30 °C); manusear com cuidado (FV); na PCR, até 3 choques e adiar drogas até &gt; 30 °C`]]})}
];
V.ecg=()=>`<h2 class="sec">ECG na prática</h2><p class="lead">Conferir o exame, ler em ordem, reconhecer o que muda conduta e saber o que fazer na hora. Doses para <b>${fmt(S.w)} kg</b>.</p>`+groups(ECG,'ecg');
document.addEventListener('input',e=>{if(!['qtm','qtf'].includes(e.target.id))return;const qt=+$('#qtm').value,fc=+$('#qtf').value,r=$('#qtr');if(!(qt>0&&fc>0)){r.innerHTML='';return}
 const rr=60/fc,baz=qt/Math.sqrt(rr),fri=qt/Math.cbrt(rr);
 r.innerHTML=`Bazett <span class="big">${fmt(baz,0)} ms</span> · Fridericia <b>${fmt(fri,0)} ms</b>${baz>=500?' — <b style="color:var(--red,#c0392b)">≥ 500: risco de torsades</b>':''}<br><small>Com FC &gt; 100 o Bazett superestima; prefira Fridericia.</small>`});
