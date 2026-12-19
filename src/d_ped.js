/* ================= PEDIATRIA ================= */
// [droga, mg/kg/dose, máx mg/dose, apresentação, mg/mL, posologia, observação]
const PED_SINT=[
 ['Paracetamol',15,1000,'gotas 200 mg/mL',200,'6/6h (máx. 75 mg/kg/dia)','≈ 1 gota/kg (frasco de 15 gotas/mL); confira o conta-gotas'],
 ['Paracetamol',15,1000,'solução 32 mg/mL',32,'6/6h',''],
 ['Dipirona',20,1000,'gotas 500 mg/mL (20 gotas/mL)',500,'6/6h','> 3 meses ou > 5 kg; 1 gota = 25 mg'],
 ['Dipirona',20,1000,'solução 50 mg/mL',50,'6/6h',''],
 ['Ibuprofeno',10,400,'suspensão 100 mg/5 mL (20 mg/mL)',20,'6/6–8/8h (máx. 40 mg/kg/dia)','> 6 meses; evitar se desidratado, dengue, varicela'],
 ['Ibuprofeno',10,400,'gotas 50 mg/mL',50,'6/6–8/8h','> 6 meses'],
 ['Ondansetrona',0.15,8,'solução 4 mg/5 mL (0,8 mg/mL) ou cp 4 mg ODT',0.8,'dose única/8/8h','> 6 meses; 8–15 kg: 2 mg; 15–30 kg: 4 mg; > 30 kg: 8 mg'],
 ['Prednisolona',1,40,'solução 3 mg/mL',3,'1x/dia por 3–5 dias','asma: 1–2 mg/kg/dia (máx. 40 mg)'],
 ['Dexametasona (crupe)',0.6,16,'injetável 4 mg/mL (pode ser dado VO)',4,'dose única VO/IM','crupe leve: 0,15 mg/kg basta'],
 ['Loratadina',null,null,'xarope 1 mg/mL',1,'1x/dia','> 2 anos: < 30 kg 5 mg; ≥ 30 kg 10 mg'],
 ['Dexclorfeniramina',0.05,2,'solução 2 mg/5 mL (0,4 mg/mL)',0.4,'8/8h','> 2 anos; sedativa'],
 ['Salbutamol spray 100 mcg',null,null,'com espaçador',null,'a cada 20 min na 1ª hora','1 jato/2–3 kg (mín. 2, máx. 10 jatos)']
];
const PED_ATB=[
 ['Amoxicilina (dose padrão)',25,500,'suspensão 250 mg/5 mL (50 mg/mL)',50,'12/12h (50 mg/kg/dia)','faringite: 50 mg/kg/dia 1x ou 12/12h por 10 dias (máx. 1 g/dia)'],
 ['Amoxicilina (dose alta — OMA, PAC)',45,2000,'suspensão 400 mg/5 mL (80 mg/mL)',80,'12/12h (90 mg/kg/dia)','OMA/sinusite: 5–10 dias; PAC: 5 dias'],
 ['Amoxicilina + clavulanato',45,875,'suspensão 400+57 mg/5 mL (80 mg/mL de amoxi)',80,'12/12h (90 mg/kg/dia de amoxi)','falha de amoxicilina, mordedura, sinusite'],
 ['Cefalexina',12.5,1000,'suspensão 250 mg/5 mL (50 mg/mL)',50,'6/6h (50 mg/kg/dia; até 100)','impetigo extenso, celulite, ITU'],
 ['Azitromicina',10,500,'suspensão 200 mg/5 mL (40 mg/mL)',40,'1x/dia por 5 dias (faringite 12 mg/kg)','PAC atípica: 10 mg/kg D1, 5 mg/kg D2–D5'],
 ['Sulfametoxazol-trimetoprima',4,160,'suspensão 200+40 mg/5 mL (8 mg/mL de TMP)',8,'12/12h (dose pela trimetoprima)','ITU; > 2 meses'],
 ['Cefuroxima',15,500,'suspensão 250 mg/5 mL (50 mg/mL)',50,'12/12h','ITU, OMA (alergia não grave)'],
 ['Ceftriaxona EV/IM',50,2000,'frasco 1 g',null,'1x/dia (meningite 100 mg/kg/dia ÷ 12/12h, máx. 4 g)','evitar < 28 dias com cálcio EV/hiperbilirrubinemia'],
 ['Ampicilina EV',50,2000,'frasco 1 g',null,'6/6h (meningite: 300 mg/kg/dia ÷ 6/6h)',''],
 ['Oxacilina EV',50,2000,'frasco 500 mg',null,'6/6h',''],
 ['Penicilina benzatina',null,null,'frasco 1.200.000 UI',null,'dose única IM','< 27 kg: 600.000 UI; ≥ 27 kg: 1.200.000 UI'],
 ['Aciclovir EV',10,null,'frasco 250 mg',null,'8/8h (neonato/encefalite: 20 mg/kg)',''],
 ['Oseltamivir',null,null,'suspensão 6 mg/mL',6,'12/12h por 5 dias','≤ 15 kg 30 mg; 15–23 kg 45 mg; 23–40 kg 60 mg; > 40 kg 75 mg; < 1 ano 3 mg/kg'],
 ['Ivermectina',0.2,12,'cp 6 mg',null,'dose única, repetir em 7–14 dias','> 15 kg'],
 ['Albendazol',null,null,'suspensão 400 mg/10 mL ou cp 400 mg',null,'400 mg dose única (> 2 anos)','1–2 anos: 200 mg'],
 ['Nitazoxanida',7.5,500,'suspensão 20 mg/mL',20,'12/12h por 3 dias','> 1 ano']
];
function pedTable(arr,w){
 return `<div class="tw"><table><tr><th>Droga</th><th>Dose/kg</th><th>Dose para ${fmt(w)} kg</th><th>Volume</th><th>Posologia</th><th>Obs.</th></tr>${arr.map(d=>{
  let dose='—',vol='—';
  if(d[0]=='Oseltamivir'){const mg=w<10?3*w:w<=15?30:w<=23?45:w<=40?60:75;dose=c(mg,0,'mg');vol=c(mg/6,1,'mL')}
  else if(d[0].startsWith('Salbutamol')){dose=c(Math.max(2,Math.min(10,Math.round(w/2.5))),0,'jatos')}
  else if(d[0]=='Penicilina benzatina'){dose=c(w<27?600000:1200000,0,'UI')}
  else if(d[0]=='Ondansetrona'){const mg=w<8?0.15*w:w<15?2:w<=30?4:8;dose=c(mg,1,'mg');vol=c(mg/0.8,1,'mL')}
  else if(d[0]=='Loratadina'){const mg=w<30?5:10;dose=c(mg,0,'mg');vol=c(mg,1,'mL')}
  else if(d[1]){const mx=d[2]||Infinity,mg=d[1]*w;dose=cm(mg,mx,d[1]<1?1:0,'mg');const use=Math.min(mg,mx);if(d[4]){const v=use/d[4];vol=c(v,v<1?2:1,'mL')+(d[0]=='Dipirona'&&d[4]==500?` (${fmt(Math.round(use/25))} gotas)`:'')}}
  return `<tr><td><b>${d[0]}</b><br><small>${d[3]}</small></td><td>${d[1]?fmt(d[1],2)+' mg/kg':'—'}${d[2]?`<br><small>máx. ${fmt(d[2])} mg</small>`:''}</td><td>${dose}</td><td>${vol}</td><td>${d[5]}</td><td><small>${d[6]}</small></td></tr>`}).join('')}</table></div>`;
}
const BROSELOW=[['Cinza','3–5 kg','3,0–3,5 sem cuff','0 reta','1'],['Rosa','6–7 kg','3,5 sem cuff','1 reta','1,5'],['Vermelha','8–9 kg','3,5–4,0','1 reta','1,5'],['Roxa','10–11 kg','4,0','1 reta','2'],['Amarela','12–14 kg','4,5','2','2'],['Branca','15–18 kg','5,0','2','2'],['Azul','19–23 kg','5,5','2','2–2,5'],['Laranja','24–29 kg','6,0 com cuff','2','2,5'],['Verde','30–36 kg','6,5 com cuff','3','3']];

