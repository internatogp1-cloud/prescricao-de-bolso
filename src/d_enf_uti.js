/* ================= ENFERMARIA ================= */
const ENF=[
{id:'modelo',t:'Modelo de prescrição de internação',g:'A prescrição de internação',kw:'estrutura dieta cuidados',
rxT:'Prescrição-modelo (PAC, 70 kg — adapte)',
rx:w=>['Dieta oral branda, livre conforme aceitação (hipossódica se IC/HAS)','Cabeceira a 30°; sinais vitais e SpO₂ 6/6h; glicemia capilar se diabético','Acesso venoso salinizado','Ceftriaxona 1 g + SF 0,9% 100 mL EV 1x/dia (correr em 30 min) — D1','Azitromicina 500 mg VO 1x/dia — D1 de 3','Dipirona 1 g EV 6/6h se dor ou febre ≥ 37,8 °C','Ondansetrona 4 mg EV 8/8h se náusea ou vômito',`Enoxaparina 40 mg SC 1x/dia (profilaxia; ajustar se ClCr < 30 → 20 mg; peso > 120 kg → 40 mg 12/12h)`,'Omeprazol 20 mg VO em jejum (só se indicação de profilaxia de úlcera de estresse)','Fisioterapia respiratória e motora','Exames: hemograma, ureia, creatinina, Na, K em 48 h'],
fix:['Ordem que não esquece nada: Dieta → Cuidados → Hidratação → Tratamento específico → Sintomáticos (SN) → Profilaxias → Exames → Interconsultas.','Cada medicação: nome, dose, diluente/volume, via, frequência, velocidade e dia do ATB (D1, D2…).']},
{id:'hidrat',t:'Hidratação de manutenção e reposição',g:'A prescrição de internação',kw:'soro manutenção',
rx:w=>[`Água: 25–30 mL/kg/dia = ${cr(25*w,30*w,0,'mL/dia')}.`,`Na: 1 mEq/kg/dia = ${c(w,0,'mEq')}; K: 1 mEq/kg/dia = ${c(w,0,'mEq')}; glicose 50–100 g/dia.`,`Exemplo pronto: SG 5% 500 mL + NaCl 20% 10 mL + KCl 19,1% 5 mL — ${fmt(Math.round(27.5*w/500*2)/2)} etapas/dia (${c(27.5*w/24,0,'mL/h')}). Cada etapa tem ≈ 34 mEq de Na e 12,8 mEq de K.`,`Alternativa isotônica (preferida na maioria): Ringer lactato ou cristaloide balanceado ${c(25*w/24,0,'mL/h')} + glicose se jejum prolongado.`],
fix:['Soro de manutenção hipotônico em internado aumenta risco de hiponatremia: preferir isotônico e reavaliar diariamente.','Idoso, IC, DRC: 20–25 mL/kg/dia.','Gotejamento: macrogotas/min = volume (mL) ÷ (horas × 3); microgotas/min = mL/h.']},
{id:'tev',t:'Profilaxia de tromboembolismo venoso',g:'A prescrição de internação',kw:'enoxaparina heparina Padua Caprini',
rx:w=>[`Clínico com Padua ≥ 4 (ou IMPROVE ≥ 2) sem alto risco de sangramento:`,`• Enoxaparina 40 mg SC 1x/dia (ClCr < 30: 20 mg/dia; > 120 kg ou IMC ≥ 40: 40 mg 12/12h)`,`• ou Heparina não fracionada 5.000 UI SC 8/8h (ou 12/12h se baixo peso/idoso)`,`Contraindicado/sangrando: compressão pneumática intermitente.`],
fix:['Risco de sangramento: IMPROVE Bleeding ≥ 7 → preferir mecânica.','Cirúrgico: Caprini.']},
{id:'glic',t:'Hiperglicemia no paciente internado',g:'A prescrição de internação',kw:'insulina basal bolus correção NPH',
rx:w=>[`Meta glicêmica: 140–180 mg/dL.`,`Dose total diária (DTD) inicial: 0,3–0,5 UI/kg/dia = ${cr(0.3*w,0.5*w,0,'UI')} (0,3 se idoso, DRC, magro; 0,5 se obeso/corticoide).`,`Metade basal: NPH ${c(0.4*w/2*2/3,0,'UI')} às 7 h e ${c(0.4*w/2/3,0,'UI')} às 22 h (com DTD 0,4 UI/kg) — ou glargina ${c(0.2*w,0,'UI')} 1x/dia.`,`Metade prandial: insulina regular ${c(0.2*w/3,0,'UI')} 30 min antes de cada refeição (suspender se não comer).`,`Correção (regular SC, antes das refeições): 150–199 → +2 UI; 200–249 → +4; 250–299 → +6; 300–349 → +8; ≥ 350 → +10 e avisar.`,`Em jejum/dieta enteral: só basal (reduzir 20%) + correção 4/4–6/6h.`,`Hipoglicemia (< 70): reduzir a dose total 10–20%.`],
fix:['Escala de correção isolada ("sliding scale") não é tratamento.','Corticoide pela manhã: hiperglicemia vespertina → NPH pela manhã junto com o corticoide.']},
{id:'sn',t:'Sintomáticos "se necessário" e analgesia',g:'A prescrição de internação',kw:'SN ACM',
rx:w=>['Dipirona 1 g EV/VO 6/6h se dor ou febre (alternativa: paracetamol 750 mg VO 6/6h)','Ondansetrona 4 mg EV/VO 8/8h se náusea (metoclopramida 10 mg 8/8h se sem QT longo/Parkinson)','Tramadol 50 mg VO/EV 6/6h se dor moderada não controlada','Morfina 2 mg EV 4/4h se dor intensa (idoso/DRC: 1 mg; considerar fentanil)','Lactulose 10–20 mL VO 12/12h se sem evacuar há 48 h (ou PEG 4000 1 sachê/dia)','Bisacodil 5–10 mg VO à noite se constipação persistente','Haloperidol 0,5–1 mg VO/IM se agitação no idoso (delirium)','Simeticona 40 gotas 8/8h se distensão'],
al:['Opioide fixo = laxante fixo.','Evitar benzodiazepínico e anti-histamínico de 1ª geração no idoso (Beers).']},
{id:'delirium',t:'Delirium na enfermaria',g:'A prescrição de internação',kw:'confusão 4AT CAM',
rx:w=>['Rastrear com 4AT/CAM diariamente nos idosos','Não farmacológico: óculos/aparelho auditivo, orientação, sono à noite, mobilização, acompanhante, retirar sondas desnecessárias','Tratar causa: infecção, dor, retenção urinária, constipação, hipóxia, drogas (anticolinérgicos, benzodiazepínicos)','Agitação com risco: haloperidol 0,5–1 mg VO/IM (repetir após 30–60 min; máx. ~5 mg/dia) ou quetiapina 12,5–25 mg VO (Parkinson/demência por corpos de Lewy)'],
al:['Benzodiazepínico só em abstinência alcoólica/de benzodiazepínico.']},
{id:'alta',t:'Planejamento da alta',g:'A prescrição de internação',
rx:w=>['Reconciliação medicamentosa: o que suspender, o que manter, o que é novo','Receita com duração clara (ATB: quantos dias faltam)','Sinais de retorno por escrito','Retorno marcado e exames pendentes','Profilaxias que continuam (ex.: TEV após cirurgia ortopédica)']},

{id:'pacint',t:'Pneumonia adquirida na comunidade: internação',g:'Infecções',kw:'PAC',
rx:w=>['Dieta conforme aceitação; cabeceira 30°','O₂ para SpO₂ ≥ 92%','Ceftriaxona 1 g EV 1x/dia (2 g se grave) — 5 dias no total se estável','+ Azitromicina 500 mg VO/EV 1x/dia por 3 dias (ou claritromicina 500 mg 12/12h)','Alergia grave a β-lactâmico: levofloxacino 750 mg EV/VO 1x/dia','PAC grave (UTI): + hidrocortisona 200 mg/dia (50 mg 6/6h) por 4–7 dias','Risco de MRSA/Pseudomonas (cultura prévia, ATB EV recente): vancomicina/cefepima conforme culturas','Enoxaparina 40 mg SC/dia; fisioterapia','Hemoculturas se grave; antígeno urinário de pneumococo/Legionella','Troca para VO quando afebril 48 h e estável (amoxicilina-clavulanato 875/125 12/12h)'],src:'ATS/IDSA 2019; ATS 2025.'},
{id:'pieloint',t:'Pielonefrite e ITU complicada: internação',g:'Infecções',
rx:w=>['Dieta livre; hidratação oral','Ceftriaxona 1 g EV 1x/dia','ESBL prévio ou séptico: ertapenem 1 g EV 1x/dia (ou meropenem 1 g 8/8h se choque)','Dipirona 1 g 6/6h SN; ondansetrona SN','Urocultura e hemoculturas; USG se sem melhora em 48–72 h','Duração total: 7 dias (quinolona/β-lactâmico) se boa resposta']},
{id:'celint',t:'Erisipela e celulite: internação',g:'Infecções',
rx:w=>['Repouso com membro elevado','Cefazolina 2 g EV 8/8h (ou oxacilina 2 g EV 4/4h)','Erisipela típica: penicilina cristalina 2.000.000 UI EV 4/4h','MRSA suspeito: vancomicina 15–20 mg/kg EV 12/12h (dose por nível)','Enoxaparina profilática; tratar porta de entrada (tinea)','Troca VO (cefalexina 500 mg 6/6h) quando melhora, total 5–7 dias']},
{id:'pediab',t:'Pé diabético infectado',g:'Infecções',
rx:w=>['Leve: cefalexina 500 mg 6/6h ou amoxicilina-clavulanato 875/125 12/12h VO','Moderado/grave: ampicilina-sulbactam 3 g EV 6/6h ou ceftriaxona + metronidazol; grave/MR: pip-tazo ± vancomicina','Desbridamento cirúrgico, retirada de carga, avaliação vascular','Radiografia/RM se suspeita de osteomielite; cultura de tecido profundo (não swab)']},

{id:'icd',t:'Insuficiência cardíaca descompensada',g:'Cardiovascular',kw:'IC furosemida',
rx:w=>['Dieta hipossódica (2 g Na), restrição hídrica 1–1,5 L/dia se hiponatremia','Peso diário em jejum; balanço hídrico; diurese','Cabeceira elevada; O₂ se SpO₂ < 92%','Furosemida EV 2–2,5x a dose oral diária, dividida 12/12h (ex.: 40 mg EV 12/12h); meta: perda de 0,5–1,5 kg/dia','Resposta ruim: dobrar dose; associar hidroclorotiazida 25–50 mg ou acetazolamida 500 mg/dia','Manter/iniciar terapia quádrupla se PA permitir: betabloqueador (carvedilol/bisoprolol), IECA/BRA/sacubitril-valsartana, espironolactona 25 mg, dapagliflozina 10 mg ou empagliflozina 10 mg','Enoxaparina profilática','Exames: Na, K, ureia, creatinina diários; BNP na admissão e alta'],
fix:['Não suspender betabloqueador na descompensação sem choque/baixo débito; reduzir pela metade se hipoperfusão.','Iniciar iSGLT2 ainda internado (STRONG-HF: otimização rápida em até 2 semanas).']},
{id:'fa',t:'Fibrilação atrial: internação',g:'Cardiovascular',
rx:w=>['Controle de FC (meta < 110 em repouso): metoprolol 25–50 mg VO 12/12h ou bisoprolol 2,5–10 mg/dia; diltiazem 30–60 mg 6/6–8/8h se FE preservada','IC com FE reduzida: betabloqueador + digoxina 0,125–0,25 mg/dia se necessário','Anticoagulação se CHA₂DS₂-VA ≥ 2 (considerar se 1): apixabana 5 mg 12/12h (2,5 mg se 2 de: ≥ 80 anos, ≤ 60 kg, Cr ≥ 1,5) ou rivaroxabana 20 mg/dia (15 mg se ClCr 15–49)','Exames: TSH, eletrólitos, ecocardiograma']},
{id:'tvpint',t:'TVP e TEP de baixo risco: internação',g:'Cardiovascular',
rx:w=>[`Enoxaparina 1 mg/kg = ${c(w,0,'mg')} SC 12/12h ou DOAC (rivaroxabana 15 mg 12/12h / apixabana 10 mg 12/12h)`,'Deambulação precoce liberada','Investigar câncer só se sinais/sintomas ou TEV não provocado com achados','Alta precoce se sPESI 0 / Hestia negativo']},

{id:'dpocint',t:'Exacerbação de DPOC: internação',g:'Respiratório',
rx:w=>['O₂ Venturi alvo SpO₂ 88–92%','Salbutamol 4 jatos + ipratrópio 4 jatos com espaçador 4/4h (ou nebulização)','Prednisona 40 mg VO/dia por 5 dias','Amoxicilina-clavulanato 875/125 12/12h ou azitromicina 500 mg/dia 3 dias (se critérios)','VNI se acidose respiratória','Enoxaparina profilática; fisioterapia; cessação do tabagismo','Alta com LAMA/LABA (± corticoide inalatório se eosinófilos ≥ 300) e técnica inalatória revisada']},
{id:'asmaint',t:'Crise de asma: internação',g:'Respiratório',
rx:w=>['O₂ alvo 93–95%','Salbutamol 4–8 jatos 2/2–4/4h (espaçar conforme resposta)','Ipratrópio nas primeiras 24–48 h se grave','Prednisona 40–50 mg/dia por 5–7 dias (ou metilprednisolona 40 mg EV 12/12–24h)','Iniciar/otimizar corticoide inalatório antes da alta']},

{id:'cirrose',t:'Cirrose com ascite, PBE e encefalopatia',g:'Gastro e fígado',kw:'paracentese albumina lactulose',
rx:w=>['Dieta hipossódica 2 g Na, normo/hiperproteica (1,2–1,5 g/kg/dia), ceia noturna','Espironolactona 100 mg + furosemida 40 mg VO pela manhã (escalonar 100:40 até 400:160)','Paracentese de alívio > 5 L: albumina 20% 6–8 g por litro retirado (ex.: 8 L → 50–64 g = 250–320 mL)','PBE (PMN ≥ 250/mm³): ceftriaxona 2 g EV/dia 5 dias (nosocomial: pip-tazo/meropenem) + albumina 1,5 g/kg D1 e 1 g/kg D3','Encefalopatia: lactulose 20–30 mL VO 8/8–12/12h (2–3 evacuações pastosas/dia) + rifaximina 550 mg 12/12h na recorrência; buscar gatilho','Profilaxia de PBE secundária: norfloxacino 400 mg/dia (ou ciprofloxacino 500 mg/dia)','Evitar AINE, IECA/BRA e aminoglicosídeo'],
fix:['Diagnóstico: GASA ≥ 1,1 = hipertensão portal.','SHR-LRA: suspender diuréticos, albumina 1 g/kg × 2 dias; sem resposta → terlipressina + albumina.']},
{id:'hdav',t:'HDA varicosa e úlcera: após a endoscopia',g:'Gastro e fígado',
rx:w=>['Varicosa: terlipressina 1–2 mg 4/4h até 2–5 dias + ceftriaxona 1 g/dia 7 dias; iniciar betabloqueador não seletivo (propranolol 20 mg 12/12h ou carvedilol 6,25 mg/dia) após suspender vasoativo','Child C ≤ 13 ou B > 7 com sangramento ativo: TIPS preemptivo em 72 h','Úlcera com terapia endoscópica: omeprazol 40 mg EV 12/12h por 72 h → VO 40 mg 12/12h até 14 dias → 1x/dia por 6–8 semanas','Pesquisar e tratar H. pylori','Dieta líquida 24 h após EDA se estável']},
{id:'pancint',t:'Pancreatite aguda: internação',g:'Gastro e fígado',
rx:w=>[`Ringer lactato 1,5 mL/kg/h = ${c(1.5*w,0,'mL/h')} nas primeiras 24 h, reavaliar (evitar > 3–4 L/24 h sem indicação)`,'Dieta oral leve assim que tolerar; se não tolerar em 72 h, enteral por SNE','Dipirona 1 g 6/6h + morfina 2–4 mg EV 4/4h SN','Sem antibiótico profilático','Biliar leve: colecistectomia na mesma internação']},
{id:'colang',t:'Colangite e colecistite agudas',g:'Gastro e fígado',
rx:w=>['Jejum inicial; hidratação','Ceftriaxona 2 g/dia + metronidazol 500 mg 8/8h (grave/hospitalar: pip-tazo 4,5 g 6/6h)','Colangite: drenagem biliar (CPRE) em 24–48 h (urgente se grave)','Colecistite: colecistectomia precoce (< 72 h); idoso grave: colecistostomia','Duração após controle do foco: 4–7 dias']},

{id:'avcint',t:'AVC isquêmico: unidade de AVC',g:'Neurológico',
rx:w=>['Dieta zero até teste de deglutição','Cabeceira 0–30°; monitor 24–72 h','PA: tratar se > 220/120 (sem trombólise) ou > 180/105 (pós-trombólise)','AAS 100–300 mg/dia (24 h após trombólise, após TC de controle); AVC menor: AAS + clopidogrel 21 dias','Atorvastatina 40–80 mg/dia','Glicemia 140–180; tratar febre','Profilaxia de TEV: compressão pneumática; enoxaparina 40 mg após 24–48 h se imobilizado','Investigação: ECG/Holter, eco, Doppler de carótidas/angio-TC, perfil lipídico, HbA1c']},
{id:'epint',t:'Crise epiléptica: internação e manutenção',g:'Neurológico',
rx:w=>['Levetiracetam 500–1.000 mg VO/EV 12/12h (ajustar se ClCr < 50)','ou Fenitoína 100 mg VO/EV 8/8h (após ataque; nível sérico)','Valproato 500–1.000 mg 12/12h se generalizada idiopática (evitar em mulher fértil)','Precauções para crise; EEG; RM de crânio']},

{id:'lraint',t:'Lesão renal aguda: internação',g:'Rim, eletrólitos e endócrino',
rx:w=>['Balanço hídrico rigoroso e peso diário','Volume só se hipovolêmico; diurético só se congesto','Suspender nefrotóxicos e ajustar todas as doses (ver Medicamentos com o ClCr)','Evitar contraste; se indispensável, hidratação isotônica','K, Na, gasometria, ureia, creatinina diários','Diálise se AEIOU refratários']},
{id:'ketoSC',t:'Cetoacidose resolvida: transição para insulina SC',g:'Rim, eletrólitos e endócrino',
rx:w=>[`DTD estimada: 0,5–0,6 UI/kg/dia = ${cr(0.5*w,0.6*w,0,'UI')} (ou a dose prévia do paciente).`,`Basal 50%: glargina ${c(0.25*w,0,'UI')} SC 1x/dia (aplicar 2 h antes de desligar a bomba).`,`Prandial 50%: regular ou ultrarrápida ${c(0.25*w/3,0,'UI')} antes de cada refeição + correção.`,'Manter infusão EV por 1–2 h após a basal']},
{id:'realim',t:'Desnutrição e síndrome de realimentação',g:'Rim, eletrólitos e endócrino',
rx:w=>[`Alto risco: iniciar com 10–15 kcal/kg/dia = ${cr(10*w,15*w,0,'kcal')}, progredir em 4–7 dias.`,'Tiamina 200–300 mg/dia VO/EV antes e por 10 dias','Fósforo, K e Mg diários por 3–5 dias; repor se baixo','Polivitamínico']},

{id:'anemia',t:'Anemia: transfusão e reposição',g:'Hematologia',
rx:w=>['Transfundir concentrado de hemácias se Hb < 7 (< 8 se coronariopatia/cirurgia cardíaca/ortopédica); 1 unidade e reavaliar','Ferropriva: sulfato ferroso 40 mg de ferro elementar 1x/dia ou em dias alternados (melhor absorção)','Ferro EV se intolerância, má absorção, DRC, IC: sacarato de hidróxido férrico 200 mg EV em 100 mL SF em 30 min, até 3x/semana (dose total por Ganzoni)','B12: cianocobalamina 1.000 mcg IM/dia por 7 dias, semanal por 4 semanas, depois mensal (ou VO 1.000–2.000 mcg/dia)','Folato 5 mg/dia VO (repor B12 antes/junto)']},

{id:'fimvida',t:'Fim de vida na enfermaria',g:'Situações especiais',kw:'paliativo conforto',
rx:w=>['Dieta de conforto; suspender exames e medicações sem benefício','Dor/dispneia: morfina 2–5 mg SC 4/4h fixa + 2 mg SC de resgate (ou 10–20 mg/24 h em infusão SC)','Secreção (sororoca): escopolamina 20 mg SC 6/6–8/8h','Delirium/agitação: haloperidol 1–2 mg SC; refratário: midazolam 2,5–5 mg SC ou infusão','Náusea: metoclopramida 10 mg SC 8/8h ou haloperidol 1 mg','Cuidados com boca e pele; presença da família']},
{id:'idoso',t:'Prescrição segura no idoso',g:'Situações especiais',kw:'Beers',
rx:w=>['Começar com doses baixas e aumentar devagar; calcular ClCr (Cockcroft-Gault)','Evitar (Beers): benzodiazepínicos, anti-histamínicos de 1ª geração, relaxantes musculares, AINE contínuo, glibenclamida, digoxina > 0,125 mg, sliding scale isolada','Preferir paracetamol, gabapentinoide em dose baixa, ondansetrona','Revisar anticolinérgicos (risco de delirium e retenção)']},
{id:'periop',t:'Medicações no perioperatório',g:'Situações especiais',
rx:w=>['Manter: betabloqueador, estatina, anticonvulsivante, inalatórios, levotiroxina','Suspender no dia: diurético, IECA/BRA (24 h antes), metformina','iSGLT2: suspender 3 dias antes (ertugliflozina 4)','Varfarina: suspender 5 dias antes (ponte só se alto risco)','DOAC: 24–48 h antes conforme risco de sangramento e ClCr (dabigatrana mais tempo se ClCr baixo)','AAS: manter na maioria (prevenção secundária); clopidogrel 5 dias, ticagrelor 3–5 dias, prasugrel 7 dias','Corticoide crônico: dose de estresse (hidrocortisona 50–100 mg na indução)']}
];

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
 return `<div class="tw"><table><tr><th>Droga</th><th>Diluição</th><th>Conc.</th><th>Dose inicial</th><th>mL/h</th><th>Faixa (mL/h)</th></tr>${arr.map(d=>`<tr><td><b>${d[0]}</b></td><td>${d[1]}</td><td>${fmt(d[2],3)} ${d[6]}/mL</td><td>${fmt(d[5],3)} ${d[3]}</td><td>${c(rate(d,d[5],w),1)}</td><td>${fmt(rate(d,d[4][0],w),1)}–${fmt(rate(d,d[4][1],w),1)} <small>(${fmt(d[4][0],3)}–${fmt(d[4][1],3)} ${d[3]})</small></td></tr>`).join('')}</table></div>`;
}
function convWidget(arr,id){
 return `<div class="panel" style="margin-top:10px"><b>Conversor dose ↔ mL/h</b><div class="fields"><div class="fld"><label>Droga</label><select id="${id}d">${arr.map((d,i)=>`<option value="${i}">${d[0]} (${fmt(d[2],3)} ${d[6]}/mL)</option>`).join('')}</select></div><div class="fld"><label>Dose (unidade da droga)</label><input id="${id}x" type="number" step="any"></div><div class="fld"><label>ou vazão (mL/h)</label><input id="${id}m" type="number" step="any"></div></div><div class="result" id="${id}r">Digite a dose ou a vazão.</div></div>`;
}
document.addEventListener('input',e=>{const t=e.target;const m=t.id&&t.id.match(/^(cv[12])([dxm])$/);if(!m)return;const p=m[1],arr=p=='cv1'?VASO:SEDO;const d=arr[+$('#'+p+'d').value];const w=S.w;
 const one=rate(d,1,w);
 if(m[2]=='x'||m[2]=='d'){const x=+$('#'+p+'x').value;if(x>0){$('#'+p+'m').value='';$('#'+p+'r').innerHTML=`${fmt(x,3)} ${d[3]} = <span class="big">${fmt(x*one,1)} mL/h</span> para ${fmt(w)} kg`;return}}
 const ml=+$('#'+p+'m').value;if(ml>0){$('#'+p+'x').value='';$('#'+p+'r').innerHTML=`${fmt(ml,1)} mL/h = <span class="big">${fmt(ml/one,3)} ${d[3]}</span> para ${fmt(w)} kg`}});

