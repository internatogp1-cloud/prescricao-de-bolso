/* ================= ANTIMICROBIANOS ================= */
const SPEC={h:['Antimicrobiano','Strepto','MSSA','MRSA','Enterococo','Enterobact.','ESBL','Pseudomonas','Anaeróbio','Atípico'],
r:[
['Penicilina / amoxicilina','y','n','n','y','p','n','n','p','n'],
['Amoxicilina-clavulanato / ampi-sulbactam','y','y','n','y','y','n','n','y','n'],
['Oxacilina / cefalexina / cefazolina','y','y','n','n','p','n','n','n','n'],
['Ceftriaxona','y','y','n','n','y','n','n','n','n'],
['Cefepima','y','y','n','n','y','n','y','n','n'],
['Ceftazidima','p','n','n','n','y','n','y','n','n'],
['Piperacilina-tazobactam','y','y','n','y','y','p','y','y','n'],
['Ertapenem','y','y','n','n','y','y','n','y','n'],
['Meropenem / imipenem','y','y','n','p','y','y','y','y','n'],
['Ciprofloxacino','n','p','n','n','y','p','y','n','y'],
['Levofloxacino / moxifloxacino','y','y','n','p','y','p','p','n','y'],
['Azitromicina','p','n','n','n','n','n','n','n','y'],
['Doxiciclina','p','y','p','n','p','n','n','n','y'],
['SMX-TMP','p','y','y','n','y','p','n','n','n'],
['Clindamicina','y','y','p','n','n','n','n','y','n'],
['Metronidazol','n','n','n','n','n','n','n','y','n'],
['Vancomicina','y','y','y','y','n','n','n','n','n'],
['Linezolida','y','y','y','y','n','n','n','n','n'],
['Gentamicina / amicacina','n','p','n','p','y','p','y','n','n'],
['Polimixina B','n','n','n','n','y','y','y','n','n'],
['Ceftazidima-avibactam','p','n','n','n','y','y','y','n','n']]};
const ATBREN=[
 ['Amoxicilina 500 mg VO 8/8h',[[30,999,'500 mg 8/8h'],[10,30,'500 mg 12/12h'],[0,10,'500 mg 24/24h']]],
 ['Amoxicilina-clavulanato 875/125 VO 12/12h',[[30,999,'875/125 12/12h'],[10,30,'500/125 12/12h (não usar 875)'],[0,10,'500/125 24/24h']]],
 ['Cefalexina 500 mg VO 6/6h',[[50,999,'500 mg 6/6h'],[10,50,'500 mg 8/8–12/12h'],[0,10,'500 mg 12/12–24/24h']]],
 ['Cefazolina 2 g EV 8/8h',[[35,999,'2 g 8/8h'],[11,35,'1 g 12/12h'],[0,11,'1 g 24/24h']]],
 ['Ceftriaxona 1–2 g EV/dia',[[0,999,'sem ajuste']]],
 ['Cefepima 2 g EV 8/8h',[[60,999,'2 g 8/8h'],[30,60,'2 g 12/12h'],[11,30,'2 g 24/24h'],[0,11,'1 g 24/24h']]],
 ['Piperacilina-tazobactam 4,5 g EV 6/6h',[[40,999,'4,5 g 6/6h (infusão estendida 4 h preferível)'],[20,40,'3,375 g 6/6h'],[0,20,'2,25 g 6/6h']]],
 ['Meropenem 1 g EV 8/8h',[[50,999,'1 g 8/8h (2 g se SNC/Pseudomonas)'],[26,50,'1 g 12/12h'],[10,26,'500 mg 12/12h'],[0,10,'500 mg 24/24h']]],
 ['Ertapenem 1 g EV/dia',[[30,999,'1 g/dia'],[0,30,'500 mg/dia']]],
 ['Ciprofloxacino 500 mg VO 12/12h (400 EV)',[[30,999,'500 mg 12/12h'],[0,30,'500 mg 24/24h']]],
 ['Levofloxacino 750 mg/dia',[[50,999,'750 mg 24/24h'],[20,50,'750 mg 48/48h'],[0,20,'750 mg, depois 500 mg 48/48h']]],
 ['SMX-TMP 800/160 12/12h',[[30,999,'dose plena'],[15,30,'50% da dose'],[0,15,'evitar']]],
 ['Nitrofurantoína 100 mg 6/6h',[[30,999,'dose plena'],[0,30,'evitar (ineficaz e tóxica)']]],
 ['Aciclovir EV 10 mg/kg 8/8h',[[50,999,'8/8h'],[25,50,'12/12h'],[10,25,'24/24h'],[0,10,'50% da dose 24/24h']]],
 ['Valaciclovir 1 g 8/8h (zóster)',[[50,999,'1 g 8/8h'],[30,50,'1 g 12/12h'],[10,30,'1 g 24/24h'],[0,10,'500 mg 24/24h']]],
 ['Fluconazol',[[50,999,'dose plena'],[0,50,'ataque pleno; manutenção 50%']]],
 ['Oseltamivir 75 mg 12/12h',[[60,999,'75 mg 12/12h'],[30,60,'30 mg 12/12h'],[10,30,'30 mg 24/24h'],[0,10,'30 mg dose única (diálise: após sessão)']]],
 ['Vancomicina',[[0,999,'ataque 25–30 mg/kg; manutenção por nível/AUC (400–600)']]],
 ['Gentamicina / amicacina',[[0,999,'dose por peso 1x/dia; intervalo pelo ClCr e nível']]],
 ['Oxacilina, clindamicina, metronidazol, azitromicina, doxiciclina, linezolida, polimixina B',[[0,999,'sem ajuste']]]
];
function atbRenTable(){const cl=S.cl===''?null:+S.cl;
 return `<div class="tw"><table><tr><th>Antimicrobiano (dose usual)</th><th>Ajuste</th></tr>${ATBREN.map(a=>`<tr><td><b>${a[0]}</b></td><td><ul class="ren">${a[1].map(b=>`<li class="${cl!==null&&cl>=b[0]&&cl<b[1]?'hit':''}">${b[1]>=999&&b[0]==0?'':b[1]>=999?'≥ '+b[0]+': ':b[0]==0?'< '+b[1]+': ':b[0]+'–'+(b[1]-1)+': '}${b[2]}</li>`).join('')}</ul></td></tr>`).join('')}</table></div>`}