const PED=[
{id:'avalia',t:'Avaliação inicial: triângulo e sinais vitais',g:'Fundamentos',f:['v','l','a','vd','az'],p:1,
html:w=>`<p><b>Triângulo de avaliação pediátrica:</b> aparência (tônus, interação, consolo, olhar, fala/choro), respiração (ruídos, tiragem, posição) e circulação da pele (palidez, moteamento, cianose).</p>`+table({h:['Idade','FC (bpm)','FR (ipm)','PAS mínima'],r:[['RN–3 meses','100–180','30–60','> 60'],['3–12 meses','100–160','30–50','> 70'],['1–3 anos','90–150','24–40','> 70 + 2×idade'],['4–5 anos','80–140','22–34','> 70 + 2×idade'],['6–12 anos','70–120','18–30','> 70 + 2×idade (até 10 a)'],['> 12 anos','60–100','12–20','> 90']]}),
fix:['Peso estimado (APLS): 1–12 meses = 0,5×meses + 4; 1–5 anos = 2×idade + 8; 6–12 anos = 3×idade + 7. Use o campo "Sem balança?" acima.']},
{id:'faixas',t:'Faixas de cor por peso: tubo e emergência',g:'Fundamentos',f:['v','l'],p:1,
html:w=>table({h:['Cor','Peso','Tubo (mm)','Lâmina','Máscara laríngea'],r:BROSELOW.map(b=>{const m=b[1].match(/(\d+)–(\d+)/);return (w>=+m[1]&&w<+m[2]+1)?b.map(x=>'<b>'+x+'</b>'):b})})+`<div class="blk b-rx"><h4>Emergência para ${fmt(w)} kg</h4><ul>
<li>Adrenalina PCR 0,01 mg/kg = ${cm(0.01*w,1,2,'mg')} = ${cm(0.1*w,10,1,'mL')} da solução 0,1 mg/mL (1 amp 1 mg/mL + 9 mL SF)</li>
<li>Adrenalina IM (anafilaxia) 0,01 mg/kg = ${cm(0.01*w,0.5,2,'mg')} = ${cm(0.01*w,0.5,2,'mL')} da ampola 1 mg/mL</li>
<li>Desfibrilação 2 J/kg = ${c(2*w,0,'J')} → 4 J/kg = ${cm(4*w,200,0,'J')} (máx. 10 J/kg ou dose adulta)</li>
<li>Cardioversão sincronizada 0,5–1 J/kg = ${cr(0.5*w,1*w,0,'J')} → 2 J/kg</li>
<li>Amiodarona 5 mg/kg = ${cm(5*w,300,0,'mg')} · Adenosina 0,1 mg/kg = ${cm(0.1*w,6,1,'mg')} → 0,2 mg/kg = ${cm(0.2*w,12,1,'mg')}</li>
<li>Atropina 0,02 mg/kg = ${cm(0.02*w,0.5,2,'mg')}</li>
<li>Glicose 10% 2–5 mL/kg = ${cr(2*w,5*w,0,'mL')}</li>
<li>Bolus cristaloide 10–20 mL/kg = ${cr(10*w,20*w,0,'mL')}</li>
<li>IOT: cetamina 1–2 mg/kg = ${cr(w,2*w,0,'mg')}; rocurônio 1 mg/kg = ${c(w,0,'mg')}; fentanil 1–2 mcg/kg = ${cr(w,2*w,0,'mcg')}</li></ul></div>`,
fix:['Valores de tubo aproximados; confira com fita de Broselow e idade (com cuff: idade/4 + 3,5).']},
{id:'doses',t:'Doses rápidas: febre, dor, náusea, alergia e corticoide',g:'Fundamentos',f:['a','vd','az'],p:1,kw:'paracetamol dipirona ibuprofeno ondansetrona',
html:w=>pedTable(PED_SINT,w),fix:['Febre: tratar desconforto, não o número. Não alternar antitérmicos de rotina.','AAS contraindicado em < 18 anos (Reye).']},
{id:'atbped',t:'Antibióticos e antivirais pelo peso',g:'Fundamentos',f:['vd','a','l'],p:1,kw:'amoxicilina azitromicina cefalexina',
html:w=>pedTable(PED_ATB,w)},
{id:'liq',t:'Líquidos: manutenção, choque e desidratação',g:'Fundamentos',f:['v','l','a','vd'],p:1,kw:'Holliday-Segar soro reidratação plano A B C',
html:w=>{const d=w<=10?100*w:w<=20?1000+50*(w-10):1500+20*(w-20);return `<div class="blk b-rx"><h4>Manutenção (Holliday-Segar) para ${fmt(w)} kg</h4><ul><li>${c(d,0,'mL/dia')} = ${c(d/24,1,'mL/h')} (regra 4-2-1: ${c(w<=10?4*w:w<=20?40+2*(w-10):60+(w-20),1,'mL/h')})</li><li>Preferir solução isotônica (SF 0,9% + SG 5% ou cristaloide balanceado com glicose) — menor risco de hiponatremia</li></ul></div>`},
tab:{h:['Plano','Quando','O que fazer'],r:[['A','Sem desidratação','SRO após cada evacuação: < 1 ano 50–100 mL; 1–10 anos 100–200 mL; > 10 anos à vontade; zinco 10–20 mg/dia 10–14 dias'],['B','Desidratação (2+ sinais: irritado, olhos fundos, sede, prega lenta)','SRO 50–100 mL/kg em 4–6 h na unidade, reavaliar'],['C','Grave (letárgico, não bebe, prega muito lenta, pulso fraco)','EV: SF/RL 20 mL/kg em 15–30 min, repetir até 3x (choque) e depois reposição em 4–6 h']]},
fix:['Choque séptico: bolus de 10–20 mL/kg até 40–60 mL/kg na 1ª hora, parando se sinais de sobrecarga (hepatomegalia, estertores).']},

{id:'pals',t:'PCR pediátrica e bradicardia (PALS)',g:'Emergências',f:['v'],p:1,kw:'parada RCP',
rx:w=>[`RCP 15:2 (2 socorristas) / 30:2 (1 socorrista); com via aérea avançada: compressões contínuas e 1 ventilação a cada 2–3 s (20–30/min).`,`Profundidade ≥ 1/3 do tórax (≈ 4 cm lactente, 5 cm criança); 100–120/min.`,`Chocável: 2 J/kg = ${c(2*w,0,'J')}, depois 4 J/kg = ${cm(4*w,200,0,'J')}.`,`Adrenalina 0,01 mg/kg = ${cm(0.01*w,1,2,'mg')} (${cm(0.1*w,10,1,'mL')} de 0,1 mg/mL) a cada 3–5 min.`,`Amiodarona 5 mg/kg = ${cm(5*w,300,0,'mg')} (até 3 doses) ou lidocaína 1 mg/kg = ${cm(w,100,0,'mg')}.`,`Bradicardia com FC < 60 + má perfusão apesar de ventilação: RCP + adrenalina; atropina 0,02 mg/kg = ${cm(0.02*w,0.5,2,'mg')} se vagal/BAV.`],
fix:['Na criança, bradicardia costuma ser hipóxia: ventilar primeiro.'],src:'AHA PALS 2025.'},
{id:'sepseped',t:'Sepse e choque séptico na criança',g:'Emergências',f:['v','l'],p:1,kw:'Phoenix',
rx:w=>[`Antibiótico em até 1 h no choque (até 3 h se sem choque): ceftriaxona 100 mg/kg = ${cm(100*w,2000,0,'mg')} EV (+ vancomicina 15 mg/kg = ${c(15*w,0,'mg')} se grave).`,`Bolus 10–20 mL/kg = ${cr(10*w,20*w,0,'mL')} cristaloide balanceado; reavaliar após cada um (até 40–60 mL/kg).`,`Vasoativo se choque persiste: adrenalina 0,05–0,3 mcg/kg/min ou noradrenalina 0,05–0,3 mcg/kg/min (pode ser periférico).`,`Hidrocortisona 50 mg/m²/dia ou 2 mg/kg = ${cm(2*w,100,0,'mg')} se refratário a catecolamina.`,`Glicemia, cálcio iônico, lactato.`],src:'Phoenix 2024; SSC Pediatria 2020/2026.'},
{id:'anafped',t:'Anafilaxia na criança',g:'Emergências',f:['v'],p:1,
rx:w=>[`Adrenalina 1 mg/mL IM na coxa: 0,01 mg/kg = ${cm(0.01*w,0.5,2,'mg')} = ${cm(0.01*w,0.5,2,'mL')} (máx. 0,3 mg pré-púbere, 0,5 mg adolescente). Repetir a cada 5–15 min.`,`Autoinjetor: 7,5–25 kg → 0,15 mg; ≥ 25 kg → 0,3 mg.`,`Bolus SF 20 mL/kg = ${c(20*w,0,'mL')} se hipotensão.`,`Salbutamol se broncoespasmo; anti-histamínico e corticoide como adjuvantes.`]},
{id:'convped',t:'Crise convulsiva, estado de mal e crise febril',g:'Emergências',f:['v','l'],p:1,
rx:w=>[`Benzodiazepínico (após 5 min de crise): midazolam IM/intranasal 0,2 mg/kg = ${cm(0.2*w,10,1,'mg')} <b>ou</b> diazepam EV 0,2 mg/kg = ${cm(0.2*w,10,1,'mg')} <b>ou</b> diazepam retal 0,5 mg/kg = ${cm(0.5*w,20,1,'mg')}. Repetir 1x em 5–10 min.`,`2ª linha: levetiracetam 60 mg/kg = ${cm(60*w,4500,0,'mg')} EV em 10 min <b>ou</b> fenitoína 20 mg/kg = ${cm(20*w,1500,0,'mg')} EV em 20 min <b>ou</b> fenobarbital 20 mg/kg = ${c(20*w,0,'mg')} EV.`,`Glicemia capilar; tratar febre.`],
fix:['Crise febril simples (6 meses–5 anos, generalizada, < 15 min, única em 24 h): não precisa de exame de imagem nem EEG; orientar família.']},
{id:'cadped',t:'Cetoacidose diabética na criança',g:'Emergências',f:['v','l'],p:1,
rx:w=>[`Expansão: SF 0,9% 10–20 mL/kg = ${cr(10*w,20*w,0,'mL')} em 30–60 min (só se choque: 20 mL/kg mais rápido).`,`Déficit + manutenção em 24–48 h com SF 0,9% + KCl 40 mEq/L (se K < 5,5 e diurese).`,`Insulina regular EV 0,05–0,1 UI/kg/h = ${cr(0.05*w,0.1*w,2,'UI/h')} iniciada 1 h após começar a hidratação (sem bolus).`,`Glicemia < 250–300: acrescentar glicose (SG 5–10%).`,`Edema cerebral (cefaleia, bradicardia, rebaixamento): manitol 0,5–1 g/kg = ${cr(0.5*w,1*w,1,'g')} ou NaCl 3% 2,5–5 mL/kg = ${cr(2.5*w,5*w,0,'mL')}.`],src:'ISPAD 2022.'},

{id:'sedproc',t:'Sedação e analgesia para procedimentos',g:'Sedação e analgesia',f:['a','vd','l'],p:1,kw:'sedação criança cetamina sutura redução fratura intranasal dexmedetomidina',
rxT:'Escolha conforme o procedimento',
rx:w=>[
 `<b>Antes:</b> monitor (SpO₂ ± capnografia), O₂, aspirador, bolsa-máscara e material de via aérea do tamanho da criança, acesso venoso se EV, 2 profissionais. Jejum não atrasa procedimento de urgência.`,
 `<b>Analgesia sem acesso (fratura, queimadura):</b> fentanil intranasal 1,5 mcg/kg = ${cm(1.5*w,100,0,'mcg')}, metade em cada narina; repetir 0,5 mcg/kg em 10 min se necessário.${pp('fentanil',Math.min(1.5*w,100),'im')}`,
 `<b>Ansiólise (criança agitada, procedimento rápido):</b> midazolam intranasal 0,3 mg/kg = ${cm(0.3*w,10,1,'mg')}${pp('midazolam',Math.min(0.3*w,10),'im')} ou VO 0,5 mg/kg = ${cm(0.5*w,15,1,'mg')} (xarope 2 mg/mL: ${c(Math.min(0.5*w,15)/2,1,'mL')}) 20–30 min antes.`,
 `<b>Exame de imagem / não doloroso:</b> dexmedetomidina intranasal 2–3 mcg/kg = ${cr(2*w,Math.min(3*w,200),0,'mcg')} 30–45 min antes.${pp('dexmed',[2*w,Math.min(3*w,200)],'p')}`,
 `<b>Procedimento doloroso (sutura, redução de fratura, drenagem) — 1ª escolha:</b> cetamina EV 1–1,5 mg/kg = ${cr(w,1.5*w,0,'mg')} em 1 min; repetir 0,5 mg/kg = ${c(0.5*w,1,'mg')} a cada 5–10 min se necessário.${pp('cetamina',[w,1.5*w],'p')}`,
 `Sem acesso: cetamina IM 4–5 mg/kg = ${cr(4*w,5*w,0,'mg')}.${pp('cetamina',[4*w,5*w],'im')}`,
 `Associar ondansetrona 0,15 mg/kg = ${cm(0.15*w,4,1,'mg')} EV (reduz vômito da cetamina).${pp('ondansetrona',Math.min(0.15*w,4),'p')}`,
 `<b>Alternativa:</b> fentanil EV 1 mcg/kg = ${cm(w,50,0,'mcg')}${pp('fentanil',Math.min(w,50),'p')} + midazolam EV 0,05–0,1 mg/kg = ${cr(0.05*w,Math.min(0.1*w,2),2,'mg')} (máx. 2 mg/dose), titulando.${pp('midazolam',[0.05*w,Math.min(0.1*w,2)],'p')}`,
 `<b>Sedação profunda (só com experiência em via aérea):</b> propofol 1 mg/kg = ${c(w,0,'mg')} EV, bolus adicionais de 0,5 mg/kg = ${c(0.5*w,1,'mg')}.${pp('propofol',w,'p')}`,
 `<b>Anestesia local:</b> lidocaína 1% máx. 4,5 mg/kg = ${c(4.5*w,0,'mg')} = ${c(0.45*w,1,'mL')} (com vasoconstritor máx. 7 mg/kg = ${c(0.7*w,1,'mL')} a 1%).`,
 `<b>Reversores:</b> naloxona 0,1 mg/kg = ${cm(0.1*w,2,2,'mg')}${pp('naloxona',Math.min(0.1*w,2),'p')} · flumazenil 0,01 mg/kg = ${cm(0.01*w,0.2,2,'mg')}${pp('flumazenil',Math.min(0.01*w,0.2),'p')}`],
fix:['Cetamina: evitar em < 3 meses; mantém reflexos e respiração. Laringoespasmo é raro: ventilar com pressão positiva; se persistir, succinilcolina e IOT. Atropina não é rotina.','Agitação na recuperação da cetamina (mais em > 10 anos): ambiente calmo; midazolam 0,05 mg/kg se necessário.','Alta: de volta ao nível de consciência basal, sinais vitais normais, tolerando líquido, responsável orientado.'],
al:['Opioide + benzodiazepínico somam depressão respiratória: titule e monitore.']},
{id:'sedcont',t:'Sedação contínua na criança intubada',g:'Sedação e analgesia',f:['v','l'],p:1,kw:'bomba infusão sedação UTI pediátrica',
html:w=>table({h:['Droga','Preparo (seringa 50 mL)','Concentração','Dose','mL/h para '+fmt(w)+' kg'],r:[
 ['Fentanil','10 mL (500 mcg) + 40 mL de SF','10 mcg/mL','1–4 mcg/kg/h',cr(w/10,4*w/10,1,'mL/h')],
 ['Midazolam','10 mL (50 mg) + 40 mL de SF','1 mg/mL','0,05–0,2 mg/kg/h',cr(0.05*w,0.2*w,2,'mL/h')],
 ['Cetamina','2 mL (100 mg) + 48 mL de SF','2 mg/mL','0,5–2 mg/kg/h',cr(0.5*w/2,w,1,'mL/h')],
 ['Dexmedetomidina','2 mL (200 mcg) + 48 mL de SF','4 mcg/mL','0,2–1 mcg/kg/h',cr(0.2*w/4,w/4,2,'mL/h')],
 ['Morfina','1 mL (10 mg) + 49 mL de SF','0,2 mg/mL','10–40 mcg/kg/h',cr(0.01*w/0.2,0.04*w/0.2,1,'mL/h')]]}),
fix:['Analgesia primeiro, sedação leve depois; escala COMFORT-B ou RASS.','Uso > 5–7 dias: desmame gradual (risco de abstinência).']},
{id:'dilped',t:'Diluições de urgência: como preparar',g:'Sedação e analgesia',f:['v','l','a'],p:1,kw:'diluição diluir preparar ampola',
html:w=>dilTable('p'),fix:['Nas doses da Sala vermelha e dos temas, o 💉 mostra o preparo e quantos mL aspirar para o peso.']},

{id:'bronq',t:'Bronquiolite viral aguda',g:'Respiratório',f:['l','a','vd'],p:1,kw:'VSR sibilância lactente',
rx:w=>['Suporte: aspiração nasal, lavagem com SF, fracionar dieta','O₂ se SpO₂ < 90–92%; CNAF se desconforto (2 L/kg/min)','Hidratação (SNG ou EV isotônico) se não mama','NÃO usar de rotina: broncodilatador, corticoide, antibiótico, fisioterapia respiratória'],
al:['Internar: < 3 meses com desconforto, prematuro, apneia, SpO₂ < 90%, não aceita dieta, cardiopatia.']},
{id:'crupe',t:'Crupe (laringotraqueobronquite)',g:'Respiratório',f:['l','a','vd'],p:1,kw:'estridor Westley',
rx:w=>[`Dexametasona 0,15–0,6 mg/kg = ${cr(0.15*w,Math.min(0.6*w,16),1,'mg')} VO/IM dose única (máx. 16 mg).`,`Moderado/grave (estridor em repouso): adrenalina nebulizada 0,5 mL/kg da 1 mg/mL = ${cm(0.5*w,5,1,'mL')} (máx. 5 mL) puro; observar 2–4 h.`,`Manter a criança calma no colo.`]},
{id:'asmaped',t:'Crise de asma e sibilância na criança',g:'Respiratório',f:['v','l','a','vd'],p:1,
rx:w=>[`Salbutamol spray com espaçador: ${c(Math.max(2,Math.min(10,Math.round(w/2.5))),0,'jatos')} a cada 20 min na 1ª hora.`,`Ipratrópio (moderada/grave): 2–4 jatos ou 250 mcg (< 20 kg) / 500 mcg nebulizado, 3 doses.`,`Prednisolona 1–2 mg/kg = ${cm(1.5*w,40,0,'mg')} VO = ${c(Math.min(1.5*w,40)/3,1,'mL')} da solução 3 mg/mL, por 3–5 dias.`,`Grave: sulfato de magnésio 40–50 mg/kg = ${cm(50*w,2000,0,'mg')} EV em 20 min.`],
alta:w=>[`Salbutamol 100 mcg spray com espaçador: ${Math.max(2,Math.min(10,Math.round(w/2.5)))} jatos 4/4h por 48 h, depois se necessário`,`Prednisolona 3 mg/mL: ${fmt(Math.min(1.5*w,40)/3,1)} mL VO 1x/dia pela manhã por mais ${'3–5'} dias`,'Plano de ação escrito; retorno em 48–72 h']},
{id:'pacped',t:'Pneumonia adquirida na comunidade na criança',g:'Respiratório',f:['l','a','vd'],p:1,
rx:w=>[`Ambulatorial: amoxicilina 90 mg/kg/dia = ${cm(45*w,2000,0,'mg')} 12/12h (= ${c(Math.min(45*w,2000)/80,1,'mL')} da 400 mg/5 mL) por 5 dias.`,`Atípica (> 5 anos): azitromicina 10 mg/kg = ${cm(10*w,500,0,'mg')} D1, depois 5 mg/kg/dia 4 dias.`,`Internada: ampicilina 50 mg/kg = ${cm(50*w,2000,0,'mg')} EV 6/6h (ou penicilina cristalina); grave/complicada: ceftriaxona 50–100 mg/kg/dia.`]},
{id:'oma',t:'Otite média, faringite e sinusite na criança',g:'Respiratório',f:['vd','az'],p:1,
rx:w=>[`OMA: < 6 meses, bilateral < 2 anos, otorreia ou grave → amoxicilina 90 mg/kg/dia = ${cm(45*w,2000,0,'mg')} 12/12h (${c(Math.min(45*w,2000)/80,1,'mL')} da 400 mg/5 mL) por 10 dias (< 2 anos) ou 5–7 dias (≥ 2 anos). Leve > 2 anos: observar 48–72 h.`,`Faringite estreptocócica: amoxicilina 50 mg/kg/dia = ${cm(50*w,1000,0,'mg')} 1x/dia por 10 dias ou penicilina benzatina ${w<27?'600.000':'1.200.000'} UI IM.`,`Sinusite bacteriana: amoxicilina dose alta 10 dias (amoxicilina-clavulanato se < 2 anos, creche ou ATB recente).`]},

{id:'fsl',t:'Febre sem sinais localizatórios por idade',g:'Febre e infecções',f:['l','a','vd'],p:1,
tab:{h:['Idade','Conduta'],r:[['< 28 dias','Internar; hemograma, hemocultura, urina, LCR; ampicilina + cefotaxima/gentamicina ± aciclovir'],['29–60 dias','Critérios de baixo risco (procalcitonina, PCR, urina); se não baixo risco: LCR e ceftriaxona'],['61–90 dias','Urina tipo 1 e urocultura; marcadores; ATB conforme risco'],['3–36 meses','Vacinação completa: urina se T ≥ 39 °C ou risco; observar; retorno em 24–48 h']]},
al:['Toxemia em qualquer idade = sepse até prova em contrário.']},
{id:'itu',t:'Infecção urinária na criança',g:'Febre e infecções',f:['a','vd'],p:1,
rx:w=>[`Coleta por sondagem ou punção suprapúbica (< 2 anos sem controle); jato médio nos maiores.`,`VO: cefuroxima 15 mg/kg = ${cm(15*w,500,0,'mg')} 12/12h <b>ou</b> amoxicilina-clavulanato ${cm(25*w,875,0,'mg')} 12/12h <b>ou</b> cefalexina 25 mg/kg 6/6h; 7–10 dias.`,`EV (< 2 meses, toxemia, vômitos): ceftriaxona 50–75 mg/kg/dia = ${cm(75*w,2000,0,'mg')}.`,`USG de rins e vias urinárias após 1º episódio febril em < 2 anos.`]},
{id:'menped',t:'Meningite bacteriana na criança',g:'Febre e infecções',f:['v','l'],p:1,
rx:w=>[`Ceftriaxona 100 mg/kg/dia = ${cm(50*w,2000,0,'mg')} 12/12h EV (máx. 4 g/dia).`,`< 1 mês: ampicilina + cefotaxima (ou gentamicina).`,`Dexametasona 0,15 mg/kg = ${cm(0.15*w,10,1,'mg')} 6/6h por 2–4 dias (antes ou junto do ATB; > 6 semanas).`]},
{id:'dengueped',t:'Exantemas, dengue e Kawasaki',g:'Febre e infecções',f:['v','a','vd'],p:1,
rx:w=>[`Dengue grupo A: hidratação oral — até 10 kg 130 mL/kg/dia; 10–20 kg 100 mL/kg/dia; > 20 kg 80 mL/kg/dia → ${c(w<=10?130*w:w<=20?100*w:80*w,0,'mL/dia')} (1/3 SRO).`,`Grupo C: SF 10 mL/kg = ${c(10*w,0,'mL')} na 1ª hora; Grupo D: 20 mL/kg = ${c(20*w,0,'mL')} em 20 min, até 3x.`,`Kawasaki (febre ≥ 5 dias + 4 de 5: conjuntivite, boca, mãos/pés, exantema, linfonodo): imunoglobulina 2 g/kg = ${c(2*w,1,'g')} EV em 10–12 h + AAS.`]},
{id:'pele',t:'Pele: impetigo, escabiose, micoses e assaduras',g:'Febre e infecções',f:['vd','az'],p:1,
rx:w=>['Impetigo localizado: mupirocina 2% 8/8h por 5 dias','Impetigo extenso: cefalexina 50 mg/kg/dia 6/6h por 7 dias = '+cm(12.5*w,500,0,'mg')+' por dose',`Escabiose: permetrina 5% loção (> 2 meses) — do pescoço para baixo (e couro cabeludo no lactente), repetir em 7 dias; > 15 kg: ivermectina ${c(0.2*w,1,'mg')}`,'Dermatite de fraldas: óxido de zinco a cada troca; candidíase (lesões satélites): nistatina creme']},
{id:'ganem',t:'Anemia ferropriva e suplementação',g:'Rotina',f:['az','vd'],p:1,
rx:w=>[`Profilaxia (6–24 meses, ou desde 3 meses em prematuros/baixo peso): ferro elementar 1 mg/kg/dia = ${c(w,1,'mg')}.`,`Tratamento: 3–5 mg/kg/dia de ferro elementar = ${cr(3*w,5*w,0,'mg')} em 1–2 tomadas, longe do leite, por 3–6 meses após normalizar Hb.`,`Vitamina D 400 UI/dia no 1º ano.`]},
{id:'parasit',t:'Parasitoses intestinais e pediculose',g:'Rotina',f:['vd','az'],p:1,
rx:w=>['Albendazol 400 mg VO dose única (> 2 anos; 200 mg entre 1–2 anos); estrongiloidíase: 400 mg/dia 3 dias',`Giardíase: metronidazol 15 mg/kg/dia ÷ 8/8h = ${cm(5*w,250,0,'mg')} por dose, 5–7 dias (ou secnidazol 30 mg/kg dose única)`,`Nitazoxanida 7,5 mg/kg 12/12h por 3 dias = ${cm(7.5*w,500,0,'mg')}`,'Pediculose: permetrina 1% por 10 min, repetir em 7–10 dias, pente fino']},
{id:'rn',t:'Recém-nascido no pronto atendimento',g:'Recém-nascido e lactente',f:['vd','a','l','v'],p:1,
rx:w=>['Normal: perda de até 10% do peso nos primeiros dias, recupera em 10–14 dias; icterícia após 24 h; regurgitação; acne neonatal; soluço','Sinais de alarme: febre ≥ 37,8 °C ou hipotermia, icterícia nas primeiras 24 h ou abaixo do umbigo, vômito bilioso, gemência, apneia, recusa alimentar, letargia, cianose','Febre em < 28 dias: internar e investigar sepse completa']},
{id:'lact',t:'Lactente: cólica, refluxo e APLV',g:'Recém-nascido e lactente',f:['az','vd'],p:1,
rx:w=>['Cólica: tranquilizar; contato, ritmo; sem medicação (simeticona sem benefício comprovado)','Refluxo fisiológico (regurgitador feliz): posição, não superalimentar; IBP só se DRGE com complicação','APLV: excluir leite de vaca da dieta da mãe (amamentando) ou fórmula extensamente hidrolisada']},
{id:'flash',t:'Flashcards: pediatria',g:'Teste-se',f:[],p:1,
html:w=>`<div class="flash" id="flashBox" data-i="0">Toque para começar</div><p style="font-size:.82rem;color:var(--mut)">Toque para virar; toque de novo para a próxima.</p>`}
];
const FLASH=[['Dose de adrenalina IM na anafilaxia pediátrica?','0,01 mg/kg da 1 mg/mL (máx. 0,3 mg pré-púbere / 0,5 mg)'],['Bolus de volume na criança em choque?','10–20 mL/kg, reavaliando após cada um'],['Peso estimado de 1–5 anos (APLS)?','2 × idade + 8'],['Dose alta de amoxicilina na OMA?','80–90 mg/kg/dia ÷ 12/12h'],['Dexametasona no crupe?','0,15–0,6 mg/kg dose única (máx. 16 mg)'],['Manutenção Holliday-Segar de 25 kg?','1.500 + 20×5 = 1.600 mL/dia (≈ 65 mL/h)'],['Primeira carga de desfibrilação na criança?','2 J/kg, depois 4 J/kg'],['Tratamento da bronquiolite?','Suporte (O₂, hidratação, aspiração); sem broncodilatador/corticoide de rotina'],['Benzodiazepínico IM/IN na crise?','Midazolam 0,2 mg/kg (máx. 10 mg)'],['Ferro profilático no lactente?','1 mg/kg/dia de ferro elementar dos 6 aos 24 meses (antes se prematuro)']];
document.addEventListener('click',e=>{const b=e.target.closest('#flashBox');if(!b)return;let st=b.dataset.s||'q';let i=+b.dataset.i;if(st=='q'){b.innerHTML=`<div><small>${i+1}/${FLASH.length}</small><br><b>${FLASH[i][0]}</b></div>`;b.dataset.s='a'}else if(st=='a'){b.innerHTML=`<div><small>${i+1}/${FLASH.length}</small><br>${FLASH[i][0]}<hr style="border:0;border-top:1px solid var(--line)"><b style="color:var(--ok)">${FLASH[i][1]}</b></div>`;b.dataset.s='n'}else{i=(i+1)%FLASH.length;b.dataset.i=i;b.dataset.s='q';b.click()}});