const UTI=[
{id:'diaria',t:'Prescrição diária na UTI: checklist',g:'A prescrição na UTI',kw:'FAST HUGS BID',
rx:w=>['<b>F</b>eeding: nutrição enteral precoce (24–48 h) se estável','<b>A</b>nalgesia primeiro (escala BPS/CPOT)','<b>S</b>edação leve (RASS 0 a −2), despertar diário','<b>T</b>romboprofilaxia','<b>H</b>ead: cabeceira 30–45°','<b>U</b>lcer: profilaxia de úlcera de estresse só se indicação','<b>G</b>licemia 140–180','<b>S</b>pontaneous breathing trial: teste de respiração espontânea diário','<b>B</b>owel: evacuação','<b>I</b>ndwelling catheters: retirar o que não for necessário','<b>D</b>e-escalonamento de antibiótico (D?, culturas)']},
{id:'dil',t:'Diluições de urgência: como preparar (adulto)',g:'Sedação, analgesia e drogas vasoativas',kw:'diluição diluir preparar ampola bolus',html:w=>dilTable('a'),fix:['Nas doses da Sala vermelha e dos temas, o 💉 mostra o preparo e quantos mL aspirar para o peso.']},
{id:'vaso',t:'Drogas vasoativas: diluições e vazões',g:'Sedação, analgesia e drogas vasoativas',kw:'noradrenalina dobutamina vasopressina',
html:w=>vasoTable(VASO,w)+convWidget(VASO,'cv1'),
fix:['Noradrenalina: algumas apresentações vêm rotuladas em hemitartarato (8 mg/4 mL ≈ 4 mg de base). Confira o rótulo.','Vasopressina: dose fixa (não por kg), 0,03 UI/min.','Nitroprussiato > 2 mcg/kg/min por > 24 h: risco de cianeto.']},
{id:'sedo',t:'Sedoanalgesia contínua: diluições e vazões',g:'Sedação, analgesia e drogas vasoativas',kw:'fentanil midazolam propofol dexmedetomidina',
html:w=>vasoTable(SEDO,w)+convWidget(SEDO,'cv2'),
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
