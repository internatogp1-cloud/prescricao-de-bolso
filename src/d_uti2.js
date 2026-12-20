/* ================= UTI — revisão completa (sobrescreve e acrescenta temas) ================= */
(function(){
const f=id=>UTI.find(t=>t.id==id);let t;
const ml=(dose,w,conc)=>dose*w*60/conc; // mcg/kg/min → mL/h

/* ---- A prescrição na UTI ---- */
t=f('diaria');
t.rx=w=>['<b>F</b>eeding: dieta enteral em 24–48 h se PAM estável (nora &lt; 0,3 e caindo); começar trófica 10–20 mL/h e progredir em 3–5 dias para 25 kcal/kg e 1,3 g/kg de proteína.',
 '<b>A</b>nalgesia primeiro: BPS ≤ 5 ou CPOT ≤ 2. Fentanil 25–100 mcg/h.',
 '<b>S</b>edação leve: RASS 0 a −2 (−4/−5 só se SDRA grave com BNM, HIC, estado de mal). Despertar diário. Preferir propofol ou dexmedetomidina a benzodiazepínico.',
 `<b>T</b>romboprofilaxia: enoxaparina 40 mg SC 1x/dia (ClCr &lt; 30: HNF 5.000 UI SC 8/8h); sangrando: compressão pneumática.`,
 '<b>H</b>ead: cabeceira 30–45°.',
 '<b>U</b>lcer: pantoprazol 40 mg EV/VO 1x/dia só se VM &gt; 48 h, coagulopatia, choque, TCE/queimado ou HDA prévia. Suspender quando sair do risco.',
 '<b>G</b>licemia 140–180 (insulina EV se &gt; 180 duas vezes).',
 '<b>S</b>pontaneous breathing trial: TRE todo dia se critérios.',
 '<b>B</b>owel: evacuação a cada 72 h (lactulose 20 mL 8/8h; bisacodil); diarreia → suspender procinético/laxante, pesquisar C. difficile.',
 '<b>I</b>ndwelling: rever diariamente CVC, PAI, SVD, tubos — retirar o que não for necessário.',
 '<b>D</b>e-escalonar ATB: dia do ATB (D?/7), culturas, procalcitonina; parar quando possível.',
 'Balanço hídrico: após a ressuscitação, mirar neutro/negativo (furosemida 20–40 mg EV se congesto e estável).'];
t.blocks=[['Prescrição de UTI (modelo)',w=>H(`1) DIETA ENTERAL [FÓRMULA] VIA SNE EM BIC A §die§ ML/H (TRÓFICA) — PROGREDIR 10-20 ML/H A CADA 12 H ATÉ META (§meta§ KCAL/DIA)
2) SF 0,9% 500 ML EV PARA MANTER ACESSO / ACM
3) [ANTIMICROBIANO — DX/7]
4) FENTANIL 50 MCG/ML 50 ML + SF 0,9% 50 ML (25 MCG/ML), EV, EM BIC, 2-4 ML/H, ACM (ALVO BPS ≤ 5)
5) PROPOFOL 1% PURO (10 MG/ML), EV, EM BIC, §prop§ ML/H (0,5-3 MG/KG/H), ACM (ALVO RASS 0 A -2) — OU DEXMEDETOMIDINA
6) NORADRENALINA 4 MG/4 ML - 4 AMP + 234 ML SG 5% (64 MCG/ML), EV, EM BIC, ACM (ALVO PAM ≥ 65)
7) PANTOPRAZOL 40 MG EV 1X/DIA (SE INDICAÇÃO)
8) ENOXAPARINA 40 MG SC 1X/DIA (ClCr < 30: HEPARINA 5.000 UI SC 8/8H)
9) INSULINA REGULAR CONFORME PROTOCOLO (ALVO 140-180)
10) DIPIRONA 1 G EV 6/6H SE TAX ≥ 37,8 OU DOR
11) ONDANSETRONA 8 MG EV 8/8H SE NÁUSEAS
12) CLOREXIDINA 0,12% 15 ML HIGIENE ORAL 12/12H
13) CABECEIRA 30-45° | DESPERTAR DIÁRIO | TRE SE CRITÉRIOS | MUDANÇA DE DECÚBITO 2/2H
14) GLICEMIA CAPILAR 4/4H | BALANÇO HÍDRICO 6/6H | SSVV 1/1H
15) FISIOTERAPIA RESPIRATÓRIA E MOTORA`,{die:c(Math.max(10,Math.round(w/5)),0),meta:c(25*w,0),prop:cr(0.05*w,0.3*w,1,'')})]];

t=f('abcdef');t.t='Analgesia, sedação e delirium (ABCDEF)';
t.rx=w=>['<b>A — Dor:</b> avaliar a cada 4 h (BPS em IOT: alvo ≤ 5; CPOT ≤ 2). Analgesia multimodal: dipirona 1 g 6/6h + fentanil contínuo 25–100 mcg/h; bolus 25–50 mcg antes de procedimentos.',
 '<b>B — Despertar + TRE diários:</b> suspender sedativo pela manhã; se acorda sem agitação, fazer TRE. Se agitar, reiniciar com metade da dose.',
 `<b>C — Sedativo:</b> propofol 0,3–3 mg/kg/h (10 mg/mL: ${cr(0.03*w,0.3*w,1,'mL/h')}) ou dexmedetomidina 0,2–1,4 mcg/kg/h (4 mcg/mL: ${cr(0.05*w,0.35*w,1,'mL/h')}). Midazolam só se: estado de mal, abstinência alcoólica, sedação profunda prolongada ou falta de alternativa.`,
 '<b>D — Delirium:</b> CAM-ICU 12/12h. Prevenir: reorientar, óculos/aparelho auditivo, sono à noite (luz e ruído), mobilizar, tirar contenção, evitar benzodiazepínico e anticolinérgico, tratar dor, retenção, constipação, hipóxia, infecção, distúrbio eletrolítico.',
 'Delirium hiperativo com risco: haloperidol 2,5–5 mg EV/IM (máx. 20 mg/dia; ECG — QTc &lt; 500) ou quetiapina 25–50 mg 12/12h por sonda; dexmedetomidina se impede extubação. Abstinência alcoólica: benzodiazepínico + tiamina.',
 '<b>E — Mobilização precoce</b> diária conforme estabilidade (sentar no leito → poltrona → ortostatismo).',
 '<b>F — Família:</b> visita ampliada, informar diariamente.'],
t.tab={h:['RASS','Descrição'],r:[['+4','Combativo'],['+3','Muito agitado, puxa tubos'],['+2','Agitado, briga com o ventilador'],['+1','Inquieto'],['0','Alerta e calmo'],['−1','Sonolento, abre o olho &gt; 10 s à voz'],['−2','Sedação leve, &lt; 10 s à voz'],['−3','Moderada, movimento à voz sem contato visual'],['−4','Profunda, só responde ao toque/dor'],['−5','Sem resposta']]};

/* ---- Ventilação ---- */
t=f('vm');
t.rx=w=>['<b>Após IOT:</b> modo VCV (ou PCV), VC 6–8 mL/kg de peso predito (calculadora abaixo), FR 14–18 (DPOC/asma 10–12; acidose metabólica 20–28 para manter a compensação), PEEP 5–8, FiO₂ 100% e reduzir para SatO₂ 92–96%, fluxo 40–60 L/min (DPOC/asma 60–80: relação I:E ≥ 1:3).',
 'Gasometria em 30 min. Ajustar: PaCO₂ alta → ↑ FR (ou VC até 8 mL/kg se Pplat permite); hipoxemia → ↑ PEEP antes de ↑ FiO₂.',
 'Medir: pressão de platô ≤ 30, driving pressure (Pplat − PEEP) ≤ 15, auto-PEEP (pausa expiratória) no obstrutivo.',
 'Sedoanalgesia, cabeceira 30–45°, higiene oral, RX de tórax (tubo 3–5 cm acima da carina; 21–23 cm na rima em mulher/homem).',
 '<b>Hipotensão logo após IOT:</b> volume 500 mL, nora; pensar em pneumotórax, auto-PEEP (desconectar 30 s), sedação excessiva.',
 '<b>Dessaturação aguda (DOPE):</b> Deslocamento do tubo, Obstrução (aspirar), Pneumotórax, Equipamento → ventilar no ambu com O₂ 100% e checar um a um.'];
t.fix=['Asma/DPOC: hipercapnia permissiva (pH &gt; 7,2), FR baixa, tempo expiratório longo, broncodilatador no circuito.','Acidose metabólica grave: manter a FR alta logo após a IOT — o paciente vinha compensando com hiperventilação.'];

t=f('sdra');
t.rx=w=>['<b>Definição:</b> início em ≤ 1 semana, infiltrado bilateral não explicado só por IC/volume, PaO₂/FiO₂ ≤ 300 com PEEP ≥ 5 (leve 200–300, moderada 100–200, grave ≤ 100).',
 'VC 6 mL/kg de peso predito (4–8), Pplat ≤ 30, driving pressure ≤ 15. FR até 35 para pH &gt; 7,2 (hipercapnia permissiva).',
 'PEEP pela tabela PEEP/FiO₂ (abaixo) — moderada/grave tende à tabela de PEEP alta, se não piorar driving/hemodinâmica.',
 '<b>P/F &lt; 150 com FiO₂ ≥ 0,6:</b> posição prona ≥ 16 h/dia (precoce, em até 36 h) — repetir enquanto P/F &lt; 150 após voltar supino.',
 `BNM nas primeiras 48 h se assincronia grave/Pplat alta: cisatracúrio 0,15 mg/kg = ${c(0.15*w,0,'mg')} em bolus + 1–3 mcg/kg/min (1 mg/mL: ${cr(0.06*w,0.18*w,1,'mL/h')}); exige RASS −5.`,
 'Balanço neutro/negativo após estabilizar (furosemida ± albumina se hipoalbuminemia).',
 'Corticoide: dexametasona 6 mg/dia 10 dias na COVID; hidrocortisona 200 mg/dia na PAC grave; SDRA não COVID moderada/grave — considerar dexametasona 20 mg/dia por 5 dias e 10 mg/dia por 5 dias (DEXA-ARDS).',
 'Refratária (P/F &lt; 80 por &gt; 6 h ou pH &lt; 7,25 com PaCO₂ &gt; 60): ECMO VV em centro de referência. Evitar manobra de recrutamento agressiva de rotina.'];
t.tab={h:['FiO₂','0,3','0,4','0,4','0,5','0,5','0,6','0,7','0,7','0,7','0,8','0,9','0,9','0,9','1,0'],r:[['PEEP baixa','5','5','8','8','10','10','10','12','14','14','14','16','18','18–24']]};

t=f('desmame');
t.rx=w=>['<b>Critérios para TRE (todo dia):</b> causa revertendo; P/F &gt; 150 com PEEP ≤ 8 e FiO₂ ≤ 0,4; estável (sem ou com nora baixa e caindo); acorda e obedece; tosse; sem acidose importante.',
 '<b>TRE:</b> PSV 5–8 / PEEP 5 (ou tubo T) por 30 min (até 120 min se alto risco).',
 '<b>Falha:</b> FR &gt; 35 ou &lt; 8, SatO₂ &lt; 90%, FC &gt; 140 ou ↑ 20%, PAS &gt; 180 ou &lt; 90, agitação, sudorese, uso de musculatura acessória → voltar aos parâmetros anteriores, descansar 24 h e buscar a causa (secreção, congestão, fraqueza, delirium, distúrbio eletrolítico).',
 '<b>Antes de extubar:</b> tosse eficaz, secreção manejável (aspirar &lt; 2/2h), nível de consciência; teste de vazamento do cuff se IOT prolongada/traumática.',
 'Cuff-leak negativo (&lt; 110 mL ou &lt; 12–24%): metilprednisolona 20 mg EV 4/4h por 12 h antes (ou 40 mg 4 h antes) e repetir o teste.',
 '<b>Extubar para:</b> VNI (alto risco hipercápnico: DPOC, IC, obesidade) ou CNAF 50–60 L/min (alto risco: &gt; 65 anos, IC, VM &gt; 7 dias, APACHE alto, falha prévia).',
 'Estridor pós-extubação: adrenalina NBZ 1 mg/mL 5 mL + dexametasona 8 mg EV; piora → reintubar cedo (não insistir em VNI).',
 'Falha de desmame prolongada (&gt; 3 TRE ou &gt; 7 dias): considerar traqueostomia.'];

/* ---- Choque ---- */
t=f('chseptico');
t.rx=w=>[`<b>1ª hora:</b> 2 pares de hemocultura + culturas do foco, lactato, antibiótico de amplo espectro (dose cheia, sem ajuste renal no 1º dia).`,
 `Cristaloide balanceado (RL/Plasma-Lyte) 30 mL/kg = ${c(30*w,0,'mL')} em 3 h se hipotensão ou lactato ≥ 4, em alíquotas de 250–500 mL reavaliando. Depois, só se responsivo: elevação passiva das pernas (↑ PA/fluxo ≥ 10%), variação de pressão de pulso &gt; 13% (em VM sem esforço), VTI no ECO.`,
 `<b>Noradrenalina</b> precoce (periférica pode, até 24–48 h em veia calibrosa): 64 mcg/mL → 0,1 mcg/kg/min = ${c(ml(0.1,w,64),1,'mL/h')}; titular 0,05–1 para PAM ≥ 65.`,
 `<b>Vasopressina</b> 0,03 UI/min = 9 mL/h (20 UI/100 mL) quando nora ≥ 0,25–0,5 mcg/kg/min.`,
 `<b>Hidrocortisona</b> 50 mg EV 6/6h (ou 200 mg/dia contínuo) se nora ≥ 0,25 mcg/kg/min por ≥ 4 h; + fludrocortisona 50 mcg VO 1x/dia (opcional). Suspender quando sair do vasopressor.`,
 `<b>Dobutamina</b> 2,5–10 mcg/kg/min (1 mg/mL: ${cr(ml(2.5,w,1000),ml(10,w,1000),1,'mL/h')}) se disfunção de VE com hipoperfusão persistente apesar de PAM adequada. Adrenalina 0,05–0,3 mcg/kg/min é alternativa.`,
 'Controle do foco em 6–12 h (drenagem, desbridamento, retirada de cateter).',
 '<b>Metas</b> (reavaliar a cada 1–2 h): PAM ≥ 65, TEC ≤ 3 s, lactato caindo 20% a cada 2 h, diurese ≥ 0,5 mL/kg/h, consciência.',
 'Refratário (nora &gt; 1 + vaso): adrenalina, azul de metileno 2 mg/kg em 20 min (vasoplegia), checar ECO (tamponamento, VD, VE), hipocalcemia, insuficiência adrenal, foco não controlado.',
 'Bicarbonato só se pH ≤ 7,2 com LRA (AKIN 2–3). Transfundir se Hb &lt; 7. Glicemia 140–180.'];
t.html=w=>table({h:['Foco','Comunitário','Hospitalar / risco de MR'],r:[['Pulmão','Ceftriaxona 2 g 1x/dia + azitromicina 500 mg','Cefepime 2 g 8/8h ou pip-tazo 4,5 g 6/6h ± vancomicina; MR conhecido: meropenem'],['Urina','Ceftriaxona 2 g 1x/dia','Pip-tazo; ESBL: meropenem 1 g 8/8h; KPC: ceftazidima-avibactam ou polimixina B'],['Abdome','Ceftriaxona + metronidazol','Pip-tazo ou meropenem ± fluconazol/equinocandina'],['Pele/necrosante','Pip-tazo + vancomicina + clindamicina e cirurgia','Idem'],['Cateter','Vancomicina + cefepime (retirar o cateter)','+ equinocandina se NPT, femoral, colonização por Candida'],['Sem foco','Ceftriaxona ± vancomicina','Meropenem + vancomicina']]});

t=f('chcardio');
t.rx=w=>['<b>Reconhecer:</b> PAS &lt; 90 (ou nora para manter) + hipoperfusão + congestão/baixo débito; classificar SCAI (A–E). ECO à beira-leito: VE, VD, valvas, tamponamento.',
 `<b>Noradrenalina</b> 1ª escolha para PAM ≥ 65: 0,1 mcg/kg/min = ${c(ml(0.1,w,64),1,'mL/h')}.`,
 `<b>Dobutamina</b> 2,5–10 mcg/kg/min (1 mg/mL: ${cr(ml(2.5,w,1000),ml(10,w,1000),1,'mL/h')}) se baixo débito persistente (extremidades frias, lactato alto, SvcO₂ &lt; 60%). Milrinona 0,125–0,5 mcg/kg/min (200 mcg/mL: ${cr(ml(0.125,w,200),ml(0.5,w,200),1,'mL/h')}) se uso de betabloqueador — evitar se hipotensão/LRA. Levosimendana 0,05–0,2 mcg/kg/min por 24 h.`,
 '<b>IAM:</b> AAS + heparina e cateterismo de emergência (revascularizar só a culpada). Supra de ST: hemodinâmica já.',
 '<b>Congesto e perfundido:</b> furosemida 40–80 mg EV (ou 2,5x a dose oral) e VNI. <b>Seco/VD</b> (IAM de VD, TEP): volume 250 mL com cuidado, evitar nitrato e PEEP alta.',
 'Arritmia como causa/consequência: CVE se instável; amiodarona.',
 'Refratário: balão intra-aórtico, Impella ou ECMO VA em centro com equipe — discutir cedo (SCAI C/D).',
 'IOT: induzir com cetamina/etomidato em dose reduzida, nora correndo; VM com PEEP moderada.'];

t=f('pospcr');
t.rx=w=>['<b>Via aérea e ventilação:</b> SatO₂ 92–98% (evitar hiperóxia), PaCO₂ 35–45, VC 6–8 mL/kg.',
 `<b>Hemodinâmica:</b> PAM ≥ 65 (considerar ≥ 75–80 se HAS crônica/edema cerebral), nora ${c(ml(0.1,w,64),1,'mL/h')} = 0,1 mcg/kg/min; ECG de 12 derivações em até 10 min.`,
 '<b>Cateterismo de emergência</b> se supra de ST ou instabilidade com suspeita coronariana; sem supra e estável: cateterismo não urgente.',
 '<b>Temperatura:</b> evitar febre (&gt; 37,7 °C) por ≥ 72 h em quem não obedece comandos — paracetamol/dipirona, dispositivo de controle; tremor: meperidina 25 mg, magnésio, sedação.',
 'Glicemia 140–180; Na e K normais; tratar convulsão (EEG se comatoso — estado de mal não convulsivo é comum).',
 'Sedação para conforto e tolerância ao tubo; evitar BNM contínuo (mascara convulsão).',
 'TC de crânio (se causa desconhecida/queda) e angio-TC de tórax se suspeita de TEP.',
 '<b>Prognóstico</b> só após ≥ 72 h de normotermia e sem sedação, multimodal (exame, EEG, NSE, TC/RM, PESS). Não decidir limitação precoce.'];

t=f('tepalto');
t.rx=w=>['<b>Alto risco</b> = hipotensão (PAS &lt; 90 por &gt; 15 min ou vasopressor) ou PCR. Intermediário-alto (VD disfuncional + troponina, sem choque): anticoagular e monitorizar; trombolisar se descompensar.',
 w<65?`<b>Alteplase</b> (&lt; 65 kg) 1,5 mg/kg = ${c(1.5*w,0,'mg')} EV: 10 mg em bolus e o restante (${c(1.5*w-10,0,'mg')}) em 2 h. Preparo: 1 mg/mL (frascos de 50 mg em 50 mL).`:`<b>Alteplase</b> 100 mg EV: 10 mg em bolus + 90 mg em 2 h. Preparo: 2 frascos de 50 mg em 100 mL (1 mg/mL): 10 mL em bolus e 90 mL a 45 mL/h.`,
 `PCR por TEP: alteplase 50 mg em bolus e manter RCP por 60–90 min.`,
 `<b>Tenecteplase</b> (alternativa, dose única em bolus): ${w<60?'30 mg (6 mL)':w<70?'35 mg (7 mL)':w<80?'40 mg (8 mL)':w<90?'45 mg (9 mL)':'50 mg (10 mL)'}.`,
 `<b>HNF</b> durante/depois: pausar na infusão de alteplase; reiniciar sem bolus quando TTPa &lt; 2x: 18 UI/kg/h = ${c(18*w,0,'UI/h')} (100 UI/mL: ${c(0.18*w,1,'mL/h')}); TTPa 6/6h.`,
 '<b>VD falente:</b> nora para PAM (perfusão coronariana do VD), volume no máximo 500 mL, dobutamina se baixo débito; evitar IOT se possível (indução derruba a PA) — se precisar, cetamina, nora correndo, PEEP baixa.',
 '<b>Contraindicação absoluta à trombólise</b> (AVC hemorrágico prévio, AVC isquêmico &lt; 6 meses, neoplasia de SNC, trauma/cirurgia maior &lt; 3 semanas, sangramento ativo): embolectomia cirúrgica ou por cateter.'];

/* ---- Neuro ---- */
t=f('hic');
t.rx=w=>['<b>Nível 0 (todos):</b> cabeceira 30°, cabeça neutra, colar frouxo, sedoanalgesia (propofol/fentanil), normotermia, glicemia 140–180, Na 140–150, SatO₂ &gt; 94%, PaCO₂ 35–40, Hb ≥ 7, PAM para PPC 60–70.',
 `<b>Osmoterapia (nível 1):</b> manitol 20% 0,5–1 g/kg = ${cr(2.5*w,5*w,0,'mL')} em 15–20 min (Osm &lt; 320, gap osmolar &lt; 20; repor diurese) <b>ou</b> salina hipertônica: NaCl 3% 250 mL em 20 min (preparo: SF 0,9% 890 mL + NaCl 20% 110 mL) ou NaCl 20% 30 mL em acesso central em 10–15 min. Na sérico 6/6h, alvo 145–155.`,
 'Herniação (anisocoria, Cushing, postura): hiperventilação a PaCO₂ 30–35 como ponte, osmoterapia em bolus e neurocirurgia (DVE, craniectomia, evacuar hematoma).',
 '<b>Monitor de PIC:</b> alvo PIC &lt; 22 mmHg e PPC 60–70. Drenagem de LCR pela DVE.',
 'Refratária: sedação profunda ± BNM, coma barbitúrico (tiopental 3–5 mg/kg e 1–5 mg/kg/h com EEG), hipotermia leve, craniectomia descompressiva.',
 'Evitar: corticoide (exceto tumor/abscesso: dexametasona 10 mg e 4 mg 6/6h), soro hipotônico/glicosado, hipotensão.'];

t=f('tce');
t.rx=w=>['<b>Metas:</b> PAS ≥ 110 (15–49 e &gt; 70 anos) / ≥ 100 (50–69); SatO₂ &gt; 94%; PaCO₂ 35–45; glicemia 140–180; Na 140–150; Tax &lt; 37,5; Hb ≥ 7; PIC &lt; 22 e PPC 60–70 se monitorizado.',
 'Indicação de PIC: Glasgow 3–8 com TC alterada (ou TC normal com 2 de: &gt; 40 anos, postura, PAS &lt; 90).',
 'Profilaxia de crise precoce por 7 dias: levetiracetam 500–1.000 mg EV 12/12h (ou fenitoína 20 mg/kg e 100 mg 8/8h).',
 'Ácido tranexâmico 1 g em 10 min + 1 g em 8 h se &lt; 3 h e TCE leve/moderado com sangramento na TC.',
 'Reverter anticoagulação/antiagregação conforme a droga (ver Hemocomponentes ▸ anticoagulação e reversão).',
 'Profilaxia de TEV: compressão pneumática já; enoxaparina 40 mg após 24–72 h com TC estável.',
 'Sem corticoide (CRASH: aumenta mortalidade). Nutrição precoce. Controlar febre.'];

t=f('hsa');
t.rx=w=>['<b>Até tratar o aneurisma (meta em 24 h):</b> PAS &lt; 160 (nicardipina/labetalol se disponíveis; nitroprussiato/metoprolol), repouso, analgesia (dipirona + opioide), antiemético, laxante, reverter anticoagulação, ácido tranexâmico curto (&lt; 72 h) só se atraso no tratamento.',
 'Nimodipino 60 mg VO/SNE 4/4h por 21 dias; se hipotensão, 30 mg 2/2h.',
 'Euvolemia (SF 0,9%, evitar hipovolemia e hipotônicos); Na 135–145 — hiponatremia por perda de sal: SF/NaCl 3% e fludrocortisona 0,1–0,2 mg/dia (não restringir água).',
 'Hidrocefalia (rebaixamento, ventrículos aumentados): DVE.',
 '<b>Vasoespasmo/isquemia tardia (dias 3–14):</b> exame neurológico 1/1–2/2h, doppler transcraniano diário; déficit novo → elevar PA (nora) após aneurisma tratado, angiografia (vasodilatador intra-arterial/angioplastia).',
 'Anticonvulsivante só se crise (levetiracetam). Glicemia 140–180, normotermia, TEV mecânica (química 24 h após tratar o aneurisma).'];

t=f('emr');
t.rx=w=>['<b>Refratário</b> = persiste após benzodiazepínico + 1 droga de 2ª linha. IOT e EEG contínuo; tratar causa (glicose, Na, Ca, Mg, toxicologia, infecção do SNC, abstinência).',
 `<b>Midazolam</b> 0,2 mg/kg = ${c(0.2*w,0,'mg')} em bolus (repetir 0,2–0,4 a cada 5 min até cessar, máx. 2 mg/kg) → 0,1–2 mg/kg/h (1 mg/mL: ${cr(0.1*w,Math.min(2*w,150),0,'mL/h')}).`,
 `<b>Propofol</b> 1–2 mg/kg = ${cr(w,2*w,0,'mg')} em bolus → 20–200 mcg/kg/min (10 mg/mL: ${cr(ml(20,w,10000),ml(200,w,10000),1,'mL/h')}); cuidado com &gt; 5 mg/kg/h por &gt; 48 h (síndrome da infusão).`,
 `<b>Cetamina</b> 1,5 mg/kg = ${c(1.5*w,0,'mg')} em bolus → 1–5 mg/kg/h (5 mg/mL: ${cr(w/5,w,0,'mL/h')}) — ótima associação (poupa vasopressor).`,
 `<b>Tiopental</b> 3–5 mg/kg em bolus → 1–5 mg/kg/h (super-refratário).`,
 'Meta: supressão de crises (ou surto-supressão) por 24–48 h e então desmamar 20% a cada 3–6 h com EEG.',
 `Manter/otimizar anticonvulsivantes: levetiracetam 1.500 mg 12/12h, fenitoína (nível 10–20), valproato 15 mg/kg 8/8h, lacosamida 200 mg 12/12h, fenobarbital.`];

t=f('insEV');
t.rx=w=>['Indicação: glicemia &gt; 180 em 2 medidas no crítico, CAD/EHH, perioperatório de cirurgia cardíaca.',
 'Preparo: insulina regular 100 UI + SF 0,9% 100 mL (1 UI/mL); desprezar 20 mL no equipo.',
 'Início: velocidade (UI/h) = glicemia ÷ 100, arredondar (ex.: 250 → 2,5 UI/h = 2,5 mL/h). Sem bolus fora da CAD.',
 'HGT 1/1h até 3 valores na meta; depois 2/2h. Meta 140–180.',
 'Ajuste: &gt; 180 e caindo &lt; 30/h → ↑ 1 UI/h (↑ 2 se &gt; 250) · 140–180 → manter · 110–139 → ↓ 50% · 70–109 → suspender, HGT em 30 min, reiniciar a 50% quando &gt; 140 · &lt; 70 → suspender + glicose 50% 40 mL EV e HGT 15/15 min.',
 'Dieta suspensa/NPT parada: reduzir a insulina pela metade e ofertar glicose (SG 10% 40–50 mL/h).',
 'Transição para SC: com dieta e estável, dose de 24 h × 0,8 = total SC (50% basal NPH/glargina, 50% em bolus); primeira dose SC 2 h antes de desligar a bomba.'];

t=f('tsr');
t.rx=w=>['<b>Indicações urgentes (AEIOU):</b> Acidose (pH &lt; 7,15–7,2) refratária, Eletrólitos (K &gt; 6,5 ou com ECG apesar de tratamento), Intoxicação dialisável (lítio, metanol, etilenoglicol, salicilato, metformina), Overload (congestão refratária a diurético), Uremia (pericardite, encefalopatia, sangramento).',
 'Não iniciar só por creatinina/ureia: esperar indicação, salvo tendência clara (estudos AKIKI/STARRT).',
 `<b>Contínua (CVVHDF)</b> no instável: dose 20–25 mL/kg/h de efluente = ${cr(20*w,25*w,0,'mL/h')} (prescrever 25–30 para compensar pausas). Ultrafiltração líquida 0–2 mL/kg/h conforme hemodinâmica.`,
 'Anticoagulação: citrato regional (Ca iônico pós-filtro 0,25–0,35; sistêmico 1,0–1,2) ou heparina; sem anticoagulação se coagulopatia.',
 '<b>Intermitente (HD)</b> se estável: 3–4 h, UF conforme tolerância. SLED como meio-termo.',
 'Cateter: jugular interna D 15–16 cm, femoral 20–24 cm, 12–13,5 Fr.',
 'Durante TSR: repor fósforo e magnésio; ajustar antibiótico à modalidade (dose cheia de betalactâmicos na contínua; vancomicina e aminoglicosídeo por nível).'];

t=f('hemo');
t.rx=w=>[`<b>Hemácias:</b> Hb &lt; 7 (8 se SCA ativa/cirurgia cardíaca; 9–10 só se isquemia/choque com baixa saturação venosa). 1 unidade por vez e reavaliar; cada unidade ↑ Hb ~1 g/dL. Correr em 1–2 h (máx. 4 h).`,
 `<b>Plaquetas:</b> 1 aférese ou 1 U/10 kg = ${c(Math.round(w/10),0,'U')} de randômicas. Profilática &lt; 10 mil (&lt; 20 mil se febre/sepse); procedimento &lt; 50 mil (CVC guiado por USG: 20 mil; punção lombar 40–50 mil); neurocirurgia/sangramento SNC &lt; 100 mil.`,
 `<b>Plasma fresco:</b> 15 mL/kg = ${c(15*w,0,'mL')} (~${Math.round(15*w/250)} bolsas) — só se sangramento ou procedimento com INR &gt; 1,5–2. Não usar para "corrigir INR" sem sangramento.`,
 `<b>Crioprecipitado:</b> 1 U/10 kg = ${c(Math.round(w/10),0,'U')} se fibrinogênio &lt; 150–200 com sangramento (↑ ~50 mg/dL).`,
 `<b>Complexo protrombínico</b> 25–50 UI/kg = ${cr(25*w,50*w,0,'UI')} + vitamina K 10 mg EV para reverter varfarina com sangramento grave.`,
 'Reação transfusional: parar, manter acesso com SF, checar identificação, sinais vitais; febre isolada → antitérmico; urticária → anti-histamínico; dispneia (TRALI/TACO) → O₂, furosemida se TACO; hipotensão/hemólise → volume, hemocultura, Coombs, notificar.'];

t=f('tmacica');
t.rx=w=>['<b>Ativar</b> se ≥ 4 U de hemácias em 1 h, choque hemorrágico (ABC ≥ 2: penetrante, PAS ≤ 90, FC ≥ 120, FAST+) ou hemorragia pós-parto grave.',
 'Hemácias : plasma : plaquetas 1:1:1 (6 U : 6 U : 1 aférese), O negativo até ter tipagem.',
 `Ácido tranexâmico 1 g EV em 10 min + 1 g em 8 h (trauma &lt; 3 h; HPP &lt; 3 h: 1 g e repetir em 30 min se persistir).`,
 `Cálcio: gluconato 10% 30 mL (ou cloreto 10 mL) a cada 4 unidades; manter Ca iônico &gt; 1,1.`,
 'Fibrinogênio &gt; 150–200 (crio 10 U ou concentrado de fibrinogênio 3–4 g); guiar por ROTEM/TEG se disponível.',
 'Tríade letal: aquecer (fluidos aquecidos, manta), corrigir acidose, evitar hemodiluição (cristaloide ≤ 1 L).',
 'Hipotensão permissiva (PAS 80–90) até o controle cirúrgico/endovascular — exceto TCE (PAS ≥ 110).',
 'Metas: Hb 7–9, plaquetas &gt; 50 mil (&gt; 100 mil no TCE), INR &lt; 1,5, fibrinogênio &gt; 150, Ca iônico &gt; 1,1, K normal, lactato caindo.'];

t=f('antic');
t.rx=w=>[`<b>HNF EV (TEV):</b> bolus 80 UI/kg = ${c(80*w,0,'UI')} + 18 UI/kg/h = ${c(18*w,0,'UI/h')}. Preparo: 25.000 UI (5 mL) + SF 245 mL = 100 UI/mL → ${c(0.18*w,1,'mL/h')}. SCA/FA: bolus 60 UI/kg (máx. 4.000) + 12 UI/kg/h (máx. 1.000).`,
 'TTPa 6 h após início/ajuste (alvo 1,5–2,5x): &lt; 1,2x → bolus 80 UI/kg + ↑ 4 UI/kg/h · 1,2–1,5x → bolus 40 + ↑ 2 · 1,5–2,5x → manter · 2,5–3x → ↓ 2 · &gt; 3x → parar 1 h e ↓ 3 UI/kg/h.',
 `<b>Enoxaparina plena:</b> 1 mg/kg 12/12h = ${c(w,0,'mg')} (ClCr &lt; 30: 1 mg/kg 1x/dia; obeso &gt; 150 kg: anti-Xa).`,
 '<b>Reversão:</b>',
 'HNF: protamina 1 mg/100 UI recebidas nas últimas 2–3 h (máx. 50 mg), EV em 10 min. Enoxaparina: 1 mg/mg de enoxaparina se &lt; 8 h (0,5 mg/mg se 8–12 h) — reversão parcial.',
 `Varfarina com sangramento grave: complexo protrombínico 25–50 UI/kg = ${cr(25*w,50*w,0,'UI')} (INR 2–4: 25; 4–6: 35; &gt; 6: 50) + vitamina K 10 mg EV lento. Sem CCP: plasma 15 mL/kg.`,
 'Varfarina sem sangramento: INR 4,5–10 → suspender 1–2 doses (vit. K 1–2,5 mg VO se risco de sangrar); INR &gt; 10 → vit. K 2,5–5 mg VO.',
 'Dabigatrana: idarucizumabe 5 g EV (2 frascos de 2,5 g); hemodiálise se não disponível.',
 'Rivaroxabana/apixabana/edoxabana: andexanet alfa (se disponível) ou CCP 50 UI/kg = '+c(50*w,0,'UI')+'; carvão ativado se ingestão &lt; 2–4 h.',
 'Antiagregante + sangramento intracraniano: plaquetas só se for operar; desmopressina 0,3 mcg/kg EV pode ser usada.'];

t=f('eletro');
t.fix=['Fosfato de potássio: confira a apresentação (ex.: 2 mEq/mL de K e ~1,1 mmol/mL de P).','Hipocalemia refratária: corrija o magnésio antes. Hipercalemia: ver Emergência ▸ Hipercalemia.','Na: corrigir no máximo 8–10 mEq/L em 24 h (6–8 se alto risco de desmielinização).'];

/* ---- Temas novos ---- */
UTI.push(
{id:'nutri',t:'Nutrição no paciente crítico',g:'A prescrição na UTI',kw:'dieta enteral parenteral npt proteína realimentação calorias',
rx:w=>[`<b>Quando:</b> enteral em 24–48 h se hemodinâmica estável (nora estável/caindo, lactato normalizando). Choque grave com nora alta: aguardar ou só trófica.`,
 `<b>Meta</b> (atingir em 3–7 dias): 20–25 kcal/kg/dia = ${cr(20*w,25*w,0,'kcal')} e proteína 1,3–2 g/kg/dia = ${cr(1.3*w,2*w,0,'g')}. Obeso (IMC &gt; 30): 11–14 kcal/kg de peso atual e 2 g/kg de peso ideal de proteína.`,
 `<b>Progressão:</b> iniciar 10–20 mL/h contínuo, aumentar 10–20 mL/h a cada 8–12 h. Fórmula 1,5 kcal/mL: meta ≈ ${c(25*w/1.5/22,0,'mL/h')} em 22 h.`,
 'Resíduo gástrico não é obrigatório medir; se vômitos/distensão: metoclopramida 10 mg EV 8/8h ou eritromicina 250 mg 8/8h por 3 dias, SNE pós-pilórica.',
 'Diarreia: não suspender a dieta; rever laxantes, antibiótico, sorbitol de xaropes; pesquisar C. difficile; fibra solúvel.',
 '<b>Parenteral:</b> se enteral contraindicada (íleo, isquemia, fístula de alto débito, obstrução) — iniciar após 3–7 dias se eutrófico, logo se desnutrido grave; ou complementar se enteral &lt; 60% da meta após 7 dias.',
 '<b>Risco de realimentação</b> (desnutrido, etilista, jejum &gt; 5 dias): começar com 10–15 kcal/kg, tiamina 100–300 mg/dia antes, dosar P, K, Mg diariamente e repor.',
 'Propofol fornece 1,1 kcal/mL (lipídio): descontar da meta.']},

{id:'iras',t:'Infecções na UTI: PAV, cateter, ITU de sonda e multirresistentes',g:'A prescrição na UTI',kw:'pav pneumonia associada ventilação corrente sanguínea cateter kpc esbl acinetobacter pseudomonas mrsa polimixina',
rx:w=>['<b>Febre nova na UTI:</b> examinar cateteres, feridas, pulmão, abdome, pele (úlceras), seios da face; hemoculturas (2 pares, 1 pelo cateter se suspeita), urina só se sonda com sintomas, aspirado traqueal se secreção/infiltrado novo. Lembrar causas não infecciosas: TEV, drogas, pancreatite, abstinência, transfusão.',
 '<b>PAV</b> (≥ 48 h de VM: infiltrado novo + 2 de febre, leucocitose/leucopenia, secreção purulenta, piora da oxigenação): cefepime 2 g 8/8h ou pip-tazo 4,5 g 6/6h (infusão estendida 4 h) ± vancomicina (MRSA &gt; 10–20% ou colonizado) ± amicacina se choque/MR. Ajustar pela cultura; 7 dias.',
 '<b>Infecção de cateter:</b> retirar o cateter (sempre se S. aureus, Pseudomonas, Candida, choque, trombose ou bacteremia persistente &gt; 72 h). Vancomicina + cefepime; candidemia: equinocandina (micafungina 100 mg/dia) e fundoscopia; S. aureus: ECO e 14 dias a partir da 1ª cultura negativa.',
 '<b>ITU associada a sonda:</b> trocar a sonda antes de colher; tratar só se sintomas (febre sem outro foco); 7 dias.',
 `<b>Doses que mudam na UTI:</b> vancomicina ataque 25 mg/kg = ${cm(25*w,3000,0,'mg')} e 15 mg/kg 12/12h guiado por nível (vale 15–20 ou AUC 400–600); meropenem 1–2 g 8/8h em 3 h; pip-tazo 4,5 g 6/6h em 4 h; amicacina 15–20 mg/kg 1x/dia = ${cr(15*w,20*w,0,'mg')}.`],
html:w=>table({h:['Germe','Opções'],r:[['MRSA','Vancomicina; linezolida 600 mg 12/12h (pneumonia); daptomicina 8–10 mg/kg (bacteremia, não pulmão)'],['Enterobactéria ESBL','Meropenem 1 g 8/8h (ertapenem 1 g/dia se não grave)'],['KPC (Klebsiella produtora de carbapenemase)','Ceftazidima-avibactam 2,5 g 8/8h em 2 h; polimixina B 2,5 mg/kg ataque e 1,25–1,5 mg/kg 12/12h (+ 2º agente); meropenem-vaborbactam'],['NDM / metalo','Ceftazidima-avibactam + aztreonam'],['Pseudomonas MR','Ceftolozano-tazobactam, ceftazidima-avibactam ou polimixina conforme antibiograma'],['Acinetobacter','Ampicilina-sulbactam em dose alta (9 g/dia de sulbactam) + polimixina; sulbactam-durlobactam'],['Candida','Equinocandina (micafungina 100 mg/dia); fluconazol 800 mg ataque e 400 mg/dia se sensível e estável'],['C. difficile','Vancomicina 125 mg VO 6/6h ou fidaxomicina 200 mg 12/12h por 10 dias; grave: vanco 500 mg 6/6h VO + metronidazol EV']]})},

{id:'vni-cnaf',t:'VNI e cateter nasal de alto fluxo na UTI',g:'Ventilação',kw:'vni bipap cpap cnaf alto fluxo hipercapnia edema pulmonar',
rx:w=>['<b>VNI — melhores indicações:</b> DPOC exacerbado com pH 7,25–7,35, edema agudo de pulmão, imunossuprimido com IRpA leve, pós-extubação de alto risco hipercápnico, obesidade-hipoventilação.',
 'Ajuste inicial (BiPAP): IPAP 10–12 e EPAP 5 cmH₂O → subir IPAP 2 em 2 até VC 6–8 mL/kg e FR &lt; 25 (máx. ~20–25); FiO₂ para SatO₂ 88–92% (DPOC) ou 92–96%. EAP: CPAP 8–10.',
 'Reavaliar em 1–2 h com gasometria: sem melhora de pH/PaCO₂, FR, conforto → IOT (não atrasar).',
 '<b>CNAF:</b> IRpA hipoxêmica (pneumonia, pós-extubação): fluxo 50–60 L/min, FiO₂ para SatO₂ 92–96%, temperatura 34–37 °C. Índice ROX (SatO₂/FiO₂ ÷ FR) &lt; 3,85 em 12 h = alto risco de falha → IOT.',
 'Contraindicações à VNI: PCR, rebaixamento sem hipercapnia, vômitos/HDA, incapaz de proteger via aérea, trauma de face, pneumotórax não drenado, instabilidade grave.',
 'Sedação leve se ansioso com VNI: dexmedetomidina 0,2–0,7 mcg/kg/h ou morfina 1–2 mg.']},

{id:'drogas-uti',t:'Doses de bolus mais usadas na UTI',g:'Sedação, analgesia e drogas vasoativas',kw:'bolus fentanil propofol cetamina rocurônio succinilcolina etomidato metaraminol fenilefrina',
html:w=>table({h:['Droga','Dose','Para '+fmt(w)+' kg'],r:[
 ['Etomidato 2 mg/mL','0,3 mg/kg (IOT)',c(0.3*w,0,'mg')+' = '+c(0.15*w,1,'mL')],
 ['Cetamina 50 mg/mL','1–2 mg/kg (IOT; instável 0,5–1)',cr(w,2*w,0,'mg')],
 ['Propofol 10 mg/mL','1–2 mg/kg (IOT; estável)',cr(w,2*w,0,'mg')+' = '+cr(0.1*w,0.2*w,1,'mL')],
 ['Midazolam 5 mg/mL','0,05–0,1 mg/kg (sedação de procedimento)',cr(0.05*w,0.1*w,1,'mg')],
 ['Fentanil 50 mcg/mL','1–3 mcg/kg',cr(w,3*w,0,'mcg')+' = '+cr(w/50,3*w/50,1,'mL')],
 ['Succinilcolina','1,5 mg/kg',c(1.5*w,0,'mg')],
 ['Rocurônio 10 mg/mL','1,2 mg/kg (IOT) · 0,6 (manutenção)',c(1.2*w,0,'mg')+' = '+c(0.12*w,1,'mL')],
 ['Cisatracúrio 2 mg/mL','0,15–0,2 mg/kg',cr(0.15*w,0.2*w,0,'mg')],
 ['Sugamadex 100 mg/mL','16 mg/kg (reversão imediata do rocurônio)',c(16*w,0,'mg')],
 ['Fenilefrina (10 mg/mL → 1 + 99 mL = 100 mcg/mL)','50–200 mcg em bolus','0,5–2 mL'],
 ['Adrenalina "push-dose" (1 mg/mL: 1 mL + 99 mL SF = 10 mcg/mL)','10–20 mcg em bolus (hipotensão peri-IOT)','1–2 mL'],
 ['Efedrina 50 mg/mL (1 + 9 mL = 5 mg/mL)','5–10 mg','1–2 mL'],
 ['Atropina 0,5 mg/mL','0,5–1 mg (bradicardia)','1–2 mL'],
 ['Naloxona 0,4 mg/mL','0,04–0,4 mg titulado','0,1–1 mL'],
 ['Flumazenil 0,1 mg/mL','0,2 mg (máx. 1 mg)','2 mL'],
 ['Metoprolol 1 mg/mL','5 mg em 2–5 min (até 15 mg)','5 mL'],
 ['Furosemida 10 mg/mL','20–80 mg (ou 2,5x dose oral)','2–8 mL']]})}
);
})();