const ATB=[
{id:'seis',t:'Como escolher o antibiótico em 6 perguntas',g:'Fundamentos',
rx:w=>['<b>É infecção bacteriana?</b> (febre e PCR não bastam)','<b>Onde está?</b> (o foco define os germes prováveis e a penetração)','<b>Comunitária ou hospitalar/MR?</b> (internação ou ATB EV nos últimos 90 dias, colonização, diálise, institucionalizado)','<b>Qual a gravidade?</b> (choque → amplo já; estável → pode esperar cultura)','<b>Particularidades do paciente:</b> alergia, ClCr, gestação, interações, QT','<b>Colhi culturas?</b> Revisar em 48–72 h: descalonar, trocar para VO, definir duração'],rxT:'Checklist'},
{id:'mapa',t:'Mapa do espectro: quem cobre quem',g:'Fundamentos',kw:'espectro cobertura',
html:w=>`<div class="tw"><table><tr>${SPEC.h.map(x=>`<th>${x}</th>`).join('')}</tr>${SPEC.r.map(r=>`<tr><td><b>${r[0]}</b></td>${r.slice(1).map(x=>`<td class="${x}">${x=='y'?'✓':x=='p'?'±':'—'}</td>`).join('')}</tr>`).join('')}</table></div><p style="font-size:.82rem;color:var(--mut)">✓ cobertura confiável · ± variável/parcial · — não cobre. Sempre conferir antibiograma local.</p>`,
fix:['Cefalosporina NUNCA cobre enterococo.','Anaeróbio acima do diafragma: clinda/amoxi-clav; abaixo: metronidazol, pip-tazo, carbapenêmico, amoxi-clav.','Atípicos (Legionella, Mycoplasma, Chlamydophila): macrolídeo, quinolona respiratória, doxiciclina.']},
{id:'empir',t:'Empírico por síndrome',g:'Empírico por síndrome',kw:'pneumonia ITU abdome pele meningite',
html:w=>table({h:['Síndrome','1ª escolha','Alternativa / risco de MR','Duração'],r:[
['PAC ambulatorial','Amoxicilina 1 g 8/8h','Comorbidade: amoxi-clav + azitro; levofloxacino','5 dias'],
['PAC internada','Ceftriaxona 1–2 g/dia + azitromicina','Levofloxacino 750 mg/dia','5–7 dias'],
['PAV/PAH','Cefepima 2 g 8/8h ou pip-tazo 4,5 g 6/6h','+ vancomicina se MRSA; + amicacina se choque e MR','7 dias'],
['Cistite','Nitrofurantoína 5 d / fosfomicina 3 g','SMX-TMP 3 d','—'],
['Pielonefrite','Ceftriaxona 1 g/dia → cipro VO','ESBL: ertapenem','7 dias (quinolona/β-lact.)'],
['Intra-abdominal comunitária','Ceftriaxona + metronidazol','Amoxi-clav; ertapenem','4 dias após controle do foco'],
['Intra-abdominal hospitalar','Pip-tazo','Meropenem','4–7 dias'],
['Celulite','Cefalexina 500 mg 6/6h','Clindamicina; MRSA: SMX-TMP/doxi','5–7 dias'],
['Fasceíte necrosante','Vanco + pip-tazo + clinda','+ cirurgia de urgência','—'],
['Meningite comunitária','Ceftriaxona 2 g 12/12h + dexametasona','+ ampicilina se > 50 a/imunossuprimido','7–14 dias (germe)'],
['Neutropenia febril','Cefepima ou pip-tazo','Meropenem; + vanco se indicado','até neutrófilos > 500'],
['Sepse sem foco','Pip-tazo ou meropenem ± vanco','Conforme epidemiologia local','—'],
['Infecção de cateter','Vancomicina + (cefepima se grave)','Retirar o cateter','7–14 dias (S. aureus ≥ 14)']]}),
fix:['Menos é mais: PAC 5 d, pielonefrite 7 d, intra-abdominal com foco controlado 4 d, celulite 5–6 d, bacteremia Gram-negativo não complicada 7 d.']},
{id:'mr',t:'Multirresistentes: ESBL, AmpC, carbapenemases, MRSA, VRE',g:'Multirresistentes',kw:'KPC NDM CRE CRAB DTR Pseudomonas Stenotrophomonas',
html:w=>table({h:['Germe / mecanismo','Tratamento preferido','Observação'],r:[
['Enterobacterales ESBL','Meropenem/ertapenem (grave); cistite: nitrofurantoína, fosfomicina, SMX-TMP','Pip-tazo não recomendada na bacteremia'],
['AmpC induzível (Enterobacter, K. aerogenes, C. freundii)','Cefepima (se CIM ≤ 2)','Evitar ceftriaxona mesmo se "sensível"'],
['CRE — KPC','Ceftazidima-avibactam, meropenem-vaborbactam','Polimixina como alternativa (mais tóxica)'],
['CRE — metalo (NDM, VIM)','Ceftazidima-avibactam + aztreonam (ou cefiderocol)','Identificar mecanismo (teste fenotípico/molecular)'],
['Pseudomonas DTR','Ceftolozano-tazobactam, ceftazidima-avibactam','Infusão estendida'],
['Acinetobacter resistente a carbapenêmico','Ampicilina-sulbactam em dose alta + 2º agente','Polimixina/tigeciclina como parceiros'],
['Stenotrophomonas','SMX-TMP + minociclina/levofloxacino','Cefiderocol, ceftaz-avi + aztreonam em grave'],
['MRSA','Vancomicina (AUC), linezolida (pulmão), daptomicina (sangue; não pulmão)','Bacteremia: eco; ≥ 14 dias'],
['VRE','Linezolida ou daptomicina em dose alta','']]}),src:'IDSA AMR Guidance 2024/2026.'},
{id:'fungos',t:'Fungos e antivirais do dia a dia',g:'Multirresistentes',
rx:w=>['Candidemia: equinocandina (anidulafungina 200 mg D1 → 100 mg/dia; micafungina 100 mg/dia); retirar cateter; fundo de olho; 14 dias após hemocultura negativa','Candidíase oral: nistatina; esofágica: fluconazol 200–400 mg/dia 14–21 dias','Criptococose meníngea: anfotericina B lipossomal 3–4 mg/kg + flucitosina, depois fluconazol','Pneumocistose: SMX-TMP 15–20 mg/kg/dia de TMP ÷ 6/6–8/8h por 21 dias + prednisona se PaO₂ < 70','Influenza: oseltamivir 75 mg 12/12h 5 dias','Herpes/zóster: valaciclovir 1 g 8/8h 7 dias']},
{id:'alergia',t:'Alergia a betalactâmico: quem pode receber',g:'Uso racional e situações especiais',kw:'PEN-FAST penicilina',
rx:w=>['PEN-FAST < 3: baixo risco — teste de provocação oral direto com amoxicilina é seguro','Reação leve/remota (exantema há > 5 anos): cefalosporina de cadeia lateral diferente pode ser usada (ceftriaxona, cefepima, cefazolina)','Anafilaxia a penicilina: evitar penicilinas; cefalosporina de cadeia lateral diferente com cautela; carbapenêmico geralmente seguro; aztreonam sem reação cruzada (exceto ceftazidima)','SSJ/NET/DRESS: evitar toda a classe']},
{id:'gest',t:'Gestação, amamentação e crianças',g:'Uso racional e situações especiais',
rx:w=>['Seguros na gestação: penicilinas, cefalosporinas, azitromicina, nitrofurantoína (evitar a termo), fosfomicina, clindamicina, metronidazol (após 1º tri preferível)','Evitar: quinolonas, tetraciclinas (após 15 semanas), aminoglicosídeos, SMX-TMP (1º tri e termo)','Tetraciclina: evitar < 8 anos (doxiciclina por curto período é aceitável)']},
{id:'profil',t:'Profilaxias: cirurgia, endocardite e outras',g:'Uso racional e situações especiais',
rx:w=>[`Cirúrgica: cefazolina 2 g EV (3 g se ≥ 120 kg) até 60 min antes da incisão; repetir a cada 4 h de cirurgia; suspender em ≤ 24 h. Para ${fmt(w)} kg: ${w>=120?'3 g':'2 g'}.`,'Colorretal: cefazolina + metronidazol 500 mg','Endocardite (só alto risco + procedimento dentário com manipulação gengival): amoxicilina 2 g VO 30–60 min antes (alergia: azitromicina 500 mg)','Exposição a meningococo: rifampicina 600 mg 12/12h 2 dias, ciprofloxacino 500 mg dose única ou ceftriaxona 250 mg IM','PBE secundária: norfloxacino 400 mg/dia']},
{id:'renal',t:'Ajuste automático pela função renal',g:'Uso racional e situações especiais',kw:'ClCr TFG ajuste dose',
html:w=>`<p>ClCr atual: <b>${S.cl===''?'não informado (preencha no topo)':S.cl+' mL/min'}</b>. A faixa correspondente fica destacada.</p>`+atbRenTable(),
fix:['Dose de ataque nunca é reduzida.','Betalactâmico: infusão estendida (3–4 h) no grave melhora o alvo tempo > CIM.']},
{id:'aware',t:'Uso racional: AWaRe e time-out',g:'Uso racional e situações especiais',
rx:w=>['Access (preferir): amoxicilina, amoxi-clav, cefalexina, cefazolina, doxiciclina, SMX-TMP, nitrofurantoína, metronidazol, clindamicina','Watch: ceftriaxona, cefepima, pip-tazo, quinolonas, macrolídeos, carbapenêmicos, vancomicina','Reserve: ceftazidima-avibactam, polimixina, linezolida, tigeciclina, cefiderocol','Time-out em 48–72 h: tem infecção? as culturas mudaram? dá para descalonar? VO? duração definida?']}
];

