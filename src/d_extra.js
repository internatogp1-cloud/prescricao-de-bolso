/* ================= Temas novos: mpox, raiva, corpo estranho, psiquiatria pediátrica, ficha de parada, CAD pediátrica ================= */
PS.push(
{id:'raiva',t:'Profilaxia da raiva humana (mordedura/arranhadura)',g:'Pele',f:['a','vd'],kw:'raiva antirrábica soro sar ighar vacina mordedura cão gato morcego',
fl:w=>['<b>Sempre:</b> lavar o ferimento com água e sabão abundantes; avaliar vacina antitetânica. Não suturar se possível (se precisar, aproximar e infiltrar o soro antes).',
 {q:'Que animal?',b:[['Cão ou gato','Avaliar o tipo de exposição e se o animal pode ser observado por 10 dias (abaixo)'],['Morcego ou mamífero silvestre (raposa, macaco, sagui)','Sempre grave: soro + vacina (dias 0, 3, 7, 14), qualquer exposição'],['Doméstico de interesse econômico (boi, cavalo, cabra, porco, ovelha)','Avaliar como cão/gato não observável (leve: vacina; grave: soro + vacina)'],['Roedores urbanos, coelho','Em geral não indica profilaxia']]},
 {q:'Tipo de exposição',b:[['Contato indireto','Tocar/alimentar, lambedura em pele íntegra, secreção em pele íntegra → só lavar, sem profilaxia'],['Leve','Mordedura/arranhadura superficial em tronco ou membros (exceto mãos e pés); lambedura de lesão superficial'],['Grave','Mucosa, cabeça/face/pescoço, mãos ou pés; múltiplas ou extensas; profundas (mesmo puntiformes); lambedura de mucosa ou lesão profunda']]},
 {q:'Cão/gato: o animal pode ser observado 10 dias e está sem sinais de raiva?',b:[['Sim','Leve ou grave: não iniciar profilaxia; observar o animal 10 dias','Se o animal morrer, sumir ou adoecer: leve → vacina; grave → soro + vacina','Vivo e saudável no 10º dia: encerrar'],['Não (desaparecido, morto, com sinais, de rua sem dono)','Leve: vacina dias 0, 3, 7 e 14','Grave: soro + vacina dias 0, 3, 7 e 14']]}],
rx:w=>[`<b>Vacina:</b> intradérmica 0,2 mL por dose (0,1 mL em 2 sítios — deltoide ou antebraço) <b>ou</b> intramuscular frasco inteiro (deltoide; vasto lateral em &lt; 2 anos; nunca glúteo), dias 0, 3, 7 e 14.`,
 `<b>Soro antirrábico (SAR)</b> 40 UI/kg = ${c(40*w,0,'UI')} <b>ou imunoglobulina (IGHAR)</b> 20 UI/kg = ${c(20*w,0,'UI')} no dia 0 (até o 7º dia após a 1ª vacina; depois, contraindicado). Infiltrar o máximo possível dentro e ao redor das lesões; o restante IM em grupo muscular próximo.`,
 'Reexposição em quem já fez esquema completo: em geral 2 doses de vacina (dias 0 e 3), sem soro.',
 'Notificar (ficha de atendimento antirrábico) e encaminhar à unidade de referência do município.'],
alta:['Lavar o ferimento com água e sabão 2x/dia; voltar se vermelhidão, calor, pus ou febre','Cartão com datas das próximas doses da vacina (dias 3, 7 e 14)','Observar o animal por 10 dias e avisar a unidade se ele adoecer, sumir ou morrer']},

{id:'mpox',t:'Mpox: suspeita, isolamento e notificação',g:'Pele',f:['a','vd'],kw:'mpox monkeypox varíola dos macacos vesícula pústula umbilicada isolamento notificação',
rx:w=>['<b>Suspeitar:</b> lesão de mucosa e/ou erupção aguda (única ou múltipla), proctite ou edema peniano, com ou sem febre, cefaleia, mialgia e linfadenopatia. Lesões profundas, bem delimitadas, com umbilicação central, evoluindo mácula → pápula → vesícula → pústula → crosta (fases podem coexistir). Incubação 3–16 dias (até 21).',
 '<b>Isolar já:</b> fluxo separado desde a triagem, quarto privativo com porta fechada. Precaução padrão + contato + gotículas (máscara cirúrgica, avental, luvas, óculos); procedimento gerador de aerossol: N95 e, se possível, pressão negativa. Paciente com máscara e lesões cobertas.',
 '<b>Notificar em até 24 h</b> (e-SUS Sinan) e avisar o CIEVS/epidemiologia — sem esperar o resultado.',
 '<b>Coleta:</b> swab seco de vesícula/pústula (2 swabs; crostas: até 4), tubo seco sem meio, sem perfurar vesículas; refrigerar 2–8 °C (ou −20 °C em até 1 h) e enviar ao LACEN em até 72 h. PCR em tempo real.',
 '<b>Tratamento sintomático:</b> dipirona/paracetamol, anti-histamínico se prurido, cuidado das lesões (água e sabão, não romper), analgesia da proctite (lidocaína gel, laxante), antibiótico só se infecção secundária. Testar HIV, sífilis e outras IST.',
 '<b>Internar:</b> gestante, imunossuprimido (HIV com CD4 &lt; 200), criança pequena, lesões extensas/oculares, dor incontrolável, desidratação, complicação (pneumonia, encefalite, sepse).',
 '<b>Casa:</b> isolamento até cicatrização completa (sem crostas e com pele nova) — até ~28 dias; atestado; acompanhamento pela UBS. Contatos: monitorar temperatura 2x/dia por 21 dias.',
 'Vacina (JYNNEOS, 2 doses com 28 dias): pré-exposição em grupos prioritários; pós-exposição de médio/alto risco em até 4 dias (até 14 se assintomático).']}
);