/* ================= Enfermaria — temas completados ================= */
(function(){const f=id=>ENF.find(t=>t.id==id);let t;
t=f('asmaint');
t.rx=w=>['O₂ para SatO₂ 93–95%.',
 'Salbutamol 100 mcg 4–8 jatos com espaçador 1/1h nas primeiras horas → 2/2h → 4/4h conforme resposta (NBZ: salbutamol 10–20 gotas + SF 3 mL).',
 'Ipratrópio 20 mcg 4–8 jatos 4/4–6/6h nas primeiras 24–48 h se grave.',
 'Prednisona 40–50 mg VO 1x/dia por 5–7 dias (sem desmame) — EV se não aceita VO: metilprednisolona 40 mg 12/12h.',
 `Sem resposta em 1–2 h: sulfato de magnésio 2 g (MgSO₄ 50% 4 mL) + SF 0,9% 100 mL EV em 20 min (dose única).`,
 'Gasometria se SatO₂ &lt; 92% ou grave: PaCO₂ normal ou alta em crise = fadiga → UTI.',
 'Iniciar/otimizar corticoide inalatório + LABA antes da alta (budesonida/formoterol 200/6 2 jatos 12/12h e como resgate — estratégia MART).'];
t.alta=['Budesonida/formoterol 200/6 mcg: 2 inalações 12/12h e 1 inalação extra se falta de ar (máx. 12/dia)','Prednisona 40 mg VO 1x/dia até completar 5–7 dias','Plano de ação escrito; revisar técnica inalatória; retorno ambulatorial em 1–2 semanas'];
t.al=['UTI se: fala entrecortada, sonolência/confusão, tórax silencioso, SatO₂ &lt; 90% em O₂, PaCO₂ ≥ 42, pH &lt; 7,35, PFE &lt; 25%.'];

t=f('epint');
t.rx=w=>[`<b>Ataque</b> (se não feito no PS): levetiracetam 40–60 mg/kg (máx. 4,5 g) = ${cm(60*w,4500,0,'mg')} + SF 0,9% 100 mL EV em 15 min <b>ou</b> fenitoína 20 mg/kg = ${cm(20*w,2000,0,'mg')} + SF 0,9% 250 mL EV (≤ 50 mg/min, monitor).`,
 'Manutenção: levetiracetam 500–1.500 mg EV/VO 12/12h (ajustar ClCr: &lt; 50 → 250–750 mg 12/12h) <b>ou</b> fenitoína 100 mg (2 mL) + SF 0,9% 100 mL EV 8/8h (ou 100 mg VO 8/8h), nível sérico em 5–7 dias (10–20; corrigir pela albumina).',
 'Em uso prévio de anticonvulsivante: dosar nível, checar adesão; dose de reforço se nível baixo.',
 'Investigar a causa: glicemia, Na, Ca, Mg, função renal/hepática, toxicológico, TC (RM eletiva), LCR se febre/imunossupressão; EEG.',
 'Precauções: grades elevadas, cabeceira 30°, oxigênio e aspirador à beira, diazepam 10 mg EV se crise &gt; 5 min.',
 'Primeira crise não provocada com EEG/RM normais: geralmente não precisa de anticonvulsivante — discutir com neuro.'];
t.alta=['Não dirigir até liberação do neurologista (geralmente 6–12 meses sem crise)','Evitar privação de sono e álcool; não nadar sozinho, nem trabalhar em altura','Retorno ao neurologista; retornar se nova crise'];

t=f('ketoSC');
t.rx=w=>['Critérios de resolução: glicemia &lt; 200 + 2 de (HCO₃ ≥ 15, pH &gt; 7,3, ânion gap ≤ 12) e paciente comendo.',
 `Dose total diária: 0,5–0,6 UI/kg/dia = ${cr(0.5*w,0.6*w,0,'UI')} (ou a dose prévia que funcionava; virgem de tratamento DM2: 0,3–0,5).`,
 `Basal 50%: glargina ${c(0.27*w,0,'UI')} SC 1x/dia <b>ou</b> NPH ${c(0.18*w,0,'UI')} SC às 7h e ${c(0.09*w,0,'UI')} às 22h (2/3 manhã, 1/3 noite).`,
 `Bolus 50%: regular ${c(0.09*w,0,'UI')} SC 30 min antes de café, almoço e jantar (ou ultrarrápida na hora da refeição) + escala de correção.`,
 'Aplicar a basal 2 h antes de desligar a bomba (com glargina, pode ser na véspera); manter EV até então.',
 'HGT antes das refeições e às 22h; ajustar 10–20% a cada 1–2 dias. Educação, glicosímetro e encaminhamento ao endocrino antes da alta.'];

t=f('i-dor-tor');
t.rx=w=>['ECG em 10 min (comparar com o da admissão), SSVV, SatO₂; troponina agora e em 1–3 h.',
 '<b>SCA provável</b> (dor típica, alteração de ECG): AAS 300 mg mastigado (se não usa) + dinitrato de isossorbida 5 mg SL (se PAS &gt; 90, sem IAM de VD, sem inibidor de PDE-5) + anticoagulação (enoxaparina 1 mg/kg SC) + chamar cardiologia/UTI. Supra de ST: hemodinâmica/trombólise já.',
 '<b>TEP</b> (taquicardia, hipoxemia, imobilizado): Wells → angio-TC; alta probabilidade sem contraindicação: iniciar enoxaparina 1 mg/kg antes do exame.',
 '<b>Dissecção</b> (dor lancinante, assimetria de pulsos/PA, mediastino alargado): angio-TC; metoprolol 5 mg EV até FC &lt; 60 e PAS 100–120; não anticoagular.',
 '<b>Pneumotórax</b> (pós-procedimento, MV abolido): RX; hipertensivo → punção.',
 '<b>Pericardite</b> (melhora inclinado, supra difuso): ibuprofeno 600 mg 8/8h + colchicina 0,5 mg 12/12h.',
 '<b>Musculoesquelética/DRGE</b> só após excluir o grave: dipirona 1 g EV; omeprazol 40 mg.'];
})();