/* ================= FUNDAMENTOS ================= */
const FUND=[
{id:'estrut',t:'Estrutura da prescrição no PS e na internação',g:'Prescrição',
rx:w=>['Identificação: nome completo, leito, data, peso, alergias','Dieta (ou jejum + motivo)','Cuidados: sinais vitais, cabeceira, glicemia, balanço, isolamento','Hidratação','Medicações: nome genérico + dose + diluente/volume + via + frequência + velocidade/tempo','Sintomáticos se necessário com critério ("se dor", "se T ≥ 37,8 °C")','Profilaxias: TEV, úlcera de estresse (se indicação)','Exames e interconsultas','Assinatura, carimbo e CRM'],rxT:'Ordem dos itens',
fix:['Evitar abreviações perigosas: "U" (escrever "unidades"), "µg" (escrever "mcg"), zero à direita (1,0 mg → 1 mg) e falta de zero à esquerda (,5 → 0,5).']},
{id:'receita',t:'Receituário de alta e legislação',g:'Prescrição',kw:'receita controle especial notificação azul amarela antibiótico',
tab:{h:['Tipo','Cor / vias','Exemplos','Validade'],r:[['Receita simples','branca, 1 via','maioria dos medicamentos','conforme prescrição'],['Antimicrobiano','branca, 2 vias (retenção)','amoxicilina, azitromicina…','10 dias'],['Controle especial (C1)','branca, 2 vias','antidepressivos, anticonvulsivantes, antipsicóticos, tramadol, codeína','30 dias'],['Notificação B (B1)','azul','benzodiazepínicos, zolpidem','30 dias (máx. 60 dias de tratamento)'],['Notificação B2','azul','anorexígenos','30 dias'],['Notificação A','amarela','morfina, metadona, oxicodona, fentanil, metilfenidato','30 dias'],['Retinoides (C2) / talidomida (C3)','branca especial / notificação própria','isotretinoína','30 dias']]},
fix:['Receita de casa: forma farmacêutica e concentração, quantidade, como tomar (quantos, de quanto em quanto tempo, por quantos dias), em linguagem simples.','Zolpidem passou a exigir Notificação B (Anvisa, 2024).','Receita eletrônica de controlados regulamentada pela Anvisa (RDC 1.000/2025).']},
{id:'calcs',t:'Cálculos e conversões',g:'Cálculos',kw:'gotejamento gotas microgotas',
html:w=>`<div class="panel" style="padding:12px 16px"><b>Gotejamento</b><div class="fields"><div class="fld"><label>Volume (mL)</label><input id="gV" type="number" value="500"></div><div class="fld"><label>Tempo (h)</label><input id="gT" type="number" value="8"></div></div><div class="result" id="gR"></div></div>`,
tab:{h:['Regra','Fórmula'],r:[['Macrogotas/min','volume (mL) ÷ (tempo em h × 3)'],['Microgotas/min','volume (mL) ÷ tempo em h  (= mL/h)'],['1 mL','20 gotas = 60 microgotas'],['mcg/kg/min → mL/h','dose × peso × 60 ÷ concentração (mcg/mL)'],['% de solução','g por 100 mL (SG 5% = 5 g/100 mL = 50 g/L)'],['1:1.000','1 g em 1.000 mL = 1 mg/mL'],['mEq','mg × valência ÷ peso molecular']]}},
{id:'solucoes',t:'Soluções: composição e preparo',g:'Cálculos',kw:'soro fisiológico ringer KCl NaCl bicarbonato',
tab:{h:['Solução','Composição'],r:[['SF 0,9%','Na 154, Cl 154 mEq/L; 308 mOsm/L'],['Ringer lactato','Na 130, K 4, Ca 3, Cl 109, lactato 28 mEq/L; 273 mOsm/L'],['Plasma-Lyte','Na 140, K 5, Mg 3, Cl 98, acetato 27, gliconato 23'],['SG 5%','50 g glicose/L (170 kcal/L)'],['SG 10% / 50%','100 g/L / 500 g/L (25 g em 50 mL)'],['NaCl 20%','3,4 mEq/mL de Na (ampola 10 mL = 34 mEq)'],['NaCl 3%','513 mEq/L — preparo: SF 0,9% 445 mL + NaCl 20% 55 mL'],['KCl 19,1%','2,56 mEq/mL (ampola 10 mL ≈ 25 mEq)'],['KCl xarope 6%','0,8 mEq/mL'],['Bicarbonato de sódio 8,4%','1 mEq/mL'],['Gluconato de cálcio 10%','10 mL = 1 g = 93 mg de Ca elementar (4,65 mEq)'],['Cloreto de cálcio 10%','10 mL = 1 g = 272 mg de Ca elementar (3x o gluconato)'],['Sulfato de magnésio 50%','500 mg/mL; 1 g ≈ 8 mEq; ampola 10 mL = 5 g'],['Albumina 20%','50 mL = 10 g']]}},
{id:'especiais',t:'Populações especiais',g:'Cálculos',kw:'obeso gestante idoso hepatopata',
rx:w=>['<b>Obeso:</b> hidrofílicas (aminoglicosídeo) pelo peso ajustado; lipofílicas (propofol de ataque) pelo peso total ou ajustado; BNM rocurônio pelo peso ideal; succinilcolina pelo peso total; VC pelo peso predito','<b>Idoso:</b> ClCr por Cockcroft-Gault; começar baixo; Beers','<b>Hepatopata:</b> paracetamol até 2 g/dia; evitar AINE e benzodiazepínico de longa duração; lactulose com opioide','<b>Gestante:</b> preferir paracetamol, penicilinas, cefalosporinas, heparina (não DOAC/varfarina), labetalol/nifedipino/metildopa; evitar IECA/BRA, estatina, AINE no 3º tri','<b>DRC:</b> ajustar dose (ver Medicamentos); evitar AINE, metformina se TFG < 30, nitrofurantoína se < 30'],rxT:'Pontos-chave'},
{id:'diluicoes',t:'Diluições EV: como preparar',g:'Cálculos',kw:'diluição EV',
tab:{h:['Medicação','Diluição usual','Tempo'],r:[['Ceftriaxona 1–2 g','SF 100 mL','30 min'],['Cefepima 2 g','SF 100 mL','30 min (ou 3–4 h estendida)'],['Piperacilina-tazobactam 4,5 g','SF 100 mL','30 min (ou 4 h estendida)'],['Meropenem 1 g','SF 100 mL','30 min (ou 3 h estendida)'],['Vancomicina 1 g','SF 250 mL','≥ 60 min (≤ 10 mg/min)'],['Azitromicina 500 mg','SF 250 mL','≥ 60 min'],['Metronidazol 500 mg','bolsa pronta 100 mL','30–60 min'],['Ciprofloxacino 400 mg','bolsa pronta 200 mL','60 min'],['Dipirona 1 g','SF 10–20 mL (ou 100 mL)','lento'],['Cetoprofeno 100 mg','SF 100 mL','20 min'],['Omeprazol 40 mg','SF 100 mL','30 min (ou bolus em 10 mL lento)'],['Ondansetrona 4–8 mg','SF 50 mL ou bolus lento','15 min'],['Fenitoína','apenas SF','≤ 50 mg/min'],['Levetiracetam','SF 100 mL','15 min'],['Amiodarona','apenas SG 5%','ataque 10–20 min'],['Sulfato de magnésio 2 g','SF 100 mL','20–60 min'],['Gluconato de cálcio 1–3 g','SG 5% 100 mL','10–20 min']]}},
{id:'novidades',t:'Mudanças recentes que entraram aqui',g:'Atualizações',
tab:{h:['Tema','Antes','Agora'],r:[['FA (ESC 2024)','CHA₂DS₂-VASc','CHA₂DS₂-VA (sem sexo); anticoagular se ≥ 2, considerar se 1'],['TFG','CKD-EPI 2009 com raça','CKD-EPI 2021 sem coeficiente racial'],['Crise hiperglicêmica (2024)','Insulina se K > 3,3','Adiar insulina se K < 3,5; resolução com cetonemia < 0,6'],['AVC isquêmico','Alteplase','Tenecteplase 0,25 mg/kg (máx. 25 mg) como alternativa preferível'],['Sepse pediátrica (2024)','SIRS pediátrico','Critérios de Phoenix'],['Asma (GINA)','SABA isolado como resgate','Budesonida-formoterol como resgate preferido'],['PAC grave (ATS 2025)','Corticoide controverso','Hidrocortisona na PAC grave'],['IOT (2025)','Etomidato preferido','Cetamina ≈ etomidato em mortalidade'],['Zolpidem (Anvisa 2024)','Receita C1','Notificação B']]}}
];
document.addEventListener('input',e=>{if(e.target.id=='gV'||e.target.id=='gT')gotas()});
function gotas(){const v=+($('#gV')||{}).value,t=+($('#gT')||{}).value;if(!$('#gR'))return;if(v>0&&t>0)$('#gR').innerHTML=`<span class="big">${fmt(v/(t*3),0)} gotas/min</span> · ${fmt(v/t,0)} microgotas/min (= ${fmt(v/t,0)} mL/h)`}
function vmCalc(){const h=+($('#vmH')||{}).value;if(!$('#vmR'))return;const sx=$('#vmS').value;const pp=(sx=='m'?50:45.5)+0.91*(h-152.4);$('#vmR').innerHTML=`Peso predito: <span class="big">${fmt(pp,1)} kg</span><br>VC 6 mL/kg = <b>${fmt(6*pp,0)} mL</b> · 7 mL/kg = <b>${fmt(7*pp,0)} mL</b> · 8 mL/kg = <b>${fmt(8*pp,0)} mL</b>`}
document.addEventListener('input',e=>{if(e.target.id=='vmH')vmCalc()});
document.addEventListener('change',e=>{if(e.target.id=='vmS')vmCalc()});
function onFill(b){if(b.querySelector('#vmH'))vmCalc();if(b.querySelector('#gV'))gotas()}
