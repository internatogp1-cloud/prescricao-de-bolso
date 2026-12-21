const PS_ORDER=['Abordagem inicial','Via aérea','Cardiovascular','Respiratório','Alergia','Neurológico','Gastrointestinal','Metabólico e eletrólitos','Infecções graves','Rim e vias urinárias','Psiquiatria e álcool','Analgesia','Vias aéreas e ORL','Dor e locomotor','Gastro de baixa complexidade','Urinário e IST','Pele','Olho'];
const PS=[
/* ================= ABORDAGEM INICIAL ================= */
{id:'choque',t:'Choque indiferenciado: primeira hora',g:'Abordagem inicial',f:['v'],kw:'hipotensão hipoperfusão lactato POCUS RUSH',
rx:w=>[
 `Monitorização, O₂ se SpO₂ < 92%, 2 acessos calibrosos.`,
 `Ringer lactato 500 mL EV em 15–30 min; reavaliar perfusão após cada alíquota. Séptico ou hipovolêmico sem congestão: até ${c(w*30,0,'mL')} (30 mL/kg) nas primeiras 3 h.`,
 `Noradrenalina 16 mg (base) + SG 5% até 250 mL = 64 mcg/mL. Início 0,1 mcg/kg/min = ${c(mlh(0.1,w,64),1,'mL/h')} se PAM < 65 mmHg apesar do volume (ou já durante a prova de volume se PAD < 40). Pode começar em veia periférica calibrosa e proximal.`,
 `Sonda vesical de demora; meta de diurese ≥ ${c(0.5*w,0,'mL/h')} (0,5 mL/kg/h).`,
 `Lactato de controle em 2 h.`,
 `Tratar a causa: antibiótico na 1ª hora (séptico); hemocomponentes e controle do sangramento (hemorrágico); descompressão, drenagem ou trombólise (obstrutivo); cateterismo (IAM).`],
ex:['Gasometria arterial com lactato, eletrólitos, Ca iônico e glicose; lactato de novo em 2 h','Hemograma, ureia, creatinina, TGO/TGP, bilirrubinas, TP/INR, TTPa, fibrinogênio','Troponina, BNP/NT-proBNP, ECG','2 pares de hemoculturas + cultura do foco antes do ATB (se sepse)','Tipagem e prova cruzada (se hemorragia); β-hCG em idade fértil','POCUS (RUSH): coração, veia cava, pulmão, FAST e aorta'],
fl:['Hipoperfusão: pele fria/moteada, TEC > 3 s, confusão, oligúria, lactato > 2','MOV + 2 acessos + lactato + ECG + POCUS',
 {q:'Qual o padrão no exame e no POCUS?',b:[['Hipovolêmico','Cava fina, VE hiperdinâmico','Cristaloide; sangue se hemorragia','Controlar a fonte'],['Distributivo','Pele quente, pulso amplo','Sepse: ATB + volume + nora','Anafilaxia: adrenalina IM'],['Cardiogênico','Jugular túrgida, linhas B, VE hipocinético','Nora ± dobutamina, pouco volume','IAM → cateterismo'],['Obstrutivo','Cava túrgida sem linhas B','Pneumotórax: descompressão','Tamponamento: pericardiocentese','TEP: trombólise']]},
 'Alvo PAM ≥ 65 mmHg; reavaliar perfusão, diurese e lactato a cada 15–30 min'],
tab:{h:['Tipo','Pele','Jugular / cava','POCUS','Exemplos'],r:[['Hipovolêmico','Fria','Colabada','Câmaras pequenas, hiperdinâmico','Hemorragia, diarreia, queimadura'],['Distributivo','Quente no início','Normal/colabada','Hiperdinâmico','Sepse, anafilaxia, neurogênico'],['Cardiogênico','Fria, congesta','Túrgida, sem variação','VE hipocinético, linhas B','IAM, miocardite, arritmia'],['Obstrutivo','Fria','Túrgida','Derrame com colapso de VD; VD dilatado; sem deslizamento pleural','Tamponamento, TEP, pneumotórax hipertensivo']]},
fix:['Choque é hipoperfusão, não só PA baixa: lactato > 2, TEC > 3 s, mosqueamento, oligúria e confusão aparecem antes da hipotensão.','Antes de cada alíquota, testar fluidorresponsividade (elevação passiva das pernas, variação de VTI/pressão de pulso).','Parar volume se surgirem linhas B, piora da SpO₂ ou cava pletórica sem variação.','Noradrenalina: confira se a ampola é rotulada em <b>base</b> ou <b>hemitartarato</b> (2 mg de hemitartarato ≈ 1 mg de base).'],
al:['No cardiogênico e no obstrutivo, volume piora: olhe o coração antes do 2º litro.','Insuficiência adrenal (corticoide crônico suspenso), choque neurogênico (hipotensão + bradicardia no TRM), intoxicação por betabloqueador/BCC.','Hemorragia oculta: retroperitônio, pelve, coxa, tórax, ectópica rota.'],
src:'SSC 2021/2026; Vincent & De Backer, NEJM 2013; ANDROMEDA-SHOCK (JAMA 2019).'},

{id:'rnc',t:'Rebaixamento do nível de consciência',g:'Abordagem inicial',f:['v','l'],kw:'coma glasgow torpor',
rx:w=>[
 `Proteger via aérea (Glasgow ≤ 8 sem causa rapidamente reversível → IOT), O₂ para SpO₂ 92–98%.`,
 `Glicemia capilar IMEDIATA. Se < 70 mg/dL: glicose 50% 50 mL EV (25 g) — em etilista/desnutrido, tiamina 300 mg EV antes ou junto.`,
 `Suspeita de opioide (miose + bradipneia): naloxona 0,4 mg EV (ou 0,04 mg em titulação se dependente), repetir a cada 2–3 min até 2 mg.`,
 `Suspeita de Wernicke: tiamina 500 mg EV 8/8h por 3 dias.`,
 `Crise convulsiva/estado de mal não convulsivo: ver tema específico; EEG se não acordar.`,
 `Febre + rebaixamento: colher hemoculturas e iniciar ceftriaxona 2 g EV 12/12h + aciclovir ${c(10*w,0,'mg')} EV 8/8h (obeso: peso ideal) sem esperar a TC/LCR.`],
ex:['Glicemia capilar, gasometria com lactato, Na, K, Ca, Mg','Hemograma, função renal e hepática, amônia (hepatopata), TSH','Toxicológico conforme história, etanol, CK','TC de crânio sem contraste; LCR se febre/meningismo e sem contraindicação','ECG; hemoculturas se febre'],
fix:['Estruturado vs metabólico: sinais focais, assimetria pupilar e desvio do olhar sugerem lesão estrutural → TC.','Pupilas reativas com coma profundo = pensar em causa metabólica/tóxica.','AEIOU-TIPS: álcool, epilepsia/eletrólitos/encefalopatia, insulina, opioides, uremia, trauma, infecção, psiquiátrico, AVC/choque.'],
al:['Hipoglicemia é o diagnóstico que não pode atrasar.','Estado de mal não convulsivo: rebaixamento "inexplicado" após crise.']},

{id:'dortor',t:'Dor torácica: abordagem',g:'Abordagem inicial',f:['l','a'],kw:'SCA TEP dissecção HEART',
rx:w=>[`ECG em até 10 min da chegada; repetir em 15–30 min se dor persistente.`,`Monitorização, acesso venoso, O₂ apenas se SpO₂ < 90%.`,`Se ECG/clínica de SCA: AAS 300 mg VO mastigado (ver tema SCA).`,`Analgesia conforme causa; não dar AINE se suspeita de SCA.`],
ex:['ECG seriado','Troponina ultrassensível 0 h e 1–2 h (protocolo da instituição)','Radiografia de tórax','D-dímero se probabilidade de TEP baixa/intermediária (Wells/YEARS); angio-TC conforme probabilidade','Angio-TC de aorta se suspeita de dissecção (ADD-RS)'],
fl:['ECG em 10 min',{q:'Supra de ST (ou equivalente)?',b:[['Sim','Reperfusão: ICP primária ou trombólise'],['Não','Troponina seriada','HEART / risco']]},{q:'Considerar as 6 que matam',b:[['SCA','Troponina, ECG'],['TEP','Wells, D-dímero, angio-TC'],['Dissecção','Dor súbita lancinante, assimetria de pulsos'],['Pneumotórax','MV abolido, POCUS'],['Tamponamento','Beck, POCUS'],['Ruptura esofágica','Vômitos + dor, enfisema']]}],
fix:['HEART 0–3 com troponinas negativas: baixo risco, alta com seguimento.','ECG normal não exclui SCA; seriar.'],src:'ESC 2023 SCA; AHA/ACC 2021 dor torácica.'},

{id:'dispneia',t:'Dispneia aguda: abordagem',g:'Abordagem inicial',f:['l','a'],kw:'insuficiência respiratória',
rx:w=>[`Cabeceira elevada, monitorização, O₂ alvo SpO₂ 92–96% (88–92% se DPOC/hipercapnia).`,`Sinais de falência (esforço, rebaixamento, SpO₂ < 90% com O₂, pH < 7,25): VNI ou IOT.`,`Tratar a causa (EAP, asma, DPOC, PAC, TEP, pneumotórax, anafilaxia).`],
ex:['Gasometria arterial','Radiografia de tórax; POCUS pulmonar (linhas B, deslizamento, derrame)','ECG, troponina, BNP','D-dímero/angio-TC conforme probabilidade de TEP','Hemograma, PCR, função renal'],
fix:['POCUS: linhas B bilaterais = congestão; sem deslizamento = pneumotórax; perfil A com TVP = TEP.']},

{id:'sincope',t:'Síncope',g:'Abordagem inicial',f:['l','a'],kw:'desmaio',
rx:w=>[`Monitorização e ECG de 12 derivações.`,`Glicemia capilar; PA deitado e em pé (hipotensão ortostática: queda ≥ 20/10 mmHg).`,`Hidratação se ortostática/desidratação.`],
ex:['ECG (QTc, Brugada, pré-excitação, BAV, bloqueio bifascicular)','Hemograma (anemia), eletrólitos, glicemia, β-hCG','Troponina se dor torácica; ecocardiograma se sopro ou suspeita estrutural'],
al:['Alto risco: síncope ao esforço ou deitado, palpitação antes, história familiar de morte súbita, cardiopatia estrutural, ECG alterado → internar/monitorizar.'],src:'ESC 2018 Síncope; Canadian Syncope Risk Score.'},

{id:'abdagudo',t:'Dor abdominal aguda',g:'Abordagem inicial',f:['a','l'],kw:'abdome agudo apendicite',
rx:w=>[`Jejum até definição; acesso venoso.`,`Dipirona 1 g EV 6/6h.`,`Analgesia não mascara diagnóstico: se dor intensa, morfina ${cr(0.05*w,0.1*w,1,'mg')} EV (0,05–0,1 mg/kg), titular 2 mg a cada 5–10 min.`,`Ondansetrona 4–8 mg EV se náusea.`,`Escopolamina (butilbrometo) 20 mg EV se cólica.`],
ex:['Hemograma, PCR, função renal, eletrólitos, lipase, função hepática, urina tipo 1','β-hCG em toda mulher em idade fértil','Lactato se suspeita de isquemia mesentérica','USG ou TC conforme hipótese'],
al:['Dor desproporcional ao exame = isquemia mesentérica.','Idoso com "cólica renal" pela 1ª vez: excluir aneurisma de aorta.','Mulher em idade fértil + dor + instabilidade = ectópica rota até prova em contrário.']},

/* ================= VIA AÉREA ================= */
{id:'sri',t:'Sequência rápida de intubação (IOT)',g:'Via aérea',f:['v'],kw:'IOT intubação etomidato cetamina rocurônio succinilcolina',
rx:w=>[
 `Pré-oxigenação 3–5 min: máscara com reservatório + cateter nasal 15 L/min (ou VNI/CNAF); cabeceira 20–30°.`,
 `Otimizar hemodinâmica antes: volume e/ou noradrenalina em bomba já instalada se PAS < 90 ou índice de choque > 0,9.`,
 `Analgesia (opcional, estável): fentanil 1–3 mcg/kg = ${cr(1*w,3*w,0,'mcg')} EV, 3 min antes.${pp('fentanil',[w,3*w])}`,
 `Indução: cetamina 1–2 mg/kg = ${cr(1*w,2*w,0,'mg')} EV (choque: 0,5–1 mg/kg) <b>ou</b> etomidato 0,3 mg/kg = ${c(0.3*w,0,'mg')} EV.${pp('cetamina',[w,2*w])}${pp('etomidato',0.3*w)}`,
 `Bloqueio: rocurônio 1,2 mg/kg = ${c(1.2*w,0,'mg')} EV <b>ou</b> succinilcolina 1,5 mg/kg = ${c(1.5*w,0,'mg')} EV (contraindicada: hipercalemia, rabdomiólise, queimado/TRM/denervação > 72 h, HM).${pp('rocuronio',1.2*w)}${pp('succinil',1.5*w)}`,
 `Confirmar com capnografia; fixar tubo (≈ 21 cm mulher / 23 cm homem na rima).`,
 `Pós-IOT: sedoanalgesia contínua (fentanil + propofol/midazolam), VM protetora: VC 6–8 mL/kg de peso predito.`,
 `Reversão de rocurônio (não intubou/não ventila): sugamadex 16 mg/kg = ${c(16*w,0,'mg')} EV.${pp('sugamadex',16*w)}`],
fix:['Plano A-B-C-D antes de começar: laringoscopia → dispositivo supraglótico → máscara → cricotireoidostomia.','Cetamina × etomidato: mortalidade semelhante em ensaio de 2025; cetamina preferível em broncoespasmo; cautela em SCA/hipertensão grave.','Rocurônio com sugamadex disponível é a opção segura quando há dúvida sobre potássio.'],
al:['Hipotensão pós-IOT é comum: noradrenalina "push-dose"/bomba pronta antes da indução.','Sem curva de capnografia = tubo fora da traqueia até prova em contrário.'],src:'Casey et al., NEJM 2025; DAS 2015; Manual de Via Aérea Difícil.'},

/* ================= CARDIOVASCULAR ================= */
{id:'pcr',t:'PCR e cuidados pós-PCR',g:'Cardiovascular',f:['v'],kw:'parada ACLS FV TV AESP assistolia',
rx:w=>[
 `RCP de alta qualidade: 100–120/min, 5–6 cm, retorno total do tórax, pausas < 10 s; trocar compressor a cada 2 min.`,
 `FV/TV sem pulso: choque bifásico 120–200 J (ou carga máxima do aparelho) → RCP 2 min → checar ritmo.`,
 `Adrenalina 1 mg EV/IO a cada 3–5 min (não chocável: o quanto antes; chocável: após o 2º choque).`,
 `Amiodarona 300 mg EV em bolus após o 3º choque; 2ª dose 150 mg. Alternativa: lidocaína ${cr(1*w,1.5*w,0,'mg')} (1–1,5 mg/kg), depois 0,5–0,75 mg/kg.`,
 `Via aérea avançada quando possível sem interromper compressões; capnografia (EtCO₂ < 10 mmHg após 20 min = mau prognóstico).`,
 `Pós-RCE: PAM ≥ 65, SpO₂ 92–98%, PaCO₂ 35–45; ECG de 12 derivações (supra → hemodinâmica); controle de temperatura 32–37,5 °C, evitando febre por ≥ 72 h; glicemia 140–180.`],
fl:['Iniciar RCP + O₂ + monitor/desfibrilador',{q:'Ritmo chocável?',b:[['Sim — FV/TVSP','Choque','RCP 2 min','Adrenalina após 2º choque','Amiodarona após 3º'],['Não — AESP/assistolia','Adrenalina já','RCP 2 min','Buscar 5H e 5T']]},'A cada 2 min: checar ritmo e pulso',{q:'5H e 5T',b:[['5H','Hipóxia','Hipovolemia','H⁺ (acidose)','Hipo/hipercalemia','Hipotermia'],['5T','Tensão no tórax (pneumotórax)','Tamponamento','Toxinas','Trombose pulmonar','Trombose coronária']]}],
fix:['Bicarbonato não é rotina: só hipercalemia, intoxicação por tricíclico ou acidose grave prévia.','Hipercalemia na PCR: gluconato de cálcio 10% 30 mL EV + bicarbonato.'],src:'AHA 2025 ACLS.'},

{id:'brady',t:'Bradicardia sintomática',g:'Cardiovascular',f:['v','l'],kw:'BAV bloqueio marcapasso atropina',
rx:w=>[
 `Monitorização, acesso, ECG de 12 derivações; tratar hipóxia.`,
 `Atropina 1 mg EV a cada 3–5 min (máx. 3 mg). Pouco eficaz em BAV de alto grau infranodal e transplantado.`,
 `Sem resposta: marcapasso transcutâneo (com analgossedação) <b>ou</b> infusão: dopamina 5–20 mcg/kg/min (400 mg em 250 mL = 1.600 mcg/mL → 5 mcg/kg/min = ${c(mlh(5,w,1600),1,'mL/h')}) <b>ou</b> adrenalina 2–10 mcg/min.`,
 `Acionar cardiologia para marcapasso transvenoso/definitivo.`],
ex:['ECG, K, Mg, Ca, troponina, TSH','Nível de digoxina e revisão de betabloqueador/BCC'],
al:['Hipercalemia, intoxicação por betabloqueador/BCC/digital e IAM inferior são causas tratáveis.','Betabloqueador: glucagon 3–10 mg EV; BCC: cálcio + insulina em alta dose.'],src:'AHA 2025.'},

{id:'taqui',t:'Taquiarritmias com pulso',g:'Cardiovascular',f:['v','l'],kw:'TSV fibrilação flutter TV adenosina cardioversão',
rx:w=>[
 `Instável (hipotensão, choque, dor isquêmica, IC aguda, rebaixamento): cardioversão elétrica sincronizada sob sedação. QRS estreito regular 50–100 J; FA 120–200 J; TV monomórfica 100 J (escalonar).`,
 `QRS estreito regular estável: manobra vagal modificada (Valsalva + elevação das pernas) → adenosina 6 mg EV rápido + flush 20 mL; se falhar, 12 mg.`,
 `FA/flutter com alta resposta estável: metoprolol 5 mg EV em 2 min, repetir a cada 5 min até 15 mg <b>ou</b> diltiazem 0,25 mg/kg = ${c(0.25*w,0,'mg')} EV em 2 min (evitar ambos se FE reduzida/IC descompensada → amiodarona ou deslanosídeo 0,4 mg EV).`,
 `TV monomórfica estável: amiodarona 150 mg em 100 mL SG 5% em 10 min, depois 1 mg/min por 6 h (900 mg em 500 mL SG 5% = 1,8 mg/mL → ${c(60/1.8,0,'mL/h')}) e 0,5 mg/min por 18 h (${c(30/1.8,0,'mL/h')}).`,
 `FA < 48 h e sem trombo, ou anticoagulada ≥ 3 semanas: considerar cardioversão. Anticoagular conforme CHA₂DS₂-VA.`],
ex:['ECG 12 derivações (antes e depois)','K, Mg, TSH, função renal, troponina se dor','Ecocardiograma'],
fl:[{q:'Estável?',b:[['Instável','Cardioversão sincronizada'],['Estável','Analisar QRS e regularidade']]},{q:'QRS',b:[['Estreito regular','Vagal → adenosina'],['Estreito irregular','FA: controle de FC + anticoagulação'],['Largo regular','TV até prova em contrário: amiodarona/CVE'],['Largo irregular','FA pré-excitada: NÃO dar nodal; procainamida/CVE']]}],
al:['FA com pré-excitação (WPW): adenosina, betabloqueador, BCC e digoxina podem precipitar FV.','Torsades: sulfato de magnésio 2 g EV em 10 min.'],src:'AHA 2025; ESC 2024 FA (CHA₂DS₂-VA).'},

{id:'sca',t:'Síndrome coronariana aguda',g:'Cardiovascular',f:['v','l'],kw:'IAM infarto supra trombólise tenecteplase',
rx:w=>[
 `Monitorização, ECG seriado, O₂ só se SpO₂ < 90%.`,
 `AAS 300 mg VO mastigado (depois 100 mg/dia).`,
 `2º antiplaquetário: ticagrelor 180 mg VO (depois 90 mg 12/12h) <b>ou</b> clopidogrel 600 mg VO se ICP (300 mg se trombólise e ≤ 75 anos; 75 mg se > 75 anos).`,
 `Anticoagulação: enoxaparina 1 mg/kg = ${c(w,0,'mg')} SC 12/12h (> 75 anos: 0,75 mg/kg = ${c(0.75*w,0,'mg')} sem bolus; ClCr < 30: 1 mg/kg 1x/dia). Com trombólise e < 75 anos: 30 mg EV em bolus + 1 mg/kg SC.`,
 `Atorvastatina 80 mg VO.`,
 `Nitrato se dor e PAS > 90 (sem IAM de VD nem inibidor de PDE-5 recente): isossorbida 5 mg SL até 3x; persistindo, nitroglicerina EV.`,
 `Supra de ST: ICP primária se porta-balão ≤ 120 min; senão, trombólise em até 30 min — tenecteplase em bolus pelo peso: <span class="calc">${w<60?'30 mg':w<70?'35 mg':w<80?'40 mg':w<90?'45 mg':'50 mg'}</span> para ${fmt(w)} kg (metade da dose se ≥ 75 anos).`,
 `Betabloqueador VO nas primeiras 24 h se sem IC, choque ou BAV (metoprolol 25 mg 12/12h).`],
ex:['ECG em 10 min e seriado (V7–V9, V3R–V4R se inferior)','Troponina ultrassensível 0 h e 1–2 h','Hemograma, coagulograma, função renal, eletrólitos, glicemia, perfil lipídico','Radiografia de tórax; ecocardiograma'],
fl:['ECG em 10 min',{q:'Supra de ST ou equivalente?',b:[['IAMCSST','ICP ≤ 120 min','Senão: trombólise ≤ 30 min','Após trombólise: cateterismo em 2–24 h'],['SCA sem supra','Estratificar (GRACE)','Muito alto risco: CATE < 2 h','Alto risco: CATE < 24 h']]}],
al:['IAM de VD (inferior + hipotensão): volume, sem nitrato.','Dissecção de aorta pode simular IAM inferior: avaliar antes de anticoagular/trombolisar.'],src:'ESC 2023 SCA; ACC/AHA 2025 SCA.'},

{id:'eap',t:'Edema agudo de pulmão / IC descompensada',g:'Cardiovascular',f:['v'],kw:'congestão furosemida VNI nitroglicerina',
rx:w=>[
 `Sentado, O₂; VNI (CPAP 8–10 cmH₂O ou BiPAP) se desconforto ou SpO₂ < 90%.`,
 `Furosemida EV: 40–80 mg (virgem de diurético) ou 1–2,5x a dose oral diária habitual em bolus.`,
 `Nitroglicerina EV se PAS > 110: 50 mg + SG 5% 240 mL = 200 mcg/mL, iniciar 10–20 mcg/min (3–6 mL/h), subir 10–20 mcg/min a cada 3–5 min.`,
 `PAS < 90 com hipoperfusão: ver choque cardiogênico (noradrenalina ± dobutamina).`,
 `Sonda vesical / balanço; meta de diurese > 100–150 mL/h nas primeiras 6 h ou Na urinário > 50–70 mEq/L em 2 h; se insuficiente, dobrar a dose.`],
ex:['ECG, troponina, BNP/NT-proBNP','Gasometria, eletrólitos, função renal, hemograma','Radiografia de tórax; POCUS (linhas B, FE, VCI)','Ecocardiograma'],
fix:['CHAMPIT: Coronária, Hipertensão, Arritmia, Mecânica (valva), Pulmonar (TEP), Infecção, Toxina/abandono → buscar o gatilho.','Morfina não é rotina (pior desfecho).'],src:'ESC 2021/2023 IC.'},

{id:'has',t:'Emergência hipertensiva × elevação sem lesão aguda',g:'Cardiovascular',f:['l','a'],kw:'crise hipertensiva urgência nitroprussiato',
rx:w=>[
 `Confirmar PA (manguito adequado, repetir após repouso).`,
 `Sem lesão aguda de órgão-alvo: NÃO baixar rápido. Tratar dor/ansiedade, retomar/ajustar anti-hipertensivo oral, seguimento em dias. Evitar nifedipino de liberação rápida e captopril sublingual.`,
 `Emergência (lesão aguda): reduzir PAM em até 25% na 1ª hora; depois 160/100 em 2–6 h; normalizar em 24–48 h.`,
 `Nitroprussiato 50 mg + SG 5% 248 mL = 200 mcg/mL, 0,3–2 mcg/kg/min (0,5 mcg/kg/min = ${c(mlh(0.5,w,200),1,'mL/h')}); proteger da luz.`,
 `Alternativas: nitroglicerina (SCA/EAP), esmolol (dissecção), labetalol, hidralazina/sulfato de magnésio (pré-eclâmpsia).`],
tab:{h:['Situação','Meta','Droga preferida'],r:[['Dissecção de aorta','PAS 100–120 e FC < 60 em 20 min','Esmolol → depois nitroprussiato'],['AVC isquêmico com trombólise','< 185/110 antes; < 180/105 por 24 h','Labetalol, nicardipino'],['AVC isquêmico sem trombólise','Tratar só se > 220/120','Reduzir 15% em 24 h'],['AVC hemorrágico','PAS ~140 (evitar < 130)','Labetalol, nicardipino'],['EAP / SCA','Alívio + 25%','Nitroglicerina'],['Pré-eclâmpsia grave','< 160/110','Hidralazina, labetalol + MgSO₄']]},
ex:['ECG, troponina, creatinina, urina tipo 1, hemograma (esquizócitos se microangiopatia)','Fundo de olho; TC de crânio se sintoma neurológico'],src:'Diretriz Brasileira de HAS 2025; ESC 2024.'},

{id:'aorta',t:'Dissecção aguda de aorta',g:'Cardiovascular',f:['v'],kw:'síndrome aórtica',
rx:w=>[
 `Analgesia: morfina 2–4 mg EV ou fentanil 50–100 mcg EV, titular.`,
 `Esmolol: bolus 500 mcg/kg = ${c(0.5*w,0,'mg')} EV em 1 min; infusão 50–300 mcg/kg/min (2.500 mg em 250 mL = 10 mg/mL → 50 mcg/kg/min = ${c(0.05*w*60/10,1,'mL/h')}).`,
 `Meta: FC < 60 e PAS 100–120 em 20 min. Só depois do betabloqueio, nitroprussiato se PA ainda alta.`,
 `Tipo A (aorta ascendente): cirurgia de emergência. Tipo B complicada: endovascular.`],
ex:['Angio-TC de aorta (ou ETE se instável)','ECG, troponina, hemograma, função renal, tipagem e prova cruzada'],
al:['Não anticoagular nem trombolisar sem excluir dissecção na dor torácica com assimetria de pulso ou alargamento de mediastino.']},

{id:'tep',t:'TEP e TVP',g:'Cardiovascular',f:['l','a'],kw:'embolia pulmonar trombose anticoagulação rivaroxabana apixabana',
rx:w=>[
 `Estratificar: Wells/Genebra + PERC/YEARS; risco por choque, PESI/sPESI, VD e troponina.`,
 `Anticoagular já se probabilidade alta (sem contraindicação):`,
 `• Enoxaparina 1 mg/kg = ${c(w,0,'mg')} SC 12/12h (ClCr < 30: 1x/dia), <b>ou</b>`,
 `• Rivaroxabana 15 mg VO 12/12h por 21 dias → 20 mg 1x/dia com refeição, <b>ou</b> apixabana 10 mg VO 12/12h por 7 dias → 5 mg 12/12h.`,
 `Alto risco (choque): alteplase 100 mg EV em 2 h (10 mg em bolus + 90 mg); na PCR, 50 mg em bolus. Contraindicação → embolectomia/cateter.`,
 `Heparina não fracionada (se trombólise provável ou ClCr < 30): 80 UI/kg = ${c(80*w,0,'UI')} bolus + 18 UI/kg/h = ${c(18*w,0,'UI/h')} (100 UI/mL → ${c(0.18*w,1,'mL/h')}), ajuste pelo TTPa.`],
alta:w=>['Rivaroxabana 15 mg — 1 cp VO 12/12h com refeição por 21 dias; depois 20 mg 1x/dia (mínimo 3 meses)','ou Apixabana 5 mg — 2 cp VO 12/12h por 7 dias; depois 1 cp 12/12h'],
ex:['D-dímero (ajustado à idade > 50 anos: idade × 10)','Angio-TC de tórax; USG Doppler de membros','ECG, troponina, BNP, ecocardiograma/POCUS (VD)','Hemograma, coagulograma, creatinina, β-hCG'],
fix:['Hestia/sPESI 0 → candidato a tratamento ambulatorial.','DOAC evitado em SAF triplo-positivo, gestação, ClCr < 15 (< 30 para rivaroxabana/dabigatrana).'],src:'ESC 2019; AHA/ACC 2026 TEP.'},

/* ================= RESPIRATÓRIO ================= */
{id:'asma',t:'Crise de asma',g:'Respiratório',f:['l','a','vd'],kw:'broncoespasmo salbutamol sulfato de magnésio',
rx:w=>[
 `O₂ para SpO₂ 93–95%.`,
 `Salbutamol spray 100 mcg com espaçador: 4–10 jatos a cada 20 min na 1ª hora (ou nebulização salbutamol 2,5–5 mg = 10–20 gotas de 5 mg/mL em 3–5 mL SF).`,
 `Ipratrópio nas crises moderadas/graves: 4–8 jatos (20 mcg) ou 500 mcg nebulizado (40 gotas de 0,25 mg/mL) a cada 20 min, 3 doses.`,
 `Corticoide na 1ª hora: prednisona 40–50 mg VO <b>ou</b> metilprednisolona 40–80 mg EV (se não tolera VO).`,
 `Grave/refratária: sulfato de magnésio 2 g EV em 20 min (MgSO₄ 50% 4 mL + SF 100 mL).`,
 `Falência (silêncio respiratório, confusão, PaCO₂ normal/alta): IOT com cetamina; VM com FR baixa e tempo expiratório longo.`],
alta:w=>['Prednisona 20 mg — 2 cp VO 1x/dia pela manhã por 5 dias','Budesonida + formoterol 200/6 mcg — 1 inalação 12/12h (manutenção) e 1 inalação se falta de ar (resgate; máx. 12/dia)','Retorno com especialista em 1–2 semanas; técnica inalatória revisada'],
ex:['Pico de fluxo antes/depois (se possível)','Gasometria se grave; radiografia só se suspeita de complicação'],
fix:['GINA: SABA isolado não é mais tratamento de manutenção; resgate preferencial com budesonida-formoterol.','Alta se PFE > 60–80% do previsto e SpO₂ > 94% em ar ambiente.'],src:'GINA 2025/2026.'},

{id:'dpoc',t:'Exacerbação de DPOC',g:'Respiratório',f:['l','a'],kw:'enfisema bronquite VNI hipercapnia',
rx:w=>[
 `O₂ com alvo SpO₂ 88–92% (Venturi preferível).`,
 `Salbutamol + ipratrópio (spray com espaçador ou nebulização) a cada 20 min na 1ª hora, depois 4/4–6/6h.`,
 `Prednisona 40 mg VO 1x/dia por 5 dias (ou metilprednisolona 40 mg EV).`,
 `Antibiótico se escarro purulento + mais dispneia/volume, ou se VNI/IOT: amoxicilina-clavulanato 875/125 mg VO 12/12h 5 dias <b>ou</b> azitromicina 500 mg/dia 3 dias. Internado com risco de Pseudomonas: cefepima ou piperacilina-tazobactam.`,
 `VNI se pH < 7,35 e PaCO₂ > 45 mmHg: BiPAP IPAP 12–15 / EPAP 4–5, subir IPAP pela PaCO₂.`],
alta:w=>['Prednisona 20 mg — 2 cp VO 1x/dia por 5 dias (contando os dias já recebidos)','Amoxicilina + clavulanato 875/125 mg — 1 cp VO 12/12h por 5 dias (se indicado)','Manter broncodilatador de longa duração (LAMA/LABA) e salbutamol se necessário'],
ex:['Gasometria arterial','Radiografia de tórax, ECG, hemograma, eletrólitos','BNP/troponina e D-dímero conforme suspeita'],src:'GOLD 2026.'},

{id:'pnx',t:'Pneumotórax',g:'Respiratório',f:['l','a'],kw:'drenagem descompressão',
rx:w=>[`Hipertensivo (choque + MV abolido + desvio): descompressão imediata no 4º–5º EIC linha axilar média (ou 2º EIC LHC), depois drenagem.`,`Primário pequeno e estável: O₂ + observação; aspiração se sintomático.`,`Secundário ou grande/sintomático: drenagem torácica (dreno fino 14 Fr com Seldinger costuma bastar).`,`Analgesia: dipirona 1 g EV + morfina se necessário.`],
ex:['Radiografia de tórax ou POCUS (ausência de deslizamento, ponto pulmonar)','TC se dúvida/doença pulmonar']},

{id:'o2',t:'Oxigenoterapia, CNAF e VNI',g:'Respiratório',f:['v','l'],kw:'cateter nasal alto fluxo ROX venturi',
tab:{h:['Dispositivo','Fluxo','FiO₂ aproximada'],r:[['Cateter nasal','1–6 L/min','24–44% (+4%/L)'],['Máscara simples','5–10 L/min','35–50%'],['Venturi','conforme válvula','24–50% (precisa)'],['Máscara com reservatório','10–15 L/min','60–90%'],['CNAF','30–60 L/min','21–100%'],['VNI','IPAP/EPAP','21–100%']]},
fix:['Alvo SpO₂ 92–96%; 88–92% se risco de hipercapnia.','CNAF: índice ROX ≥ 4,88 em 2–12 h prediz sucesso; < 3,85 → considerar IOT.','VNI tem melhor evidência em DPOC hipercápnico e EAP; em hipoxêmico, cuidado com volume corrente alto (> 9,5 mL/kg) e atraso de IOT (HACOR > 5 após 1 h).']},

/* ================= ALERGIA ================= */
{id:'anafilaxia',t:'Anafilaxia',g:'Alergia',f:['v'],kw:'choque anafilático adrenalina',
rx:w=>[
 `Adrenalina 1 mg/mL IM na face anterolateral da coxa: 0,5 mg no adulto; repetir a cada 5–15 min se necessário.${pp('adrenalina',0.5,'im')}`,
 `Decúbito com pernas elevadas (sentado se dispneia); O₂ alto fluxo.`,
 `Cristaloide 1–2 L rápido (20 mL/kg = ${c(20*w,0,'mL')}) se hipotensão.`,
 `Refratária a 2 doses IM: adrenalina EV contínua 0,05–0,1 mcg/kg/min (6 mg + 94 mL de SF = 60 mcg/mL → 0,05–0,1 mcg/kg/min = ${cr(mlh(0.05,w,60),mlh(0.1,w,60),1,'mL/h')}, igual à UTI).`,
 `Broncoespasmo associado: salbutamol inalatório.`,
 `Usuário de betabloqueador refratário: glucagon 1–5 mg EV em 5 min, depois 5–15 mcg/min.`,
 `Adjuvantes (não substituem adrenalina): anti-histamínico H1 (difenidramina/dexclorfeniramina) e corticoide.`,
 `Observar 6–12 h (risco de reação bifásica).`],
alta:w=>['Adrenalina autoinjetável 0,3 mg — aplicar na coxa se nova reação e procurar emergência (prescrever 2 unidades, se disponível)','Fexofenadina 180 mg — 1 cp VO 1x/dia por 3–5 dias','Prednisona 20 mg — 2 cp VO 1x/dia por 3 dias (opcional)','Encaminhar ao alergista; orientar evitar o gatilho'],
ex:['Triptase sérica entre 30 min e 2 h do início (confirma, não atrasa o tratamento)'],
al:['Nunca adrenalina EV em bolus de 1 mg em paciente com pulso.','Angioedema sem urticária com uso de IECA: mediado por bradicinina, não responde a adrenalina/corticoide.'],src:'WAO 2020; AAAAI/ACAAI 2023.'},

{id:'urticaria',t:'Alergia e urticária (sem anafilaxia)',g:'Pele',f:['vd','a'],kw:'prurido angioedema',
rx:w=>[`Dexclorfeniramina 5 mg EV/IM (ou prometazina 25 mg IM) se prurido intenso.`,`Hidrocortisona 200 mg EV ou prednisona 40 mg VO se extensa.`],
alta:w=>['Fexofenadina 180 mg — 1 cp VO 1x/dia (pode chegar a 2–4x a dose em urticária refratária, com orientação) por 7 dias','ou Loratadina 10 mg — 1 cp VO 1x/dia por 7 dias','Prednisona 20 mg — 2 cp VO 1x/dia por 3–5 dias (se extensa)','Evitar AINE e o gatilho suspeito'],
fix:['Anti-histamínico de 2ª geração é o tratamento de base; 1ª geração dá sedação.']},

/* ================= NEUROLÓGICO ================= */
{id:'ese',t:'Crise convulsiva e estado de mal epiléptico',g:'Neurológico',f:['v'],kw:'convulsão diazepam midazolam levetiracetam fenitoína',
rx:w=>[
 `0–5 min: ABC, decúbito lateral, O₂, glicemia capilar (tiamina 100 mg + glicose 50% 50 mL se hipoglicemia).`,
 `5 min — benzodiazepínico: midazolam 10 mg IM (${w<40?'5 mg se < 40 kg':'≥ 40 kg'}) <b>ou</b> diazepam 0,15–0,2 mg/kg EV = ${cm(0.2*w,10,0,'mg')} (máx. 10 mg/dose) <b>ou</b> lorazepam 4 mg EV. Pode repetir 1 vez em 5 min.${pp('midazolam',10,'im')}${pp('diazepam',Math.min(0.2*w,10))}`,
 `20 min — 2ª linha (escolher uma): levetiracetam 60 mg/kg = ${cm(60*w,4500,0,'mg')} EV em 10 min (máx. 4.500 mg) <b>ou</b> fenitoína 20 mg/kg = ${c(20*w,0,'mg')} EV em SF, máx. 50 mg/min (monitor) <b>ou</b> valproato 40 mg/kg = ${cm(40*w,3000,0,'mg')} EV em 10 min.`,
 `40 min — refratário: IOT + midazolam 0,2 mg/kg = ${c(0.2*w,0,'mg')} em bolus e 0,05–2 mg/kg/h, ou propofol; EEG contínuo. Alternativa: fenobarbital 20 mg/kg = ${c(20*w,0,'mg')} EV a 50–100 mg/min.`],
ex:['Glicemia, Na, Ca, Mg, função renal e hepática, CK, gasometria','Nível sérico de anticonvulsivante','Toxicológico, β-hCG','TC de crânio; LCR se febre/imunossupressão; EEG se não recupera'],
al:['Eclâmpsia: sulfato de magnésio 4–6 g EV em 20 min + 1–2 g/h.','Valproato contraindicado em gestação, hepatopatia e doença mitocondrial.'],src:'ESETT (NEJM 2019); ENLS 5.0; AES 2016.'},

{id:'avci',t:'AVC isquêmico',g:'Neurológico',f:['v'],kw:'trombólise alteplase tenecteplase trombectomia NIHSS',
rx:w=>[
 `Ativar código AVC; hora do último momento visto bem; glicemia capilar; NIHSS; TC sem contraste (± angio-TC).`,
 `Trombólise até 4,5 h (sem contraindicação): tenecteplase 0,25 mg/kg = ${cm(0.25*w,25,1,'mg')} EV em bolus (máx. 25 mg) <b>ou</b> alteplase 0,9 mg/kg = ${cm(0.9*w,90,1,'mg')} (máx. 90 mg): 10% (${c(Math.min(0.9*w,90)*0.1,1,'mg')}) em bolus em 1 min e o restante em 60 min.`,
 `PA < 185/110 antes e < 180/105 nas 24 h seguintes (verificar 15/15 min por 2 h).`,
 `Oclusão de grande vaso: trombectomia até 24 h (seleção por imagem).`,
 `Sem trombólise: AAS 300 mg (após descartar hemorragia); dupla antiagregação 21 dias no AVC menor/AIT alto risco.`,
 `Jejum até avaliar deglutição; cabeceira 0–30°; glicemia 140–180; tratar febre.`],
ex:['TC de crânio sem contraste ± angio-TC','Glicemia, hemograma (plaquetas), TP/INR, TTPa, creatinina, troponina','ECG; não atrasar trombólise esperando exames (exceto glicemia; plaquetas/INR se suspeita de alteração)'],
al:['Antes da trombólise: glicemia (hipoglicemia simula AVC), uso de anticoagulante, cirurgia/sangramento recente.','Angioedema orolingual com alteplase (principalmente com IECA).'],src:'AHA/ASA 2026 AVCi; tenecteplase aprovada pela Anvisa.'},

{id:'meningite',t:'Meningite bacteriana',g:'Neurológico',f:['v','l'],kw:'ceftriaxona dexametasona LCR',
rx:w=>[
 `Hemoculturas e iniciar ATB em até 1 h (não esperar TC/LCR).`,
 `Dexametasona 10 mg EV 6/6h por 4 dias, antes ou junto da 1ª dose do ATB.`,
 `Ceftriaxona 2 g EV 12/12h.`,
 `+ Ampicilina 2 g EV 4/4h se > 50 anos, gestante, etilista ou imunossuprimido (Listeria).`,
 `+ Vancomicina ${c(15*w,0,'mg')}–${c(20*w,0,'mg')} EV 8–12h se suspeita de pneumococo resistente (ou pós-neurocirurgia: vanco + cefepima/meropenem).`,
 `Suspeita de encefalite herpética: aciclovir 10 mg/kg = ${c(10*w,0,'mg')} EV 8/8h.`,
 `Isolamento respiratório por gotículas 24 h (meningococo) e quimioprofilaxia de contactantes íntimos (rifampicina 600 mg 12/12h por 2 dias ou ciprofloxacino 500 mg dose única).`],
ex:['Hemoculturas','TC antes do LCR só se: imunossupressão, déficit focal, papiledema, crise recente, Glasgow < 10','LCR: celularidade, glicose, proteína, Gram, cultura, látex/PCR','Hemograma, PCR, função renal, coagulograma, lactato'],src:'IDSA 2004/2017; ESCMID 2016.'},

{id:'cefaleia',t:'Cefaleias primárias (enxaqueca e tensional)',g:'Dor e locomotor',f:['vd','a'],kw:'enxaqueca migrânea cefaleia',
rx:w=>[`Dipirona 1 g EV <b>+</b> metoclopramida 10 mg EV (ou bromoprida 10 mg).`,`Cetoprofeno 100 mg EV em 100 mL SF (se sem contraindicação a AINE).`,`Dexametasona 10 mg EV reduz recorrência em 72 h na enxaqueca.`,`Sumatriptano 6 mg SC se refratária e sem doença vascular.`,`Ambiente escuro, hidratação.`],
alta:w=>['Naproxeno 500 mg — 1 cp VO 12/12h se dor, por até 3 dias','Dipirona 1 g — 1 cp VO 6/6h se dor','Sumatriptano 50 mg — 1 cp VO no início da crise; pode repetir em 2 h (máx. 200 mg/dia)','Diário de cefaleia; evitar analgésico > 10 dias/mês'],
al:['Sinais de alarme (SNOOP4): sistêmico, neurológico, início súbito "em trovoada", > 50 anos, piora postural, padrão novo/progressivo, papiledema → imagem.']},

{id:'vertigem',t:'Vertigem aguda',g:'Neurológico',f:['vd','a'],kw:'labirintite VPPB HINTS',
rx:w=>[`Dimenidrinato 30 mg EV (diluído) ou 50 mg IM.`,`Metoclopramida 10 mg EV se náusea.`,`VPPB: manobra de Epley (não precisa de remédio).`],
alta:w=>['Dimenidrinato 50 mg — 1 cp VO 6/6h se tontura, por até 3 dias (sedação)','ou Meclizina 25 mg — 1 cp VO 8/8h por até 3 dias','Reabilitação vestibular precoce'],
al:['Síndrome vestibular aguda contínua: HINTS (impulso cefálico normal, nistagmo que muda de direção, skew) sugere AVC de fossa posterior.']},

/* ================= GASTRO ================= */
{id:'hda',t:'Hemorragia digestiva alta',g:'Gastrointestinal',f:['v','l'],kw:'varizes úlcera terlipressina omeprazol',
rx:w=>[
 `2 acessos calibrosos, jejum, cristaloide se instável; transfusão restritiva (alvo Hb 7; 8 se coronariopata).`,
 `Omeprazol 80 mg EV em bolus, depois 40 mg EV 12/12h (ou 8 mg/h).`,
 `Suspeita de varizes (cirrose): terlipressina 2 mg EV 4/4h (1 mg se < 50 kg) por 2–5 dias <b>ou</b> octreotida 50 mcg bolus + 50 mcg/h.`,
 `Cirrótico: ceftriaxona 1 g EV 1x/dia por 7 dias (profilaxia de PBE).`,
 `Eritromicina 250 mg EV 30–120 min antes da EDA (melhora visualização), se disponível.`,
 `EDA em até 12 h (varicosa) ou 24 h (não varicosa); antes se instável após ressuscitação.`],
ex:['Hemograma seriado, tipagem e prova cruzada, TP/INR, plaquetas','Ureia (sobe na HDA), creatinina, função hepática','Glasgow-Blatchford (0–1: alta com EDA ambulatorial)'],
al:['Não usar plasma de rotina para corrigir INR no cirrótico.','Anticoagulado: ver reversão.'],src:'ACG 2021; Baveno VII.'},

{id:'pancreatite',t:'Pancreatite aguda',g:'Gastrointestinal',f:['a','l'],kw:'lipase',
rx:w=>[`Ringer lactato moderado: 1,5 mL/kg/h = ${c(1.5*w,0,'mL/h')} (bolus de 10 mL/kg = ${c(10*w,0,'mL')} só se hipovolemia); reavaliar em 12–24 h, evitar hiper-hidratação.`,`Analgesia: dipirona 1 g EV 6/6h + opioide (morfina 2–4 mg EV ou tramadol) se necessário.`,`Dieta oral precoce assim que tolerar (24–48 h), sem jejum prolongado.`,`Antibiótico só se infecção (necrose infectada, colangite).`,`Biliar com colangite: CPRE em 24 h.`],
ex:['Lipase, hemograma, função renal, eletrólitos, cálcio, triglicerídeos, função hepática, PCR em 48 h','USG de abdome (litíase)','TC só se dúvida diagnóstica ou após 72–96 h se piora'],src:'WATERFALL (NEJM 2022); ACG 2024.'},

{id:'diarreia',t:'Diarreia aguda, náusea e vômitos',g:'Gastro de baixa complexidade',f:['vd','a'],kw:'gastroenterite desidratação SRO',
rx:w=>[`Ondansetrona 8 mg EV (ou 4 mg ODT).`,`Desidratação: SF 0,9% ou RL 20 mL/kg = ${c(20*w,0,'mL')} EV; reavaliar.`,`Escopolamina 20 mg EV se cólica.`],
alta:w=>['Soro de reidratação oral — beber após cada evacuação (adulto: 200–400 mL)','Racecadotrila 100 mg — 1 cp VO 8/8h até parar a diarreia (máx. 7 dias)','Ondansetrona 4 mg — 1 cp sublingual 8/8h se náusea','Se febre alta ou sangue nas fezes: Azitromicina 500 mg — 1 cp VO 1x/dia por 3 dias'],
al:['Loperamida contraindicada se sangue nas fezes ou febre alta.','Idoso/imunossuprimido com diarreia grave, uso recente de ATB: pesquisar C. difficile.']},

{id:'dispepsia',t:'Dispepsia, gastrite e DRGE',g:'Gastro de baixa complexidade',f:['vd','az'],kw:'azia omeprazol',
rx:w=>[`Omeprazol 40 mg EV ou hidróxido de alumínio + magnésio 10 mL VO.`],
alta:w=>['Omeprazol 20 mg — 1 cp VO em jejum, 30 min antes do café, por 4–8 semanas','Hidróxido de alumínio + magnésio — 10 mL VO após refeições se azia','Evitar AINE, álcool, refeição tardia; elevar cabeceira'],
al:['Alarme: > 60 anos, perda de peso, disfagia, anemia, vômitos persistentes, sangramento → EDA.']},

/* ================= METABÓLICO ================= */
{id:'cad',t:'Cetoacidose diabética e estado hiperosmolar',g:'Metabólico e eletrólitos',f:['v','l'],kw:'CAD EHH insulina potássio',
rx:w=>[
 `Hidratação: SF 0,9% ou Ringer lactato 1–1,5 L na 1ª hora (${cr(15*w,20*w,0,'mL')} = 15–20 mL/kg), depois 250–500 mL/h conforme volemia e Na corrigido.`,
 `Potássio ANTES da insulina: K < 3,5 → repor KCl 20–40 mEq/h e adiar insulina; K 3,5–5,0 → 20–30 mEq em cada litro (KCl 19,1% 10 mL = 25 mEq); K > 5,0 → não repor, dosar a cada 2 h.`,
 `Insulina regular EV contínua: 100 UI em 100 mL SF (1 UI/mL) a 0,1 UI/kg/h = ${c(0.1*w,1,'mL/h')} (bolus opcional de ${c(0.1*w,0,'UI')}). Meta de queda da glicemia 50–75 mg/dL/h.`,
 `Glicemia < 250 mg/dL: acrescentar SG 5% (ou 10%) e reduzir insulina para 0,05 UI/kg/h = ${c(0.05*w,1,'mL/h')}; manter glicemia 150–200 (CAD) ou 200–300 (EHH) até resolução.`,
 `Bicarbonato só se pH < 7,0.`,
 `Resolução (CAD): pH ≥ 7,3 ou HCO₃ ≥ 18 e cetonemia < 0,6. Insulina basal SC 1–2 h antes de desligar a bomba.`,
 `Tratar o gatilho (infecção, IAM, abandono, iSGLT2).`],
ex:['Glicemia capilar 1/1h; Na, K, Cl, gasometria venosa 2/2–4/4h','Cetonemia (β-hidroxibutirato) ou cetonúria','Ureia, creatinina, fósforo, Mg, osmolalidade','Hemograma, urina tipo 1, ECG, hemoculturas se febre, β-hCG'],
fix:['Na corrigido = Na + 1,6 × (glicose − 100)/100 (ou 2,4 se glicose > 400).','CAD euglicêmica com iSGLT2: glicose < 250 com acidose e cetose — começar SG junto com a insulina.'],
al:['Insulina com K < 3,5 = risco de arritmia fatal.','EHH: queda de Na/osmolalidade rápida demais → edema cerebral; meta de queda de osm 3–8 mOsm/kg/h.'],src:'Consenso ADA/EASD/JBDS/AACE/DTS 2024.'},

{id:'hipoglic',t:'Hipoglicemia',g:'Metabólico e eletrólitos',f:['v','l'],kw:'glicose',
rx:w=>[`Consciente e deglute: 15–20 g de carboidrato VO, repetir em 15 min.`,`Rebaixado: glicose 50% 50 mL EV (25 g) — ou SG 10% 250 mL; repetir glicemia em 15 min.`,`Sem acesso: glucagon 1 mg IM/SC.`,`Etilista/desnutrido: tiamina 100–300 mg EV.`,`Após correção: SG 10% em manutenção se sulfonilureia ou insulina de ação longa; observar 12–24 h.`],
al:['Hipoglicemia por sulfonilureia é prolongada: octreotida 50–100 mcg SC 8/8h se recorrente.']},

{id:'hiperK',t:'Hipercalemia',g:'Metabólico e eletrólitos',f:['v','l'],kw:'potássio alto gluconato insulina',
rx:w=>[
 `ECG imediato e monitor.`,
 `Proteger o miocárdio (ECG alterado ou K ≥ 6,5): gluconato de cálcio 10% 30 mL EV em 10 min; repetir se ECG não melhorar em 5–10 min.`,
 `Deslocar K para dentro: insulina regular 10 UI EV + glicose 25 g (SG 50% 50 mL ou SG 10% 250 mL); se glicemia < 250, manter SG 10% 50 mL/h por 5 h e checar glicemia (risco de hipoglicemia tardia).`,
 `Salbutamol 10–20 mg nebulizado (40–80 gotas de 5 mg/mL) como adjuvante.`,
 `Bicarbonato de sódio 8,4% 100 mL EV se acidose metabólica.`,
 `Remover: furosemida 40–80 mg EV (se diurese); quelante (patirômer ou ciclossilicato de zircônio; poliestirenossulfonato se não houver); diálise se refratária, LRA oligúrica ou K ≥ 6,5 persistente.`,
 `Suspender IECA/BRA, espironolactona, AINE, suplementos de K, trimetoprima.`],
ex:['ECG, K repetido (excluir pseudo-hipercalemia), gasometria, glicemia, função renal, CK','Glicemia capilar 1/1h por 6 h após insulina'],
fix:['ECG: T apiculada → PR longo/P achatada → QRS largo → onda sinusoidal.','Cálcio não baixa o K; dura 30–60 min.'],src:'UK Kidney Association 2023/2026.'},

{id:'hipoK',t:'Hipocalemia',g:'Metabólico e eletrólitos',f:['l','a'],kw:'potássio baixo KCl',
rx:w=>[
 `K 3,0–3,5 sem sintomas: KCl VO 40–60 mEq/dia (KCl xarope 6% = 0,8 mEq/mL: 15 mL 8/8h ≈ 36 mEq/dia).`,
 `K < 3,0 ou sintomático/ECG alterado: EV. Periférico: KCl 19,1% 10 mL (25 mEq) em SF 500 mL a ≤ 10 mEq/h (≈ 200 mL/h). Central/monitorizado: até 20 mEq/h.`,
 `Corrigir magnésio junto: sulfato de magnésio 50% 4 mL (2 g) em 100 mL SF em 1 h.`,
 `Cada 10 mEq repostos elevam o K em ~0,1 mEq/L (se perda corporal total).`],
alta:w=>['Cloreto de potássio xarope 6% — 15 mL VO 8/8h após refeições, diluído em água, por 5 dias','Retorno com K em 3–5 dias'],
al:['Não usar SG como veículo (insulina reduz K).','Hipocalemia refratária = hipomagnesemia até prova em contrário.']},

{id:'hipoNa',t:'Hiponatremia',g:'Metabólico e eletrólitos',f:['l','a'],kw:'sódio baixo NaCl 3% SIADH',
rx:w=>[
 `Sintomas graves (convulsão, rebaixamento, vômitos): NaCl 3% 150 mL EV em 20 min (ou 2 mL/kg = ${c(2*w,0,'mL')}); repetir até 2–3x até melhora ou +5 mEq/L.`,
 `Preparo NaCl 3%: SF 0,9% 445 mL + NaCl 20% 55 mL (≈ 500 mL).`,
 `Sintomas moderados: NaCl 3% 150 mL uma vez; sem sintomas: tratar a causa.`,
 `Limite de correção: 8–10 mEq/L em 24 h (≤ 8 se alto risco: Na < 120, etilismo, desnutrição, hipocalemia, cirrose).`,
 `Se ultrapassar: SG 5% 3–6 mL/kg ± desmopressina 2 mcg EV para re-baixar.`,
 `Hipovolêmica: SF 0,9%. SIADH: restrição hídrica (< 800 mL/dia), sal/ureia. Hipervolêmica: restrição + diurético.`],
ex:['Na 2/2–4/4h na fase aguda','Osmolalidade sérica e urinária, Na urinário','Glicemia, função renal, K, TSH, cortisol'],
fix:['Primeiro: osmolalidade sérica (excluir pseudo e hiperglicemia). Depois: Osm urinária (< 100 = polidipsia/baixo soluto). Depois: Na urinário e volemia.'],src:'ESE 2014; SALSA (2021).'},

{id:'hiperNa',t:'Hipernatremia',g:'Metabólico e eletrólitos',f:['a'],kw:'sódio alto água livre',
rx:w=>[`Déficit de água livre = 0,5 × peso × (Na/140 − 1) (ver calculadora).`,`Reposição com SG 5% EV ou água VO/SNE; crônica: queda ≤ 10 mEq/L em 24 h; aguda (< 48 h): pode corrigir mais rápido.`,`Hipovolêmico instável: primeiro SF 0,9%.`],ex:['Na 4/4–6/6h, osmolalidade urinária, glicemia'],al:['Diabetes insipidus central: desmopressina.']},

{id:'tireo',t:'Crise tireotóxica e insuficiência adrenal',g:'Metabólico e eletrólitos',f:['v'],kw:'tempestade tireoidiana adrenal hidrocortisona',
rx:w=>[`<b>Crise tireotóxica:</b> propranolol 60–80 mg VO 4/4h; propiltiouracil 500–1.000 mg ataque, depois 250 mg 4/4h; após 1 h, iodo (lugol 10 gotas 8/8h); hidrocortisona 100 mg EV 8/8h; resfriamento.`,`<b>Insuficiência adrenal aguda:</b> hidrocortisona 100 mg EV em bolus, depois 50 mg 6/6h (ou 200 mg/24 h contínuo); SF 0,9% 1 L rápido; corrigir glicemia. Colher cortisol/ACTH antes se não atrasar.`],
al:['Suspeitar de adrenal no choque refratário de usuário crônico de corticoide.']},

/* ================= INFECÇÕES GRAVES ================= */
{id:'sepse',t:'Sepse e choque séptico',g:'Infecções graves',f:['v','l'],kw:'SOFA lactato antibiótico hemocultura',
rx:w=>[
 `Hemoculturas (2 pares) + culturas do foco e antibiótico na 1ª hora (choque ou probabilidade alta); se possível sepse sem choque, até 3 h após avaliação.`,
 `Cristaloide balanceado 30 mL/kg = ${c(30*w,0,'mL')} nas 3 primeiras horas se hipotensão ou lactato ≥ 4, reavaliando responsividade.`,
 `Noradrenalina para PAM ≥ 65: 64 mcg/mL → 0,1 mcg/kg/min = ${c(mlh(0.1,w,64),1,'mL/h')}. Vasopressina 0,03 UI/min quando nora ≥ 0,25 mcg/kg/min.`,
 `Hidrocortisona 50 mg EV 6/6h se vasopressor ≥ 0,25 mcg/kg/min por ≥ 4 h.`,
 `Controle do foco em até 6–12 h (drenagem, retirada de cateter).`,
 `Lactato de controle em 2–4 h.`],
html:w=>table({h:['Foco','Comunitário','Hospitalar/risco de MR'],r:[['Pulmão','Ceftriaxona 2 g/dia + azitromicina 500 mg/dia','Cefepima 2 g 8/8h ou pip-tazo 4,5 g 6/6h ± vancomicina'],['Urina','Ceftriaxona 2 g/dia','Pip-tazo; carbapenêmico se ESBL prévio'],['Abdome','Ceftriaxona + metronidazol 500 mg 8/8h','Pip-tazo ou meropenem'],['Pele/partes moles','Cefazolina 2 g 8/8h; necrosante: + clindamicina','Vancomicina + pip-tazo + clindamicina'],['Sem foco','Ceftriaxona ± vanco','Meropenem/pip-tazo + vancomicina']]}),
ex:['Hemoculturas, culturas do foco, lactato','Gasometria, hemograma, função renal e hepática, bilirrubinas, coagulograma','Imagem dirigida ao foco'],
fix:['SOFA ≥ 2 pontos = disfunção orgânica (sepse). Choque séptico: vasopressor para PAM ≥ 65 + lactato > 2 apesar de volume.','qSOFA não é ferramenta de triagem isolada.'],src:'Surviving Sepsis Campaign 2021/2026.'},

{id:'neutropenia',t:'Neutropenia febril',g:'Infecções graves',f:['l'],kw:'quimioterapia cefepima MASCC',
rx:w=>[`Hemoculturas (periférica + cateter) e antibiótico em até 1 h.`,`Cefepima 2 g EV 8/8h <b>ou</b> piperacilina-tazobactam 4,5 g EV 6/6h (meropenem 1 g 8/8h se ESBL prévio/instável).`,`+ Vancomicina se instabilidade, infecção de cateter/pele, pneumonia, MRSA colonizado, mucosite grave.`,`MASCC ≥ 21 e boa adesão: amoxicilina-clavulanato 875/125 12/12h + ciprofloxacino 500 mg 12/12h ambulatorial.`],
ex:['Hemograma com diferencial, função renal e hepática, lactato','Hemoculturas, urocultura, radiografia de tórax']},

{id:'pele',t:'Celulite, erisipela, abscesso e fasceíte',g:'Infecções graves',f:['a','l'],kw:'cefalexina oxacilina drenagem',
rx:w=>[`Elevação do membro; demarcar a borda.`,`Internação (sistêmico/extensa): cefazolina 2 g EV 8/8h <b>ou</b> oxacilina 2 g EV 4/4h; erisipela pura: penicilina cristalina 2–4 milhões UI 4/4h.`,`Suspeita de MRSA (abscesso recorrente, purulenta grave): + vancomicina ${c(15*w,0,'mg')}–${c(20*w,0,'mg')} EV 12/12h.`,`Abscesso: drenagem é o tratamento principal.`,`Fasceíte necrosante (dor desproporcional, crepitação, bolhas, choque): cirurgia de emergência + vancomicina + piperacilina-tazobactam + clindamicina 900 mg 8/8h.`],
alta:w=>['Cefalexina 500 mg — 1 cp VO 6/6h por 5–7 dias','ou (erisipela) Amoxicilina 500 mg — 1 cp VO 8/8h por 5–7 dias','Abscesso drenado com suspeita de MRSA: Sulfametoxazol + trimetoprima 800/160 mg — 1 cp VO 12/12h por 5–7 dias','Repouso com membro elevado; tratar tinea interdigital'],
src:'IDSA 2014.'},

{id:'dengue',t:'Dengue, chikungunya e febre amarela',g:'Infecções graves',f:['vd','a','v'],kw:'arbovirose hidratação grupo A B C D',
rx:w=>[
 `Grupo A (sem alarme, sem comorbidade): hidratação oral 60 mL/kg/dia = ${c(60*w,0,'mL/dia')} (1/3 SRO); paracetamol ou dipirona.`,
 `Grupo B (sangramento de pele induzido ou comorbidade/risco): mesmo plano + hemograma; observar até resultado.`,
 `Grupo C (sinal de alarme): SF 0,9% ou RL 10 mL/kg = ${c(10*w,0,'mL')} na 1ª hora; reavaliar; repetir até 3x; manutenção depois. Internar.`,
 `Grupo D (choque/hemorragia grave/disfunção): SF 20 mL/kg = ${c(20*w,0,'mL')} em 20 min, repetir até 3x; UTI.`],
alta:w=>['Soro de reidratação oral e líquidos: '+c(60*w,0,'mL')+' por dia (1/3 de soro)','Dipirona 1 g — 1 cp VO 6/6h se febre ou dor','NÃO usar AAS nem anti-inflamatório','Retornar imediatamente se dor abdominal intensa, vômitos persistentes, sangramento, tontura ao levantar, sonolência','Reavaliação no dia da defervescência (fase crítica)'],
ex:['Hemograma (hematócrito e plaquetas)','NS1 (até 5º dia) ou sorologia IgM (após 6º dia)','Grupos C/D: albumina, TGO/TGP, função renal, gasometria'],
fix:['Sinais de alarme: dor abdominal intensa, vômitos persistentes, acúmulo de líquido, hipotensão postural, hepatomegalia > 2 cm, sangramento de mucosa, letargia, aumento progressivo do hematócrito.'],src:'Ministério da Saúde — manejo clínico da dengue 2024.'},

/* ================= RIM E URINÁRIO ================= */
{id:'pielo',t:'Pielonefrite e ITU complicada',g:'Rim e vias urinárias',f:['a','vd'],kw:'infecção urinária ceftriaxona ciprofloxacino',
rx:w=>[`Ceftriaxona 1 g EV (dose no PS, 1x/dia se internar).`,`Dipirona 1 g EV; hidratação.`,`Sepse/ESBL prévio: carbapenêmico (ertapenem 1 g/dia ou meropenem).`,`Obstrução (cálculo + infecção): desobstrução urgente (duplo J/nefrostomia).`],
alta:w=>['Ciprofloxacino 500 mg — 1 cp VO 12/12h por 7 dias (se resistência local < 10%)','ou Ceftriaxona 1 g IM 1x/dia + troca conforme urocultura','ou Sulfametoxazol + trimetoprima 800/160 mg — 1 cp 12/12h por 14 dias (só se sensível)','Dipirona 1 g — 1 cp 6/6h se dor/febre; retorno se não melhorar em 48–72 h'],
ex:['Urina tipo 1 e urocultura antes do ATB','Hemograma, creatinina, PCR','USG de vias urinárias se grave, obstrução suspeita ou sem melhora em 72 h; β-hCG'],src:'IDSA/ESCMID; EAU 2025.'},

{id:'cistite',t:'Cistite não complicada',g:'Urinário e IST',f:['vd'],kw:'ITU baixa disúria',
alta:w=>['Nitrofurantoína 100 mg — 1 cp VO 6/6h por 5 dias (evitar se ClCr < 30)','ou Fosfomicina trometamol 3 g — 1 envelope VO em dose única, à noite após esvaziar a bexiga','ou Sulfametoxazol + trimetoprima 800/160 mg — 1 cp 12/12h por 3 dias (se resistência local < 20%)','Fenazopiridina 200 mg — 1 cp 8/8h por até 2 dias se disúria intensa'],
fix:['Urocultura dispensável na mulher jovem não grávida com quadro típico.','Bacteriúria assintomática: não tratar (exceto gestante e antes de procedimento urológico).']},

{id:'colica',t:'Cólica renal',g:'Rim e vias urinárias',f:['a','vd'],kw:'cálculo nefrolitíase tansulosina',
rx:w=>[`Cetoprofeno 100 mg EV em 100 mL SF (ou diclofenaco 75 mg IM) — AINE é 1ª linha se ClCr > 60.`,`Dipirona 1 g EV.`,`Refratária: morfina 2–4 mg EV (titular) ou tramadol 100 mg EV lento.`,`Ondansetrona 4–8 mg EV se náusea.`],
alta:w=>['Cetoprofeno 100 mg (ou Ibuprofeno 600 mg) — 1 cp VO 12/12h (8/8h) se dor, por até 5 dias','Dipirona 1 g — 1 cp VO 6/6h se dor','Tansulosina 0,4 mg — 1 cp VO 1x/dia por até 4 semanas (cálculo distal 5–10 mm)','Hidratação; coar a urina; retorno se febre ou dor incontrolável'],
ex:['Urina tipo 1, creatinina, hemograma','TC de baixa dose (ou USG em gestante/jovem)'],
al:['Febre + obstrução = urgência urológica.','Idoso com 1º episódio: excluir aneurisma de aorta.']},

{id:'lra',t:'Lesão renal aguda no PS',g:'Rim e vias urinárias',f:['l','a'],kw:'creatinina oligúria KDIGO',
rx:w=>[`Avaliar volemia: hipovolêmico → cristaloide 500 mL e reavaliar; congesto → diurético.`,`Suspender nefrotóxicos (AINE, contraste, aminoglicosídeo) e ajustar doses pela função renal.`,`Sonda se suspeita de obstrução baixa; USG.`,`Indicações de diálise (AEIOU): acidose grave, eletrólito (K refratário), intoxicação dialisável, overload refratário, uremia (pericardite, encefalopatia).`],
ex:['Creatinina, ureia, K, gasometria, urina tipo 1, Na e creatinina urinários (FeNa), CK','USG de rins e vias urinárias']},

/* ================= PSIQUIATRIA E ÁLCOOL ================= */
{id:'agitacao',t:'Agitação psicomotora',g:'Psiquiatria e álcool',f:['l'],kw:'contenção haloperidol midazolam',
rx:w=>[`Abordagem verbal primeiro; excluir causa orgânica (glicemia, hipóxia, intoxicação, delirium).`,`Haloperidol 5 mg IM + midazolam 5 mg IM (ou prometazina 50 mg IM no lugar do midazolam).`,`Alternativa: olanzapina 10 mg IM (não associar benzodiazepínico IM/EV na 1ª hora).`,`Grave/perigoso: cetamina 4–5 mg/kg = ${c(4*w,0,'mg')} IM (monitorizar).`,`Contenção mecânica só se necessário, com reavaliação a cada 15–30 min.`],
ex:['Glicemia, SpO₂, sinais vitais, ECG (QTc com antipsicótico)','Toxicológico e etanol conforme história'],
al:['Idoso com delirium: haloperidol 0,5–1 mg; evitar benzodiazepínico (exceto abstinência).']},

{id:'alcool',t:'Abstinência alcoólica e Wernicke',g:'Psiquiatria e álcool',f:['l','a'],kw:'CIWA diazepam tiamina delirium tremens',
rx:w=>[`Tiamina 100–300 mg EV/dia antes da glicose; suspeita de Wernicke: 500 mg EV 8/8h por 3 dias.`,`Diazepam 10–20 mg VO a cada 1 h se CIWA-Ar ≥ 10 (sintoma-guiado); grave: 10 mg EV a cada 5–10 min até sedação leve.`,`Hepatopata grave/idoso: lorazepam 2–4 mg VO.`,`Refratário a benzodiazepínico (> 200 mg diazepam): fenobarbital ou dexmedetomidina na UTI.`,`Hidratação, glicose, repor Mg, K e fosfato.`],
ex:['Glicemia, eletrólitos (Mg, P, K), função hepática, hemograma','TC de crânio se trauma/déficit focal'],
fix:['Delirium tremens: 48–96 h após a última dose; mortalidade alta sem tratamento.']},

/* ================= ANALGESIA ================= */
{id:'analgesia',t:'Analgesia no PS',g:'Analgesia',f:['a','vd'],kw:'dor dipirona morfina tramadol cetamina',
rx:w=>[
 `Leve: dipirona 1 g EV/VO 6/6h <b>ou</b> paracetamol 1 g VO/EV 6/6h (máx. 4 g/dia; 2–3 g se hepatopata/etilista).`,
 `Moderada: + AINE (cetoprofeno 100 mg EV, ibuprofeno 400–600 mg VO) se sem contraindicação; + tramadol 50–100 mg EV/VO 6/6h.`,
 `Intensa: morfina 0,05–0,1 mg/kg = ${cr(0.05*w,0.1*w,1,'mg')} EV, titular 2–3 mg a cada 5–10 min; idoso: metade.`,
 `Cetamina analgésica 0,1–0,3 mg/kg = ${cr(0.1*w,0.3*w,0,'mg')} EV em 10–15 min (poupa opioide).`,
 `Bloqueios guiados por USG (fratura de fêmur: fascia ilíaca).`,
 `Depressão respiratória: naloxona 0,04–0,4 mg EV.`],
fix:['Opioide + antiemético + laxante se uso por mais de 2–3 dias.','Evitar AINE: ClCr < 60, IC, sangramento, gestação 3º tri, uso de anticoagulante.']},

{id:'sedproc',t:'Sedação e analgesia para procedimento',g:'Analgesia',f:['a'],kw:'cetamina propofol cardioversão redução',
rx:w=>[`Jejum quando possível; monitor, capnografia, O₂, material de via aérea.`,`Cetamina 1–1,5 mg/kg = ${cr(1*w,1.5*w,0,'mg')} EV em 30–60 s.${pp('cetamina',[w,1.5*w])}`,`Propofol 0,5–1 mg/kg = ${cr(0.5*w,1*w,0,'mg')} EV, doses adicionais de 0,25–0,5 mg/kg.${pp('propofol',[0.5*w,w])}`,`"Ketofol": cetamina 0,5 mg/kg + propofol 0,5 mg/kg.`,`Fentanil 1 mcg/kg = ${c(w,0,'mcg')} + midazolam 0,02–0,05 mg/kg = ${cr(0.02*w,0.05*w,1,'mg')} (alternativa).${pp('fentanil',w)}${pp('midazolam',[0.02*w,0.05*w])}`],
al:['Etomidato para cardioversão em instável (pouca hipotensão), mas sem analgesia.']},

/* ================= BAIXA COMPLEXIDADE ================= */
{id:'pac',t:'Pneumonia adquirida na comunidade (ambulatorial)',g:'Vias aéreas e ORL',f:['vd','a'],kw:'PAC CURB-65 amoxicilina',
rx:w=>[`CURB-65 0–1 sem hipoxemia: tratar em casa. 2: considerar internação curta. ≥ 3: internar (UTI se critérios ATS/IDSA).`,`Internado: ceftriaxona 1–2 g EV/dia + azitromicina 500 mg/dia (ou levofloxacino 750 mg/dia).`],
alta:w=>['Sem comorbidade: Amoxicilina 500 mg — 2 cp (1 g) VO 8/8h por 5 dias','ou Azitromicina 500 mg — 1 cp VO 1x/dia por 3 dias (se alergia a penicilina)','Com comorbidade: Amoxicilina + clavulanato 875/125 mg — 1 cp 12/12h por 5 dias + Azitromicina 500 mg — 1 cp/dia por 3 dias','ou Levofloxacino 750 mg — 1 cp VO 1x/dia por 5 dias','Dipirona 1 g — 1 cp 6/6h se febre; retorno em 48–72 h se não melhorar'],
ex:['Radiografia de tórax','Internados: hemograma, ureia, creatinina, eletrólitos, PCR, gasometria, hemoculturas se grave, antígeno urinário de pneumococo/Legionella se grave'],src:'ATS/IDSA 2019; ATS 2025 (corticoide na PAC grave).'},

{id:'faringite',t:'Faringoamigdalite aguda',g:'Vias aéreas e ORL',f:['vd'],kw:'amigdalite estreptococo Centor benzatina',
alta:w=>['Benzilpenicilina benzatina 1.200.000 UI — IM dose única','ou Amoxicilina 500 mg — 1 cp VO 8/8h por 10 dias','Alergia: Azitromicina 500 mg — 1 cp VO 1x/dia por 5 dias','Ibuprofeno 400 mg — 1 cp 8/8h se dor por 3 dias; dipirona 1 g 6/6h'],
fix:['Centor/McIsaac ≤ 1: viral provável, sem antibiótico. 2–3: teste rápido. ≥ 4: tratar ou testar.','Conjuntivite, coriza, rouquidão e tosse sugerem vírus.'],
al:['Trismo, voz "de batata quente", desvio da úvula: abscesso periamigdaliano.']},

{id:'sinusite',t:'Resfriado, síndrome gripal e rinossinusite',g:'Vias aéreas e ORL',f:['vd','az'],kw:'IVAS gripe influenza oseltamivir',
alta:w=>['Lavagem nasal com soro fisiológico 0,9% — 10–20 mL em cada narina 4x/dia','Dipirona 1 g — 1 cp 6/6h ou Paracetamol 750 mg — 1 cp 6/6h se febre/dor','Rinossinusite bacteriana (> 10 dias, piora bifásica ou febre ≥ 39 °C + secreção purulenta 3 dias): Amoxicilina 500 mg — 1 cp 8/8h por 5–7 dias (ou amoxicilina + clavulanato 875/125 mg 12/12h)','Influenza com risco (idoso, gestante, comorbidade) ou grave: Oseltamivir 75 mg — 1 cp VO 12/12h por 5 dias, idealmente em até 48 h'],
fix:['Antibiótico não encurta resfriado.']},

{id:'lombalgia',t:'Lombalgia e dor muscular',g:'Dor e locomotor',f:['vd'],kw:'lombociatalgia',
rx:w=>[`Dipirona 1 g EV + cetoprofeno 100 mg EV (ou diclofenaco 75 mg IM).`],
alta:w=>['Ibuprofeno 600 mg — 1 cp VO 8/8h por 5 dias (ou Naproxeno 500 mg 12/12h)','Dipirona 1 g — 1 cp 6/6h se dor','Ciclobenzaprina 5 mg — 1 cp VO à noite por 5–7 dias','Calor local; manter-se ativo; evitar repouso no leito'],
al:['Red flags: febre, perda de peso, câncer, trauma, > 50 anos com 1º episódio, déficit neurológico, retenção urinária/anestesia em sela (cauda equina).']},

{id:'gota',t:'Crise de gota',g:'Dor e locomotor',f:['vd'],kw:'artrite colchicina',
alta:w=>['Colchicina 0,5 mg — 2 cp no início, 1 cp após 1 h; depois 1 cp 12/12h até melhorar (ajustar se ClCr < 30)','ou Naproxeno 500 mg — 1 cp 12/12h por 5–7 dias','ou Prednisona 20 mg — 2 cp/dia por 5 dias (se AINE/colchicina contraindicados)','Não suspender alopurinol se já usa; iniciar redutor de urato após a crise se indicado'],
al:['Monoartrite febril: puncionar — artrite séptica não pode passar.']},

{id:'zoster',t:'Herpes-zóster',g:'Pele',f:['vd'],kw:'cobreiro valaciclovir',
alta:w=>['Valaciclovir 500 mg — 2 cp (1 g) VO 8/8h por 7 dias (iniciar em até 72 h)','ou Aciclovir 400 mg — 2 cp (800 mg) VO 5x/dia por 7 dias','Dipirona 1 g 6/6h; se dor neuropática: Gabapentina 300 mg — 1 cp à noite, subir conforme dor','Compressas frias; não romper vesículas'],
al:['Zóster oftálmico (ponta do nariz – Hutchinson): oftalmologia.','Disseminado/imunossuprimido: aciclovir EV 10 mg/kg 8/8h.']},

{id:'escabiose',t:'Escabiose, pediculose e larva migrans',g:'Pele',f:['vd','az'],kw:'sarna piolho ivermectina permetrina',
alta:w=>[`Ivermectina 6 mg — ${c(Math.round(0.2*w/6*2)/2,1,'cp')} VO dose única (200 mcg/kg), repetir em 7–14 dias (escabiose). Larva migrans: dose única.`,'ou Permetrina 5% loção — aplicar do pescoço aos pés à noite, enxaguar após 8–14 h; repetir em 7 dias','Tratar contactantes; lavar roupas e roupa de cama em água quente','Pediculose: Permetrina 1% loção no couro cabeludo por 10 min, repetir em 7–10 dias + pente fino'],
fix:['Ivermectina: tomar em jejum; evitar < 15 kg e gestante.']},

{id:'conjuntivite',t:'Conjuntivite e olho vermelho',g:'Olho',f:['vd','az'],kw:'colírio',
alta:w=>['Viral: compressas frias + lágrima artificial 1 gota 4x/dia; higiene das mãos','Bacteriana: Tobramicina colírio 0,3% — 1 gota 4/4h por 7 dias (ou moxifloxacino 0,5% 1 gota 8/8h)','Alérgica: Cetotifeno colírio — 1 gota 12/12h'],
al:['Dor intensa, baixa visual, fotofobia, pupila irregular, halos: glaucoma agudo, ceratite, uveíte → oftalmologia.','Usuário de lente de contato: cobrir Pseudomonas (fluoroquinolona).']},

{id:'ferimento',t:'Ferimentos, mordeduras, raiva e tétano',g:'Pele',f:['vd','a'],kw:'sutura profilaxia antitetânica raiva',
rx:w=>[`Lavagem abundante com SF; anestesia local (lidocaína 1% máx. 4,5 mg/kg = ${c(4.5*w,0,'mg')} = ${c(0.45*w,1,'mL')}; com vasoconstritor 7 mg/kg = ${c(0.7*w,1,'mL')}).`,`Mordedura (cão/gato/humano): amoxicilina-clavulanato 875/125 mg 12/12h por 3–5 dias como profilaxia (mão, face, imunossuprimido, gato, ferida profunda).`,`Raiva: conforme animal e tipo de ferimento (ver calculadora de profilaxia da raiva).`],
tab:{h:['História vacinal (tétano)','Ferimento limpo/superficial','Outros ferimentos'],r:[['Incerta ou < 3 doses','Vacina','Vacina + imunoglobulina'],['≥ 3 doses, última < 5 anos','Nada','Nada'],['≥ 3 doses, última 5–10 anos','Nada','Vacina (reforço)'],['≥ 3 doses, última > 10 anos','Vacina (reforço)','Vacina (reforço)']]},
fix:['Imunoglobulina antitetânica 250 UI IM (ou soro antitetânico 5.000 UI) em local diferente da vacina.']},

{id:'queimadura',t:'Queimadura pequena',g:'Pele',f:['vd','a'],kw:'queimado',
alta:w=>['Limpar com água/soro; não romper bolhas íntegras','Sulfadiazina de prata 1% — aplicar camada fina 1x/dia com curativo (exceto face)','Dipirona 1 g 6/6h ou Ibuprofeno 400 mg 8/8h se dor','Atualizar tétano'],
al:['Encaminhar a centro de queimados: > 10% SCQ (adulto), face, mãos, pés, genitais, articulações, elétrica/química, circunferencial, inalação.']}
];