PED.push(
{id:'ce',t:'Ingestão de corpo estranho (bateria, ímã, moeda)',g:'Emergências',f:['l','a'],p:1,kw:'corpo estranho bateria botão ímã moeda engoliu ingestão endoscopia',
fl:w=>['<b>RX</b> cervical, tórax e abdome (AP e perfil): moeda × bateria (bateria tem <b>duplo halo</b> no AP e <b>degrau</b> no perfil). Radiotransparente ou suspeita de perfuração: TC.',
 {q:'Onde está e o que é?',b:[['Bateria no esôfago','EDA em até 2 h (emergência). Enquanto isso, se &gt; 1 ano e ingestão &lt; 12 h: mel 10 mL a cada 10 min (máx. 6 doses) ou sucralfato 1 g/10 mL 10 mL a cada 10 min (máx. 3) — sem atrasar a EDA'],['Bateria no estômago','Retirada urgente (&lt; 24 h); imediata se sintomas, ímã junto ou risco de impactação. Abaixo do duodeno: RX em 48 h e 10–14 dias'],['Pontiagudo/cortante','Esôfago ou estômago: EDA de emergência. Abaixo do duodeno: internar, RX diário; cirurgia se não progredir em 72 h ou sintomas'],['≥ 2 ímãs ou ímã + metal','Esôfago/estômago: retirada urgente. Abaixo: observação clínica e RX seriado; cirurgia se não progredir'],['Moeda/rombo no esôfago','Sintomático: retirada imediata; assintomático: em até 24 h'],['Rombo no estômago &lt; 2,5 cm e &lt; 6 cm','Assintomático: expectante (RX em 2–4 semanas se moeda persistir no estômago). Maior que isso: EDA em 24 h'],['Bolo alimentar','Obstrução total (não engole saliva): EDA imediata; parcial: até 24 h. Biopsiar (esofagite eosinofílica)']]}],
rx:w=>['Jejum para a EDA, hidratação, analgesia. Não induzir vômito, não dar laxante "para empurrar".',
 `IBP se lesão esofágica: omeprazol 1 mg/kg/dia = ${cm(w,40,0,'mg')}. Antibiótico se lesão moderada/grave ou perfuração: ceftriaxona 100 mg/kg/dia = ${cm(50*w,2000,0,'mg')} 12/12h ou ampicilina-sulbactam 100 mg/kg/dia ÷ 6/6h.`,
 'Após retirar bateria com lesão: esofagograma/TC em 1–2 dias; lesão moderada/grave: internar ≥ 7 dias, dieta por sonda; sinal de perfuração/fístula: cirurgia, internação ≥ 21 dias. Hematêmese tardia = fístula para grande vaso (emergência).',
 'Cirurgia: perfuração, obstrução, fístula; pontiagudo parado &gt; 3 dias; outros parados &gt; 1 semana.'],
alta:['Expectante: dieta normal, observar fezes; voltar se dor abdominal, vômitos, sangue nas fezes ou vômito, febre, recusa alimentar, dificuldade de engolir','Manter baterias, ímãs e objetos pequenos fora do alcance; tampas de pilha com parafuso']},

{id:'psiq',t:'Emergências psiquiátricas na criança e no adolescente',g:'Emergências',f:['v','l','a'],p:1,kw:'agitação psicose suicídio automutilação contenção haloperidol risperidona criança adolescente',
rx:w=>['<b>Segurança primeiro:</b> retirar objetos perigosos, ambiente calmo, poucos estímulos, equipe junto; avaliar risco de auto e heteroagressão e de fuga.',
 '<b>Antes de chamar de psiquiátrico:</b> glicemia, SatO₂, sinais vitais, exame neurológico — intoxicação/abstinência, TCE, infecção (encefalite), hipoxemia, hipoglicemia, distúrbio metabólico, convulsão, dor.',
 '<b>Entrevista:</b> criança — pais primeiro e depois a criança, linguagem simples. Adolescente — primeiro a sós, depois com os pais. Sigilo não vale diante de risco ou violência (Conselho Tutelar).',
 '<b>Risco de suicídio — perguntar diretamente:</b> "já pensou que seria melhor não acordar?", "pensou em acabar com sua vida?", "pensou em como faria?", "tem um plano?". Avaliar plano, letalidade, acesso a meios, tentativa prévia, uso de álcool, suporte familiar.',
 '<b>Desescalada verbal (1ª escolha):</b> falar calmo e simples, validar sentimentos, não bloquear saídas, manter distância, limites claros.',
 '<b>Medicação</b> (preferir VO; IM se recusa/risco): ver tabela pelo peso. Objetivo: tranquilo, não sedado demais.',
 '<b>Contenção física:</b> só se falha da desescalada e risco iminente, pelo menor tempo, com equipe treinada, monitorização e registro.',
 '<b>Internar:</b> alto risco suicida, tentativas progressivamente mais graves, psicose grave/mania, intoxicação ou delirium, incapacidade de autocuidado, família sem condição de proteger, necessidade de medicação parenteral.',
 'Sempre: tratar lesões (automutilação → tétano), acionar psiquiatria, notificar violência/tentativa de suicídio, documentar e orientar a família (retirar medicamentos e armas de casa).'],
html:w=>table({h:['Droga','Dose','Para '+fmt(w)+' kg','Observação'],r:[
 ['Risperidona 1 mg/mL (sol.) ou cp 1 mg','0,25–1 mg VO (até 2 mg em adolescente)',w<25?c(0.25,2,'mg')+'–'+c(0.5,1,'mg'):c(0.5,1,'mg')+'–'+c(1,0,'mg'),'Boa 1ª opção VO; repetir em 60 min'],
 ['Haloperidol 5 mg/mL IM / 2 mg/mL gotas','0,025–0,075 mg/kg (1–3 mg/dose; máx. 0,15 mg/kg/dia)',cr(0.025*w,Math.min(0.075*w,5),1,'mg'),'Nunca EV; distonia → biperideno/difenidramina'],
 ['Olanzapina cp 5/10 mg (ODT)','0,1 mg/kg (máx. 10 mg)',cm(0.1*w,10,1,'mg'),'Não associar a benzodiazepínico IM'],
 ['Clorpromazina 25 mg/5 mL IM / 40 mg/mL gotas','0,5–1 mg/kg/dose (máx. 75 mg/dia)',cr(0.5*w,Math.min(w,25),0,'mg'),'Hipotensão; muitas interações'],
 ['Prometazina 50 mg/2 mL IM','0,5–1 mg/kg (máx. 25–50 mg); &gt; 2 anos',cr(0.5*w,Math.min(w,50),0,'mg'),'Associada ao haloperidol IM; evitar no delirium'],
 ['Midazolam 15 mg/3 mL IM','0,1–0,15 mg/kg (máx. 5–10 mg)',cr(0.1*w,Math.min(0.15*w,10),1,'mg'),'Ansiedade/agitação sem psicose; monitorizar'],
 ['Diazepam cp 5/10 mg','0,1–0,3 mg/kg VO (máx. 10 mg)',cr(0.1*w,Math.min(0.3*w,10),1,'mg'),'Abstinência alcoólica; depressão respiratória com outros sedativos'],
 ['Ziprasidona 20 mg IM','0,1–0,2 mg/kg (máx. 20 mg)',cr(0.1*w,Math.min(0.2*w,20),1,'mg'),'Checar QTc']]}),
al:['Agitação + febre, rigidez, rebaixamento: síndrome neuroléptica maligna, encefalite ou intoxicação — não é quadro psiquiátrico.']},

{id:'parada',t:'Ficha de parada pediátrica (sinais vitais e drogas em mL)',g:'Emergências',f:['v'],p:1,kw:'ficha de parada pcr criança sinais vitais normais pressão frequência cardíaca respiratória drogas',
html:w=>{const age=(typeof tuboPed=='function')?tuboPed(w):0;
 const vit=table({h:['Idade','FC acordado','FR','PAS (± 2 DP)','PAM mínima'],r:[['RN–3 meses','85–205','30–50','60–80','40'],['3 m–1 ano','100–190','26–40','70–90','45'],['1–2 anos','100–190','24–30','~96','50'],['2–5 anos','60–140','20–30','~100','50'],['6–10 anos','60–140','18–24','100–107','55'],['&gt; 10 anos','60–100','16–20','110–120','60']]});
 const L=(dose,conc,dil=1)=>dose/conc*dil;
 const drugs=table({h:['Droga (apresentação)','Dose','Preparo','Fazer ('+fmt(w)+' kg)'],r:[
 ['Adrenalina 1 mg/mL — EV/IO','0,01 mg/kg (máx. 1 mg)','1 mL + 9 mL AD (0,1 mg/mL)',pcm(w/10,10,1)],
 ['Adrenalina — via cânula','0,1 mg/kg','pura',pcm(0.1*w,2.5,1)],
 ['Adenosina 3 mg/mL — 1ª / 2ª','0,1 mg/kg (máx. 6) / 0,2 mg/kg (máx. 12)','pura, bolus + flush 5–10 mL SF',pcm(w/30,2,2)+' / '+pcm(w/15,4,2)],
 ['Amiodarona 50 mg/mL','5 mg/kg (máx. 300 mg)','pura em bolus na PCR; em 20–60 min com pulso',pcm(0.1*w,6,1)],
 ['Lidocaína 2% (20 mg/mL)','1 mg/kg','pura',pcm(w/20,5,2)],
 ['Atropina 0,25 mg/mL','0,02 mg/kg (mín. 0,1; máx. 0,5 mg)','pura',c(Math.min(Math.max(0.02*w,0.1),0.5)/0.25,1,'mL')],
 ['Bicarbonato 8,4% (1 mEq/mL)','1 mEq/kg','1 mL + 1 mL AD (4,2%)',pcm(2*w,100,0)],
 ['Gluconato de cálcio 10%','60–100 mg/kg (máx. 2 g)','1 mL + 1 mL AD, lento',cr(Math.min(1.2*w,40),Math.min(2*w,40),1,'mL')+' da diluição'],
 [w<5?'Glicose 10%':'Glicose 25%',w<5?'0,2 g/kg':'0,5 g/kg',w<5?'G50% 1 + 4 AD':'G50% 1 + 1 AD',w<5?pc(2*w,0):pcm(2*w,50,0)],
 ['Sulfato de magnésio 50%','25–50 mg/kg (máx. 2 g) — torsades/asma','diluir em SF, 10–20 min',cr(0.05*w,Math.min(0.1*w,4),1,'mL')],
 ['Midazolam 5 mg/mL','0,1–0,2 mg/kg','1 mL + 4 mL AD (1 mg/mL)',cr(0.1*w,Math.min(0.2*w,10),1,'mL')],
 ['Fentanil 50 mcg/mL','1–2 mcg/kg','1 mL + 4 mL AD (10 mcg/mL)',cr(0.1*w,Math.min(0.2*w,10),1,'mL')],
 ['Cetamina 50 mg/mL','1–2 mg/kg','1 mL + 4 mL AD (10 mg/mL)',cr(0.1*w,Math.min(0.2*w,15),1,'mL')],
 ['Rocurônio 10 mg/mL','1 mg/kg','puro',pcm(0.1*w,10,1)],
 ['Morfina 10 mg/mL','0,1 mg/kg','1 mL + 9 mL AD (1 mg/mL)',pcm(0.1*w,5,1)],
 ['Naloxona 0,4 mg/mL','0,1 mg/kg (máx. 2 mg)','pura',pcm(0.25*w,5,2)],
 ['Flumazenil 0,1 mg/mL','0,01–0,02 mg/kg (máx. 0,2 mg/dose)','puro',pcm(0.1*w,2,1)],
 ['Desfibrilação','2 J/kg → 4 J/kg → até 10 J/kg','',cm(2*w,200,0,'J')+' → '+cm(4*w,200,0,'J')],
 ['Cardioversão sincronizada','0,5–1 J/kg → 2 J/kg','',cr(0.5*w,w,0,'J')]]});
 return '<h4 style="margin:6px 0">Sinais vitais normais</h4>'+vit+'<h4 style="margin:12px 0 6px">Drogas da parada e da IOT</h4>'+drugs+'<p class="note">Tubo, lâmina e fixação: Sedação e analgesia ▸ IOT na criança. Drogas contínuas: seringa de 24 mL.</p>'}}
);

/* ---------- CAD pediátrica: protocolo de hidratação em 36 h com cálculo pelo peso ---------- */
(function(){const cd=PED.find(t=>t.id=='cadped');if(!cd)return;
const hs=w=>w<=10?100*w:w<=20?1000+50*(w-10):1500+20*(w-20);
cd.blocks=[['Prescrição pelo peso (1ª hora → 36 h)',w=>{const exp=Math.min(10*w,1000),vt=100*w,h=hs(w),v12=vt/2-exp+h/2,v24=vt/2+h,k12=v12/1000*30,k24=v24/1000*30;
 return H(`# 1ª HORA — EXPANSÃO
SF 0,9% §exp§ ML EV EM 1 H (10 ML/KG, MÁX. 1.000 ML) — REPETIR SE MÁ PERFUSÃO; CHOQUE: 20 ML/KG EM BOLUS
  SE K < 4,5: ACRESCENTAR KCL 10% §kexp§ ML NA EXPANSÃO (20 MEQ/L)
GLICEMIA CAPILAR APÓS A EXPANSÃO

# A PARTIR DA 2ª HORA — INSULINA
INSULINA REGULAR 100 UI + SF 0,9% 100 ML (1 UI/ML) - CORRER §ins§ ML/H (0,1 UI/KG/H) EM BIC
  LAVAR O EQUIPO COM A SOLUÇÃO; TROCAR A SOLUÇÃO A CADA 6 H

# HIDRATAÇÃO EM 36 H (SF 0,9% OU RINGER; SF 0,45% SE NA CORRIGIDO > 150)
PRIMEIRAS 12 H: §v12§ ML (= §r12§ ML/H) + KCL 10% §k12m§ ML (30 MEQ/L) SE K < 6 E DIURESE PRESENTE
PRÓXIMAS 24 H: §v24§ ML (= §r24§ ML/H) + KCL 10% §k24m§ ML

# GLICOSE
GLICEMIA < 250: ACRESCENTAR GLICOSE 50% 10 ML A CADA 100 ML DO SORO RESTANTE (SORO A 5%) — NÃO RETIRAR DEPOIS
HIPOGLICEMIA (< 70): GLICOSE 10% (G50% 20 ML + AD 80 ML) - FAZER §g10§ ML EM BOLUS
QUEDA > 90 MG/DL/H: REDUZIR INSULINA PARA §i07§ → §i05§ → §i02§ ML/H

# CONTROLES
GLICEMIA CAPILAR 1/1H | SSVV E NEUROLÓGICO 1/1H | GASOMETRIA VENOSA, NA, K 2/2H (4/4H QUANDO MELHORAR) | CETONÚRIA 2/2H
SÓ DESLIGAR A BOMBA COM PH > 7,3 E HCO3 > 15`,
 {exp:c(exp,0),kexp:c(exp/1000*20/1.34,1),ins:c(0.1*w,1),v12:c(Math.max(v12,0),0),r12:c(Math.max(v12,0)/12,0),k12m:c(k12/1.34,1),v24:c(v24,0),r24:c(v24/24,0),k24m:c(k24/1.34,1),g10:c(2*w,0),i07:c(0.07*w,1),i05:c(0.05*w,1),i02:c(0.02*w,1)})}],
 ['Transição para insulina SC (CAD resolvida)',w=>H(`INSULINA REGULAR §r01§ UI SC (0,1 UI/KG) E MANTER A BOMBA POR MAIS 30-60 MIN
JÁ TRATADO: MANTER A DOSE PRÉVIA (CONTROLE RUIM: +10-20%)
PRIMODESCOMPENSAÇÃO: NPH 0,5 UI/KG/DIA = §nph§ UI/DIA ÷ 3 APLICAÇÕES (§nph3§ UI CADA)
  + REGULAR ANTES DE CAFÉ, ALMOÇO E JANTAR: HGT 70-150 → §r1§ UI | 151-250 → §r2§ UI | > 250 → §r3§ UI`,{r01:c(0.1*w,1),nph:c(0.5*w,0),nph3:c(0.5*w/3,1),r1:c(0.1*w,1),r2:c(0.2*w,1),r3:c(0.3*w,1)})]];
cd.fix=['Diagnóstico: glicemia &gt; 200 + pH venoso &lt; 7,3 e/ou HCO₃ &lt; 15 + cetonemia/cetonúria. Leve pH &lt; 7,3 (HCO₃ &lt; 15), moderada &lt; 7,2 (&lt; 10), grave &lt; 7,1 (&lt; 5). Pode vir com glicemia normal se vômitos/jejum.','Exames: glicemia, gasometria venosa, Na, K, Cl, ureia, creatinina, hemograma (leucocitose é esperada), urina, cetonemia, ECG. Culturas só se febre/suspeita de infecção.','Na corrigido = Na + 2 × (glicemia − 100) ÷ 100 · ânion gap = Na − (Cl + HCO₃), normal 12 ± 4 · osmolalidade efetiva = 2 × Na + glicemia ÷ 18.','Potássio: K &lt; 4,5 → já na expansão; 4,5–6 → após a expansão; &gt; 6 → adiar até &lt; 6. Só com diurese. KCl 10% = 1,34 mEq/mL.','Bicarbonato só se pH &lt; 6,9/HCO₃ &lt; 5 ou hipercalemia com repercussão: 1–2 mEq/kg EV em 1 h.','Edema cerebral (cefaleia, bradicardia, HAS, rebaixamento, vômitos, queda da saturação): reduzir o soro a 1/3, manitol 0,5–1 g/kg em 20 min (repetir em 30–60 min) ou NaCl 3% 3,5–5 mL/kg em 10–15 min; TC só após estabilizar.','Hiperglicemia + cetonúria SEM acidose: expansão e direto para o esquema SC.','Liberar dieta quando acordado e aceitando.'];
})();
{const cd=PED.find(t=>t.id=='cadped');if(cd)cd.rx=w=>[`<b>1ª hora:</b> SF 0,9% 10 mL/kg = ${cm(10*w,1000,0,'mL')} (choque: 20 mL/kg em bolus).`,`<b>2ª hora:</b> insulina regular EV 0,1 UI/kg/h = ${c(0.1*w,1,'UI/h')} sem bolus + hidratação em 36 h (reposição 100 mL/kg: metade em 12 h, metade em 24 h, somada à manutenção de Holliday-Segar) com potássio 30 mEq/L.`,`Glicemia &lt; 250: soro passa a ter glicose 5%; ajustar a insulina, não suspender, até pH &gt; 7,3 e HCO₃ &gt; 15.`,'Prescrição completa calculada no bloco abaixo.'];}
const _biAih=buildIdx;buildIdx=function(){_biAih();AIH.forEach(r=>IDX.push({n:r[1]+' — '+r[2],s:'Procedimentos + CID (AIH)',h:'#aih/'+r[2],x:norm(r.join(' '))}))};
