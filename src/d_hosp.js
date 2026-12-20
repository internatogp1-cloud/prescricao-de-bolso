/* ================= MODELOS DO HOSPITAL (formato em mL: "1 amp + X mL AD") ================= */
// H: escapa e troca §chave§ por valor calculado (destaque)
function H(s,v={}){return esc(s).replace(/§(\w+)§/g,(m,k)=>v[k]!==undefined?v[k]:m)}
const hw=()=>S.w;
function hnfPeso(w){return w>70?'8/8H':'12/12H'}
function iotAdulto(w){
 const fen=w*2/50, lido=w*1.5/20, ket=w*1.5/10, prop=w*1.5/10, sux=w*1.5/10, roc=w*1.2/10;
 return H(`# IOT EM SEQUÊNCIA RÁPIDA — §w§ KG
1) NORADRENALINA 4MG/4ML - 4 AMP + 234 ML SG 5% (64 MCG/ML), EV, EM BIC, ACM (DEIXAR PRONTA)
2) FENTANIL 50 MCG/ML - FAZER §fen§ ML (2 MCG/KG), EV, PURO, 3 MIN ANTES — OMITIR SE INSTÁVEL
3) LIDOCAÍNA 2% (20 MG/ML) - FAZER §lido§ ML (1,5 MG/KG), EV, PURO, ACM (OPCIONAL)
4) CETAMINA 50 MG/ML - 2 ML + 8 ML SF 0,9% (10 MG/ML) - FAZER §ket§ ML (1,5 MG/KG), EV, ACM
   OU PROPOFOL 10 MG/ML - FAZER §prop§ ML (1,5 MG/KG), EV, ACM (EVITAR SE HIPOTENSO)
5) SUCCINILCOLINA 100 MG - 1 FR + 10 ML AD (10 MG/ML) - FAZER §sux§ ML (1,5 MG/KG), EV, ACM
   OU ROCURÔNIO 10 MG/ML - FAZER §roc§ ML (1,2 MG/KG), EV, PURO, ACM`,
 {w:fmt(w),fen:c(fen,1),lido:c(lido,1),ket:c(ket,1),prop:c(prop,1),sux:c(sux,1),roc:c(roc,1)})}

const HOSP=[
/* ---------- Medicação rápida no PS ---------- */
{id:'analg',t:'Analgesia, antiespasmódico e anti-inflamatório',g:'Medicação rápida no PS (adulto)',kw:'dipirona buscopan tramadol morfina tenoxicam cetoprofeno diclofenaco',blocks:[
['Analgésicos',`DIPIRONA 500 MG/ML (AMP 2 ML) - 01 AMP + 08 ML AD, EV, AGORA
DIPIRONA 500 MG/ML (AMP 2 ML) - 01 AMP + 08 ML AD, EV, 6/6H, SE DOR OU TAX ≥ 37,8 ºC
DIPIRONA 500 MG/ML (AMP 2 ML) - 01 AMP, IM, AGORA
ESCOPOLAMINA + DIPIRONA (4 MG/ML + 500 MG/ML) - 01 AMP (5 ML) + 15 ML AD, EV LENTO, AGORA
ESCOPOLAMINA 20 MG/ML (BUSCOPAN SIMPLES) - 01 AMP + 19 ML AD, EV LENTO, 8/8H, SN
TRAMADOL 50 MG/ML - 02 ML (100 MG) + 100 ML SF 0,9%, EV, CORRER EM 30-60 MIN (32 GTS/MIN), 8/8H, ACM
MORFINA 10 MG/ML - 01 AMP + 09 ML AD (1 MG/ML) - FAZER 03 ML, EV LENTO, ACM
NALOXONA 0,4 MG/ML - 01 AMP, EV OU IM, SE DEPRESSÃO RESPIRATÓRIA POR OPIOIDE`],
['Anti-inflamatórios',`TENOXICAM 20 MG - 01 FR + 10 ML AD, EV, AGORA
CETOPROFENO 100 MG - 01 FR + 100 ML SF 0,9%, EV, 40 GTS/MIN (LENTO), AGORA
DICLOFENACO SÓDICO 25 MG/ML - 01 AMP (3 ML = 75 MG), IM, AGORA`]],
fix:['Tramadol: no Dirceu/HUT só tem ampola de 50 mg/mL (2 mL = 100 mg).','Evitar AINE de horário em doença renal e úlcera.']},

{id:'antiem',t:'Antieméticos, protetor gástrico e corticoide',g:'Medicação rápida no PS (adulto)',kw:'bromoprida ondansetrona plasil omeprazol dexametasona hidrocortisona',blocks:[
['Antieméticos',`BROMOPRIDA 5 MG/ML (AMP 2 ML) - 01 AMP + 18 ML AD, EV, AGORA
BROMOPRIDA 5 MG/ML (AMP 2 ML) - 01 AMP + 18 ML AD, EV, ATÉ 8/8H, SE NÁUSEAS OU VÔMITOS
BROMOPRIDA 5 MG/ML (AMP 2 ML) - 01 AMP, IM, AGORA
METOCLOPRAMIDA 5 MG/ML - 01 AMP, IM, AGORA
ONDANSETRONA 2 MG/ML (AMP 4 ML = 8 MG) - 01 AMP + 100 ML SF 0,9%, EV, 8/8H, SN
DIMENIDRATO + PIRIDOXINA (AMP EV) - 01 AMP + 100 ML SF 0,9%, EV, 8/8H, SN`],
['Protetor gástrico',`OMEPRAZOL 40 MG - 01 FR + 10 ML DILUENTE, EV, 24/24H (EV SÓ SE HDA OU VM)
OMEPRAZOL 20 MG - 01 CP, VO, 1X/DIA EM JEJUM
# HDA: OMEPRAZOL 40 MG - 02 FR (80 MG) + 100 ML SF 0,9%, EV, AGORA (ATAQUE)
# HDA: OMEPRAZOL 40 MG - 01 FR + 10 ML DILUENTE, EV, 12/12H`],
['Corticoide e anti-histamínico',`DEXAMETASONA 4 MG/ML (AMP 2,5 ML = 10 MG) - 01 AMP + 7,5 ML AD, EV, AGORA
HIDROCORTISONA 100 MG - 01 FR + 10 ML AD, EV, AGORA
HIDROCORTISONA 500 MG - 01 FR + 10 ML AD, EV, AGORA
PROMETAZINA 50 MG/2 ML - 01 AMP, IM, AGORA
DEXCLORFENIRAMINA 2 MG - 01 CP, VO, AGORA`]],
fix:['Ondansetrona no Brasil é 2 mg/mL (amp 2 mL = 4 mg ou 4 mL = 8 mg). A lista do Dirceu escreve "4 mg/mL".','Omeprazol EV só para HDA ou paciente em VM (regra do guia do hospital).','Procinético (bromoprida/metoclopramida): nunca em neoplasia de TGI; perguntar sobre extrapiramidal prévio.']},

{id:'resp',t:'Nebulização e crise de asma/DPOC',g:'Medicação rápida no PS (adulto)',kw:'nebulização berotec atrovent aerolin kit asma',blocks:[
['Kit asma (3 sessões)',`NBZ: SF 0,9% 5 ML + FENOTEROL (BEROTEC) 10 GOTAS + IPRATRÓPIO (ATROVENT) 40 GOTAS, VIA INALATÓRIA, 20/20 MIN (3 SESSÕES)
HIDROCORTISONA 100 MG - 01 FR + 10 ML AD, EV, AGORA
SULFATO DE MAGNÉSIO 50% - 04 ML (2 G) + 100 ML SF 0,9%, EV, EM 20-30 MIN (CRISE GRAVE)
SALBUTAMOL SPRAY 100 MCG - 4 A 8 JATOS COM ESPAÇADOR, 20/20 MIN (ALTERNATIVA À NBZ)`]],
fix:['Ipratrópio no adulto: 20–40 gotas por NBZ (0,25 mg/mL; 40 gotas = 0,5 mg). Os modelos antigos traziam 10 gotas, abaixo da dose usual.','Fenoterol 5 mg/mL: 10–20 gotas por NBZ no adulto.']},

{id:'cardio',t:'Anti-hipertensivos, antiarrítmicos e cardiologia',g:'Medicação rápida no PS (adulto)',kw:'hidralazina clonidina metoprolol furosemida amiodarona adenosina atropina cedilanide',blocks:[
['Pressão e congestão',`HIDRALAZINA 20 MG/ML - 01 ML + 09 ML AD (2 MG/ML) - FAZER 2,5 ML (5 MG), EV, AGORA
CLONIDINA 150 MCG/ML - 01 ML + 09 ML AD, EV LENTO, AGORA
METOPROLOL 1 MG/ML (AMP 5 ML) - 05 ML, EV LENTO EM 2-5 MIN, ATÉ 3 DOSES 5/5 MIN
FUROSEMIDA 20 MG/2 ML - 01 AMP + 08 ML AD, EV, AGORA
FUROSEMIDA 20 MG/2 ML - 02 AMP, EV, ÀS 8H E 14H (EVITAR DOSE NOTURNA)
NITROPRUSSIATO 50 MG/2 ML - 01 AMP + 248 ML SG 5% (200 MCG/ML), EV, EM BIC, ACM — PROTEGER DA LUZ
NITROGLICERINA 25 MG/5 ML - 02 AMP + 240 ML SF 0,9% (200 MCG/ML), EV, EM BIC: INICIAR 1,5 ML/H (5 MCG/MIN), MÁX 60 ML/H`],
['Arritmias',`ADENOSINA 6 MG/2 ML - 01 AMP, EV EM BOLUS RÁPIDO + FLUSH 20 ML SF 0,9% COM ELEVAÇÃO DO MEMBRO; SE NÃO REVERTER: 02 AMP (12 MG)
AMIODARONA 150 MG/3 ML - 01 AMP + 100 ML SG 5%, EV, EM 10 MIN (ATAQUE)
AMIODARONA 150 MG/3 ML - 06 AMP (18 ML) + 232 ML SG 5% (3,6 MG/ML), EV, EM BIC 10 ML/H (MANUTENÇÃO 24H)
DESLANOSÍDEO 0,4 MG/2 ML - 01 ML + 08 ML AD, EV LENTO (1/2 AMP SE DRC)
ATROPINA 0,5 MG/ML - 02 AMP (1 MG), EV EM BOLUS, 3/3-5/5 MIN (MÁX 3 MG)
ATROPINA 0,25 MG/ML - 04 AMP (1 MG), EV EM BOLUS, 3/3-5/5 MIN (MÁX 3 MG)`]],
fix:['Clonidina: o modelo antigo dizia "PAS ≥ 160 ou PAS ≥ 110"; o segundo é PAD ≥ 110.','Guia do hospital: não prescrever anti-hipertensivo "se PA > X"; tratar dor/ansiedade e ajustar a medicação de horário.','Atropina 8 ampolas 15/15 min é para intoxicação por organofosforado, não para bradicardia.']},

{id:'neuro-psi',t:'Convulsão, agitação e antídotos',g:'Medicação rápida no PS (adulto)',kw:'diazepam fenitoína fenobarbital haloperidol clorpromazina flumazenil',blocks:[
['Anticonvulsivantes',`DIAZEPAM 5 MG/ML (AMP 2 ML) - 01 AMP, EV LENTO, AGORA (PODE REPETIR EM 5 MIN, ATÉ 3X)
MIDAZOLAM 5 MG/ML - 02 ML (10 MG), IM, AGORA (SEM ACESSO VENOSO)
FENITOÍNA 50 MG/ML (AMP 5 ML) - §fa§ ML (20 MG/KG = §fmg§ MG) + 250 ML SF 0,9%, EV, EM 30-40 MIN (NÃO DILUIR EM SG)
FENITOÍNA 50 MG/ML - 02 ML + 18 ML AD, EV, 8/8H (MANUTENÇÃO 100 MG)
FENOBARBITAL 100 MG/ML (AMP 2 ML) - §fb§ ML (20 MG/KG = §fmg§ MG) + 200 ML SF 0,9%, EV, EM 30-40 MIN
FENOBARBITAL 100 MG/ML (AMP 2 ML) - 01 AMP, IM`],
['Agitação e antídotos',`HALOPERIDOL 5 MG/ML - 01 AMP, IM, AGORA
CLORPROMAZINA 25 MG/5 ML - 01 ML (5 MG) + 100 ML SF 0,9%, EV, EM 1 HORA (ATENÇÃO: HIPOTENSÃO)
FLUMAZENIL 0,5 MG/5 ML - 01 AMP + 15 ML SG 5% (0,025 MG/ML) - FAZER 04 ML (0,1 MG) A CADA MINUTO, MÁX 02 AMP
NALOXONA 0,4 MG/ML - 01 AMP, EV, REPETIR 2-3 MIN ACM`]].map(b=>[b[0],w=>H(b[1],{fa:c(w*20/50,1),fb:c(w*20/100,1),fmg:c(w*20,0)})]),
fix:['Fenitoína: infusão máxima de 50 mg/min (1 mg/kg/min); só em SF.','Fenobarbital é ampola de 200 mg/2 mL (100 mg/mL).']},

{id:'atb-hosp',t:'Antibióticos: diluições usadas no hospital',g:'Medicação rápida no PS (adulto)',kw:'ceftriaxona cefepime tazocin meropenem vancomicina oxacilina clindamicina',blocks:[
['Antibióticos EV',`CEFTRIAXONA 1 G - 02 FR + 10 ML AD (OU 100 ML SF 0,9%), EV, 24/24H (D1/7)
CEFTRIAXONA 1 G - 01 FR + 10 ML AD, EV, 12/12H (D1/7)
CEFALOTINA 1 G - 01 FR + 10 ML AD, EV, 6/6H
CEFEPIME 2 G - 01 FR + 100 ML SF 0,9%, EV, 8/8H
CEFTAZIDIMA 2 G - 01 FR + 100 ML SF 0,9%, EV, 8/8H
PIPERACILINA + TAZOBACTAM 4,5 G - 01 FR + 100 ML SF 0,9%, EV, 6/6H
MEROPENEM 1 G - 01 FR + 100 ML SF 0,9%, EV, 8/8H
VANCOMICINA 1 G - 01 FR + 250 ML SF 0,9%, EV, EM 1-2 H, 12/12H (AJUSTAR PELA FUNÇÃO RENAL)
OXACILINA 500 MG - 04 FR (2 G) + 100 ML SF 0,9%, EV, 4/4H
CLINDAMICINA 600 MG - 01 AMP + 100 ML SF 0,9%, EV, 6/6H
METRONIDAZOL 500 MG/100 ML - 01 BOLSA, EV, 8/8H
AZITROMICINA 500 MG - 01 FR + 250 ML SF 0,9%, EV, 24/24H (OU 01 CP VO 1X/DIA)
CLARITROMICINA 500 MG - 01 FR + 250 ML SF 0,9%, EV, 12/12H
CIPROFLOXACINO 400 MG/200 ML - 01 BOLSA, EV, 12/12H
LEVOFLOXACINO 500 MG/100 ML - 01 BOLSA, EV, EM 1 H, 24/24H
GENTAMICINA 80 MG/2 ML - 03 AMP + 100 ML SF 0,9%, EV, 24/24H
AMPICILINA + SULBACTAM 3 G - 01 FR + 100 ML SF 0,9%, EV, 6/6H
PENICILINA G BENZATINA 1.200.000 UI - IM, REGIÃO GLÚTEA`]],
fix:['Guia do hospital: 1º dia dose cheia; corrigir pela função renal após 24 h. Sempre escrever o dia do ATB (D3/7).','Ceftriaxona dilui em AD; a maioria dos outros em 100 mL SF 0,9%.','Vancomicina: concentração final ≤ 5 mg/mL — 1 g em 250 mL (o guia escreve "4–6 mg/dL", mas é mg/mL).']},

{id:'bic',t:'Drogas em BIC usadas no PS',g:'Medicação rápida no PS (adulto)',kw:'noradrenalina dopamina dobutamina sedação midazolam fentanil heparina insulina',blocks:[
['Vasoativas',`NORADRENALINA 4 MG/4 ML - 04 AMP + 234 ML SG 5% (64 MCG/ML), EV, EM BIC, ACM (0,1 MCG/KG/MIN = §nora§ ML/H)
DOPAMINA 50 MG/10 ML - 05 AMP + 200 ML SF 0,9% (1 MG/ML), EV, EM BIC, ACM (5 MCG/KG/MIN = §dopa§ ML/H)
DOBUTAMINA 250 MG/20 ML - 01 AMP + 230 ML SF 0,9% (1 MG/ML), EV, EM BIC, ACM (5 MCG/KG/MIN = §dobu§ ML/H)
ADRENALINA 1 MG/ML - 06 AMP + 94 ML SF 0,9% (60 MCG/ML), EV, EM BIC (1 MCG/MIN = 1 ML/H)`],
['Sedação contínua',`MIDAZOLAM 5 MG/ML - 30 ML (150 MG) + FENTANIL 50 MCG/ML - 20 ML (1.000 MCG) + 200 ML SF 0,9%, EV, EM BIC, ACM
  (CADA ML = 0,6 MG DE MIDAZOLAM + 4 MCG DE FENTANIL; 10 ML/H = 6 MG/H + 40 MCG/H)
MIDAZOLAM 5 MG/ML - 30 ML (150 MG) + 120 ML SG 5% (1 MG/ML), EV, EM BIC, ACM`],
['Heparina plena e insulina',`HEPARINA 25.000 UI/5 ML - 01 AMP + 100 ML SG 5% (≈ 240 UI/ML) - FAZER §hbol§ ML EV (BOLUS 80 UI/KG)
HEPARINA 25.000 UI/5 ML - 01 AMP + 245 ML SG 5% (100 UI/ML), EV, EM BIC §hman§ ML/H (18 UI/KG/H), AJUSTAR PELO TTPA
INSULINA REGULAR 100 UI - 01 ML + 99 ML SF 0,9% (1 UI/ML), EV, EM BIC (0,1 UI/KG/H = §ins§ ML/H), HGT 1/1H`]].map(b=>[b[0],w=>H(b[1],{nora:c(0.1*w*60/64,1),dopa:c(5*w*60/1000,1),dobu:c(5*w*60/1000,1),hbol:c(80*w/240,1),hman:c(18*w/100,1),ins:c(0.1*w,1)})]),
fix:['As concentrações da UTI (HGV) estão na UTI ▸ Drogas vasoativas, com conversor dose ↔ mL/h.']},

{id:'diversos',t:'Glicemia, hidratação, hemoderivados e cuidados',g:'Medicação rápida no PS (adulto)',kw:'insulina glicose 50 soro hidratação hemácias plasma dieta oxigênio',blocks:[
['Hidratação',`SF 0,9% 500 ML, EV, CORRER ABERTO
SF 0,9% 500 ML, EV, 80 GTS/MIN (≈ 2 H)
SG 5% 500 ML, EV, 80 GTS/MIN (≈ 2 H)
SF 0,9% 500 ML, EV, 07 GTS/MIN (24 H)`],
['Glicemia',`INSULINA REGULAR, SC, CONFORME GLICEMIA (FATOR 1:40, SÓ PRÉ-PRANDIAL, NUNCA APÓS 22H):
 181-260: 2 UI | 261-340: 4 UI | 341-420: 6 UI | 421-500: 8 UI | > 500: 10 UI
GLICOSE 50% - 03 AMP (15 G), SE GLICEMIA < 70 MG/DL: ACORDADO VO, SONOLENTO EV; REPETIR HGT EM 15 MIN
GLICEMIA CAPILAR 6/6H (ANTES DAS REFEIÇÕES E ÀS 22H)`],
['Hemoderivados',`CONCENTRADO DE HEMÁCIAS - 01 UNIDADE, EV, CORRER EM 1-2 H CADA BOLSA
CONCENTRADO DE PLAQUETAS - 1 UNIDADE A CADA 10 KG, EV, EM 30 MIN
PLASMA FRESCO CONGELADO - 10-15 ML/KG, EV
MEDIR TAX E PA A CADA 30 MIN DURANTE A TRANSFUSÃO`],
['Cuidados e encaminhamentos',`SSVV + CCGG
CABECEIRA ELEVADA 30-45º
MONITORIZAÇÃO CARDÍACA E OXIMETRIA CONTÍNUAS
O2 SOB CATETER NASAL, TITULAR PARA SATO2 ≥ 92% E PRESCREVER FISIOTERAPIA RESPIRATÓRIA
SOLICITO EXAMES LABORATORIAIS
SOLICITO INTERNAÇÃO HOSPITALAR
ENCAMINHO PACIENTE PARA SALA AMARELA
ENCAMINHO PACIENTE PARA SALA VERMELHA
CURATIVO DIÁRIO COM COLAGENASE E AGE NOS FERIMENTOS`],
['Dietas',`DIETA ORAL ZERO
DIETA ORAL LIVRE
DIETA ORAL BRANDA
DIETA ORAL HIPOSSÓDICA (HAS)
DIETA ORAL PARA DIABETES
DIETA ORAL PARA HEPATOPATA
DIETA ORAL PARA NEFROPATA
DIETA ORAL CONSTIPANTE
DIETA ORAL LAXATIVA
DIETA ORAL SEM IRRITANTES GÁSTRICOS
DIETA ORAL LÍQUIDA / LÍQUIDA-PASTOSA / PASTOSA, CONFORME ACEITAÇÃO
DIETA ENTERAL 1,5 KCAL/ML 200 ML, VIA SNE, 3/3H (PAUSA 22H-6H) + ÁGUA FILTRADA 100 ML 3/3H`]],
fix:['A escala de insulina do guia (fator 1:40) é a mesma do modelo de internação abaixo.','Guia do hospital: evitar "O2 X L/min se Sat < Y"; titular e prescrever fisioterapia para desmame.']},

/* ---------- Prescrição de internação ---------- */
{id:'regras',t:'Regras do guia de prescrição (Dirceu/HUT)',g:'Prescrição de internação',kw:'ordem prescrição guia jejum hidratação profilaxia',
rx:w=>['<b>Ordem:</b> dieta → hidratação → antibióticos → uso contínuo → profilaxias (úlcera e TEV) → sintomáticos → cuidados.',
'<b>Jejum:</b> rebaixamento, HDA, vômitos refratários por neoplasia de TGI, nora &gt; 0,5 mcg/kg/min, exame contrastado.',
'<b>Hidratação:</b> só se desidratado. IC descompensada ou IRA oligúrica hipervolêmica: restrição hídrica 800 mL/dia.',
'<b>Diurético EV</b> sem sonda: 8h e 14h (evitar noctúria e queda). Não prescrever diurético e hidratação juntos.',
'<b>Diabético:</b> suspender metformina e fazer basal-bolus (≈ 0,5 UI/kg/dia). HbA1c na admissão se DM ou HGT &gt; 140.',
'<b>Profilaxia de úlcera</b> só se coagulopatia, VM, TCE, úlcera/HDA no último ano, grande queimado ou corticoide em dose alta: omeprazol 40 mg VO 1x/dia (EV só na VM).',
`<b>TEV:</b> HNF 5.000 UI SC ${hnfPeso(w)} (para ${fmt(w)} kg; &lt; 70 kg 12/12h, &gt; 70 kg 8/8h). Enoxaparina reservada para anticoagulação plena. Nunca se sangramento ativo.`,
'Remédio que o hospital não tem mas o paciente trouxe: prescrever e escrever "(com o paciente)".'],
fix:['O guia diz que "acamado não deve receber" tromboprofilaxia: entenda como acamado crônico, de base. Quem perdeu a mobilidade na internação tem indicação.']},

{id:'jejum',t:'Hidratação do paciente em jejum (aporte de glicose)',g:'Prescrição de internação',kw:'jejum glicose 50 soro de manutenção',
blocks:[['Soro do jejum',w=>{const g=2*w, amp=g/5, por=amp/4, a=Math.round(por);return H(`# APORTE: 2 G/KG/DIA DE GLICOSE = §g§ G/DIA = §amp§ AMP DE G50% (5 G/10 ML)
SF 0,9% §sf§ ML + GLICOSE 50% §a§ AMP, EV, 6/6H`,{g:c(g,0),amp:c(amp,0),a:c(a,0),sf:c(500-a*10,0)})}]],
fix:['Regra do guia: 2 g/kg/dia em 4 etapas de 500 mL (ex.: 80 kg → SF 420 mL + 8 amp G50% 6/6h). No exemplo de HDA do próprio guia (60 kg) foram 4 amp por etapa: ajuste ao caso e à glicemia.','Restrição hídrica (IC, IRA hipervolêmica): não usar esse soro.']},

{id:'ex-hda',t:'Exemplo: HDA provavelmente ulcerosa',g:'Prescrição de internação',kw:'hemorragia digestiva alta omeprazol',
blocks:[['Prescrição',w=>H(`1) JEJUM
2) SF 0,9% 1.000-2.000 ML, EV, AGORA, ABERTO (CONFORME AVALIAÇÃO)
3) SF 0,9% 460 ML + GLICOSE 50% 04 AMP, EV, 6/6H
4) OMEPRAZOL 40 MG - 02 FR + 100 ML SF 0,9%, EV, AGORA
5) OMEPRAZOL 40 MG - 01 FR + 10 ML DILUENTE, EV, 12/12H
6) PASSAR SVD AGORA
7) DIPIRONA 500 MG/ML - 01 AMP + 08 ML AD, EV, 6/6H, SE DOR OU FEBRE
8) BROMOPRIDA 5 MG/ML - 01 AMP + 18 ML AD, EV, 8/8H, SE NÁUSEAS OU VÔMITOS
9) QUANTIFICAR DIURESE
10) SSVV + CCGG`)]],
fix:['Jejum até a EDA; transfundir se Hb < 7.','Evitar anti-hipertensivo na fase aguda.','Só para a enfermaria se sem exteriorização e estável.']},

{id:'ex-dpoc',t:'Exemplo: DPOC exacerbado em diabético hipertenso',g:'Prescrição de internação',kw:'dpoc exacerbação basal bolus nph',
blocks:[['Prescrição',w=>{const tot=0.5*w;return H(`1) DIETA GERAL PARA DIABETES
2) CEFTRIAXONA 1 G - 01 FR + 10 ML AD, EV, 12/12H (D1/7)
3) PREDNISONA 20 MG - 02 CP, VO, 1X/DIA PELA MANHÃ (5 DIAS)
4) [ANTI-HIPERTENSIVOS DE USO CONTÍNUO]
5) INSULINA NPH §nph§ UI, SC, ÀS 6H E ÀS 22H
6) INSULINA REGULAR §reg§ UI, SC, 30 MIN ANTES DO CAFÉ, ALMOÇO E JANTAR
7) HEPARINA 5.000 UI/0,25 ML - 01 AMP, SC, ${hnfPeso(w)}
8) DIPIRONA 500 MG/ML - 01 AMP + 08 ML AD, EV, 6/6H, SE DOR OU FEBRE
9) BROMOPRIDA 5 MG/ML - 01 AMP + 18 ML AD, EV, 8/8H, SE NÁUSEAS OU VÔMITOS
10) INSULINA REGULAR, SC, CONFORME HGT: 181-260: 2 UI | 261-340: 4 UI | 341-420: 6 UI | 421-500: 8 UI | > 500: 10 UI (SÓ PRÉ-PRANDIAL, NUNCA APÓS 22H)
11) GLICOSE 50% - 03 AMP SE HGT < 70 (ACORDADO VO, SONOLENTO EV). SE HIPOGLICEMIA, SUSPENDER SÓ A REGULAR DO HORÁRIO
12) GLICEMIA CAPILAR 6/6H (ANTES DAS REFEIÇÕES E ÀS 22H)
13) FISIOTERAPIA RESPIRATÓRIA`,{nph:c(tot/4,0),reg:c(tot/6,0)})}]],
fix:['Basal-bolus calculado com 0,5 UI/kg/dia: metade NPH (2 doses), metade regular (3 doses). Reduzir em idoso, DRC ou baixa ingesta.']},

{id:'ex-avc',t:'Exemplo: AVC com SNE, pneumonia hospitalar e DRC',g:'Prescrição de internação',kw:'avc sonda enteral tazocin lesão por pressão',
blocks:[['Prescrição',w=>H(`1) DIETA ENTERAL 1,5 KCAL/ML 200 ML, VIA SNE, 3/3H (PAUSA 22H-6H)
   ÁGUA FILTRADA 100 ML, VIA SNE, 3/3H (PAUSA 22H-6H)
2) PIPERACILINA + TAZOBACTAM 4,5 G - 01 FR + 100 ML SF 0,9%, EV, [INTERVALO PELA TFG] (DX/7)
3) [ANTI-HIPERTENSIVOS VIA SNE]
4) PAPAÍNA 10% - APLICAR NA LESÃO 2X/DIA (COM O PACIENTE)
5) HEPARINA 5.000 UI/0,25 ML - 01 AMP, SC, ${hnfPeso(w)}
6) OMEPRAZOL 20 MG - 02 CP VIA SNE, 1X/DIA EM JEJUM
7) DIPIRONA 500 MG/ML - 01 AMP + 08 ML AD, EV, 6/6H, SE DOR OU FEBRE
8) BROMOPRIDA 5 MG/ML - 01 AMP + 18 ML AD, EV, 8/8H, SE NÁUSEAS OU VÔMITOS
9) FISIOTERAPIA MOTORA`)]],
fix:['Meta calórica 25–30 kcal/kg/dia. Preferir água livre pela sonda à hidratação EV (hipernatremia).','O exemplo do guia usava Tazocin 12/12h por TFG 28 — confira o ajuste em Antimicrobianos ▸ ajuste renal.']},

{id:'ex-ic',t:'Exemplo: IC descompensada em edema agudo',g:'Prescrição de internação',kw:'insuficiência cardíaca furosemida restrição hídrica',
blocks:[['Prescrição',w=>H(`1) DIETA ORAL HIPOSSÓDICA
   RESTRIÇÃO HÍDRICA 800 ML/DIA
2) PASSAR SVD AGORA
3) FUROSEMIDA 20 MG/2 ML - §f§ AMP (1 MG/KG = §fmg§ MG), EV, 6/6H (AJUSTAR PELA DIURESE)
4) [IECA/BRA, BETABLOQUEADOR SE PERFUNDIDO, ESPIRONOLACTONA]
5) HEPARINA 5.000 UI/0,25 ML - 01 AMP, SC, ${hnfPeso(w)}
6) DIPIRONA 500 MG/ML - 01 AMP + 08 ML AD, EV, 6/6H, SE DOR OU FEBRE
7) BROMOPRIDA 5 MG/ML - 01 AMP + 18 ML AD, EV, 8/8H, SE NÁUSEAS OU VÔMITOS
8) FISIOTERAPIA RESPIRATÓRIA
9) QUANTIFICAR DIURESE
10) PESO DIÁRIO EM JEJUM`,{f:c(Math.round(w/20),0),fmg:c(Math.round(w/20)*20,0)})]],
fix:['Betabloqueador: não iniciar/aumentar em paciente frio/hipoperfundido.']},

/* ---------- Modelos prontos do PS ---------- */
{id:'m-pnm',t:'Pneumonia (internação pelo PS)',g:'Modelos prontos de internação',kw:'pac pneumonia ceftriaxona azitromicina',
blocks:[['Prescrição',w=>H(`1) DIETA ORAL (TIPO DE DIETA)
2) ACESSO VENOSO SALINIZADO
3) CEFTRIAXONA 1 G - 02 FR + 100 ML SF 0,9%, EV, 1X/DIA (D1/7)
4) AZITROMICINA 500 MG - 01 CP, VO, 1X/DIA (D1/5)
5) HEPARINA 5.000 UI/0,25 ML - 01 AMP, SC, ${hnfPeso(w)} (AVALIAR USO)
6) DIPIRONA 500 MG/ML (AMP 2 ML) - 01 AMP + 08 ML AD, EV, ATÉ 6/6H, SE FEBRE OU DOR
7) BROMOPRIDA 5 MG/ML (AMP 2 ML) - 01 AMP + 18 ML AD, EV, ATÉ 8/8H, SE VÔMITOS
8) INSULINA REGULAR, SC, CONFORME GLICEMIA (AVALIAR USO): < 140: 0 | 141-181: 2 UI | 182-222: 4 UI | 223-263: 6 UI | 264-304: 8 UI | 305-345: 10 UI | > 346: 12 UI (NÃO CORRIGIR APÓS 22H)
9) GLICOSE 50% - 03 AMP SE GLICEMIA < 70 MG/DL (CONSCIENTE: VO; REPETIR HGT EM 15 MIN)
10) GLICEMIA CAPILAR 6/6H (ANTES DAS REFEIÇÕES E ÀS 22H)
11) SSVV + CCGG`)]],
fix:['Corticoide e omeprazol não são de rotina na pneumonia (guia do hospital).','Suspeita de aspiração: trocar azitromicina por clindamicina 600 mg + 100 mL SF EV 6/6h ou usar amoxicilina-clavulanato.']},

{id:'m-itu',t:'ITU / pielonefrite',g:'Modelos prontos de internação',kw:'pielonefrite itu ceftriaxona',
blocks:[['Prescrição',w=>H(`1) DIETA ORAL (TIPO DE DIETA)
2) ACESSO VENOSO SALINIZADO
3) CEFTRIAXONA 1 G - 02 FR + 100 ML SF 0,9%, EV, 1X/DIA (D1/7)
   (SE SEPSE/ITU HOSPITALAR: PIPERACILINA + TAZOBACTAM 4,5 G - 01 FR + 100 ML SF 0,9%, EV, 6/6H)
4) HEPARINA 5.000 UI/0,25 ML - 01 AMP, SC, ${hnfPeso(w)} (AVALIAR USO)
5) DIPIRONA 500 MG/ML (AMP 2 ML) - 01 AMP + 08 ML AD, EV, ATÉ 6/6H, SE FEBRE OU DOR
6) BROMOPRIDA 5 MG/ML (AMP 2 ML) - 01 AMP + 18 ML AD, EV, ATÉ 8/8H, SE VÔMITOS
7) INSULINA REGULAR, SC, CONFORME GLICEMIA (AVALIAR USO)
8) GLICOSE 50% - 03 AMP SE GLICEMIA < 70 MG/DL
9) SSVV + CCGG`)]]},

{id:'m-cel',t:'Celulite / erisipela',g:'Modelos prontos de internação',kw:'celulite erisipela oxacilina cefalotina',
blocks:[['Prescrição',w=>H(`1) DIETA ORAL (TIPO DE DIETA)
2) ACESSO VENOSO SALINIZADO
3) OXACILINA 500 MG - 04 FR (2 G) + 100 ML SF 0,9%, EV, 4/4H (D1/7)
   OU CEFALOTINA 1 G - 01 FR + 10 ML AD, EV, 6/6H (D1/7)
4) HEPARINA 5.000 UI/0,25 ML - 01 AMP, SC, ${hnfPeso(w)} (AVALIAR USO)
5) DIPIRONA 500 MG/ML (AMP 2 ML) - 01 AMP + 08 ML AD, EV, ATÉ 6/6H, SE FEBRE OU DOR
6) BROMOPRIDA 5 MG/ML (AMP 2 ML) - 01 AMP + 18 ML AD, EV, ATÉ 8/8H, SE VÔMITOS
7) ELEVAR O MEMBRO; DEMARCAR A BORDA DA LESÃO
8) SSVV + CCGG`)]],
fix:['O modelo antigo juntava ceftriaxona + oxacilina: as duas cobrem estrepto e S. aureus sensível, então uma basta. Ceftriaxona só se pé diabético/necessidade de gram-negativo.']},

{id:'m-ave',t:'AVC (internação pelo PS)',g:'Modelos prontos de internação',kw:'avc isquêmico ave',
blocks:[['Prescrição',w=>H(`1) DIETA ORAL LÍQUIDA-PASTOSA HIPOSSÓDICA, CONFORME ACEITAÇÃO (APÓS TESTE DE DEGLUTIÇÃO; SE FALHAR: ZERO/SNE)
2) SF 0,9% 500 ML, EV, ACM (EVITAR SG)
3) AAS 100 MG - 03 CP (300 MG) VO AGORA, DEPOIS 01 CP 1X/DIA (SE SEM TROMBÓLISE E TC SEM SANGRAMENTO)
4) SINVASTATINA 40 MG - 01 CP, VO, À NOITE
5) HEPARINA 5.000 UI/0,25 ML - 01 AMP, SC, ${hnfPeso(w)}
6) DIPIRONA 500 MG/ML (AMP 2 ML) - 01 AMP + 08 ML AD, EV, ATÉ 6/6H, SE FEBRE OU DOR
7) BROMOPRIDA 5 MG/ML (AMP 2 ML) - 01 AMP + 18 ML AD, EV, ATÉ 8/8H, SE VÔMITOS
8) INSULINA REGULAR CONFORME GLICEMIA (ALVO 140-180)
9) GLICOSE 50% - 03 AMP SE GLICEMIA < 70 MG/DL
10) CABECEIRA 30º, SSVV + CCGG, AVALIAÇÃO NEUROLÓGICA 4/4H`)]],
fix:['O modelo antigo trazia fenitoína 100 mg 8/8h para todo AVC: não há indicação de profilaxia de crise; usar só se o paciente convulsionou.','Não reduzir PA se < 220 × 120 (sem trombólise).']},

{id:'m-iot',t:'IOT em sequência rápida (doses pelo peso)',g:'Modelos prontos de internação',kw:'intubação iot sequência rápida succinilcolina cetamina',
blocks:[['Prescrição',w=>iotAdulto(w)]],
fix:['O modelo do Dirceu tinha doses fixas (≈ 70–80 kg): aqui o volume sai pelo peso do menu.','Escolha um hipnótico (cetamina OU propofol) e um bloqueador (succinilcolina OU rocurônio).','Succinilcolina: contraindicada em hipercalemia, grande queimado/esmagamento > 48 h, doença neuromuscular.']},

/* ---------- Obstetrícia (MDER) ---------- */
{id:'go',t:'Prescrições da maternidade (MDER)',g:'Obstetrícia',kw:'sulfato de magnésio zuspan hidralazina nifedipina azt misoprostol penicilina cristalina',
blocks:[
['Pré-eclâmpsia / hipertensão',`SULFATO DE MAGNÉSIO 50% - 08 ML (4 G) + 100 ML SF 0,9%, EV, EM 15-20 MIN (ATAQUE — ZUSPAN)
SULFATO DE MAGNÉSIO 50% - 01 AMP (10 ML = 5 G) + 490 ML SF 0,9% (10 MG/ML), EV, 33 GTS/MIN (1 G/H — MANUTENÇÃO 24H)
GLUCONATO DE CÁLCIO 10% - 01 AMP, EV LENTO, SE INTOXICAÇÃO POR MAGNÉSIO
HIDRALAZINA 20 MG/ML - 01 ML + 09 ML AD (2 MG/ML) - FAZER 2,5 ML (5 MG), EV, SE PAS ≥ 160 E/OU PAD ≥ 110 (REPETIR 20/20 MIN)
NIFEDIPINA 10 MG - 01 CP, VO, 20/20 MIN, TOTAL DE 3 DOSES (SE PAS ≥ 160 E/OU PAD ≥ 110)
NIFEDIPINA 20 MG - 01 CP, VO, 8/8H
METILDOPA 250 MG - 01 CP, VO, 8/8H`],
['AZT intraparto (pelo peso)',w=>H(`AZT 10 MG/ML - §at§ ML (2 MG/KG) + SG 5% 100 ML, EV, EM 1 HORA (ATAQUE)
AZT 10 MG/ML - §mt§ ML (1 MG/KG) + SG 5% 100 ML, EV, A CADA HORA ATÉ O CLAMPEAMENTO DO CORDÃO (MANUTENÇÃO)`,{at:c(w*0.2,1),mt:c(w*0.1,1)})],
['Corticoide, indução e antibiótico',`BETAMETASONA (CELESTONE SOLUSPAN) 6 MG - 02 AMP (12 MG), IM, 24/24H (D1/D2)
DEXAMETASONA 4 MG/ML - 1,5 ML (6 MG), IM, 12/12H (4 DOSES)
MISOPROSTOL 25 MCG - 01 CP, VIA VAGINAL, 6/6H
PENICILINA CRISTALINA 5.000.000 UI + 100 ML SF 0,9%, EV, AGORA (ATAQUE — PROFILAXIA GBS)
PENICILINA CRISTALINA 2.500.000 UI + 100 ML SF 0,9%, EV, 4/4H ATÉ O PARTO
CEFALOTINA 1 G - 01 FR + 10 ML AD, EV, 6/6H
CLINDAMICINA 900 MG - 01 AMP + 100 ML SF 0,9%, EV, 8/8H
GENTAMICINA 80 MG - 03 AMP + 100 ML SF 0,9%, EV, 24/24H`],
['Sintomáticos e cuidados',`DIPIRONA 500 MG/ML - 01 AMP + 08 ML AD, EV, 6/6H, SN
ESCOPOLAMINA + DIPIRONA - 01 AMP + 15 ML SF 0,9%, EV, 6/6H, SE DOR
TRAMADOL 50 MG/ML - 02 ML (100 MG) + 100 ML SF 0,9%, EV, SE DOR
ONDANSETRONA 2 MG/ML (4 ML) - 01 AMP + 100 ML SF 0,9%, EV, 8/8H, SN
PROGESTERONA NATURAL (UTROGESTAN) 200 MG - 01 CP, VAGINAL, 12/12H
SULFATO FERROSO 40 MG FE - 01 CP, VO, ANTES DO ALMOÇO
ENOXAPARINA 40 MG - SC, 1X/DIA
INSULINA REGULAR, SC, CONFORME GLICEMIA: ATÉ 150: 0 | 151-200: 2 UI | 201-250: 4 UI | 251-300: 6 UI | 301-350: 8 UI | > 350: 10 UI E CHAMAR PLANTONISTA
GLICOSE 50% - 04 AMP, EV, SE GLICEMIA < 70 MG/DL; MEDIR 20 MIN APÓS
GLICEMIA CAPILAR ANTES E 2H APÓS CAFÉ, ALMOÇO E JANTAR E ÀS 3H
SSVV + CCGG | SONDA VESICAL DE DEMORA E ANOTAR DIURESE`]],
fix:['MgSO4: na tabela da MDER o ataque estava como "1 ampola/100 mL" — uma ampola de 10 mL a 50% tem 5 g; o Zuspan clássico usa 4 g (8 mL). Confirme o protocolo local.','AZT: o modelo da MDER (12 mL e 6 mL) corresponde a uma gestante de 60 kg; aqui sai pelo peso do menu.','Utrogestan é 200 mg (a tabela dizia "mcg"). Loratadina é 10 mg 1x/dia (a tabela dizia 12/12h). Tramadol é 50 mg/mL.','Sinais de intoxicação por Mg: reflexo patelar abolido, FR < 12, diurese < 25 mL/h → suspender e fazer gluconato de cálcio.']},

/* ---------- Receitas de alta ---------- */
{id:'rec-alta',t:'Receitas de alta prontas (adulto)',g:'Receitas de alta',kw:'receita uso oral alta diarreia sinusite celulite amigdalite',
blocks:[
['Diarreia aguda',`USO ORAL
1) SORO DE REIDRATAÇÃO ORAL ------------------ 2 ENVELOPES
   DILUIR 1 ENVELOPE EM 1 LITRO DE ÁGUA FILTRADA E TOMAR 1 COPO (200 ML) APÓS CADA EVACUAÇÃO OU VÔMITO
2) SACCHAROMYCES BOULARDII 200 MG ------------ 1 CAIXA
   TOMAR 1 CÁPSULA, VO, 12/12 HORAS, POR 3 DIAS
3) DIPIRONA 1 G ------------------------------ 1 CAIXA
   TOMAR 1 COMPRIMIDO, VO, ATÉ 6/6 HORAS, SE FEBRE OU DOR
RETORNAR SE: FEBRE PERSISTENTE, SANGUE NAS FEZES, DIARREIA PERSISTENTE, SINAIS DE DESIDRATAÇÃO`],
['Diarreia com sinais de invasão',`USO ORAL
1) CIPROFLOXACINO 500 MG -------------------- 10 COMPRIMIDOS
   TOMAR 1 COMPRIMIDO, VO, 12/12 HORAS, POR 5 DIAS
2) DIPIRONA 1 G ------------------------------ 1 CAIXA
   TOMAR 1 COMPRIMIDO, VO, ATÉ 6/6 HORAS, SE FEBRE OU DOR
3) SORO DE REIDRATAÇÃO ORAL ------------------ 2 ENVELOPES
   DILUIR 1 ENVELOPE EM 1 LITRO DE ÁGUA E TOMAR 200 ML APÓS CADA EVACUAÇÃO OU VÔMITO`],
['Infecção respiratória (sinusite/PAC leve)',`USO ORAL
1) AMOXICILINA 500 MG ------------------------ 1 CAIXA
   TOMAR 1 CÁPSULA, VO, 8/8 HORAS, POR 7 DIAS
   (OU AZITROMICINA 500 MG ------------------- 1 CAIXA — TOMAR 1 COMPRIMIDO, VO, 1X/DIA, POR 5 DIAS)
2) DIPIRONA 1 G ------------------------------ 1 CAIXA
   TOMAR 1 COMPRIMIDO, VO, ATÉ 6/6 HORAS, SE FEBRE OU DOR
RETORNAR SE: FEBRE PERSISTENTE, FALTA DE AR, PIORA DO ESTADO GERAL`],
['Celulite / erisipela leve',`USO ORAL
1) CEFALEXINA 500 MG ------------------------- 1 CAIXA
   TOMAR 1 CÁPSULA, VO, 6/6 HORAS, POR 7 DIAS
2) DIPIRONA 1 G ------------------------------ 1 CAIXA
   TOMAR 1 COMPRIMIDO, VO, ATÉ 6/6 HORAS, SE DOR OU FEBRE
ORIENTO ELEVAR O MEMBRO E RETORNAR SE A VERMELHIDÃO AUMENTAR OU HOUVER FEBRE`],
['Gripe (influenza)',`USO ORAL
1) OSELTAMIVIR 75 MG ------------------------- 10 CÁPSULAS
   TOMAR 1 CÁPSULA, VO, 12/12 HORAS, POR 5 DIAS
2) DIPIRONA 500 MG --------------------------- 1 CAIXA
   TOMAR 1 COMPRIMIDO, VO, 6/6 HORAS, SE FEBRE OU DOR
3) FEXOFENADINA 180 MG ----------------------- 1 CAIXA
   TOMAR 1 COMPRIMIDO, VO, 1X/DIA, SE CORIZA OU ESPIRROS
ORIENTO: BEBER BASTANTE ÁGUA, LAVAR AS MÃOS, RETORNAR SE FALTA DE AR`],
['Uso contínuo — IC / coronariopatia',`USO ORAL E CONTÍNUO
1) ENALAPRIL 10 MG --------------------------- USO CONTÍNUO
   TOMAR 1 COMPRIMIDO, VO, 12/12 HORAS
2) CARVEDILOL 6,25 MG ------------------------ USO CONTÍNUO
   TOMAR 1 COMPRIMIDO, VO, 12/12 HORAS
3) ESPIRONOLACTONA 25 MG --------------------- USO CONTÍNUO
   TOMAR 1 COMPRIMIDO, VO, 1X/DIA
4) FUROSEMIDA 40 MG -------------------------- USO CONTÍNUO
   TOMAR 1 COMPRIMIDO, VO, PELA MANHÃ
5) AAS 100 MG -------------------------------- USO CONTÍNUO
   TOMAR 1 COMPRIMIDO, VO, APÓS O ALMOÇO
6) SINVASTATINA 40 MG ------------------------ USO CONTÍNUO
   TOMAR 1 COMPRIMIDO, VO, À NOITE`]],
fix:['Prednisona com amoxicilina/azitromicina na receita respiratória do Dirceu foi retirada: corticoide não é rotina em sinusite ou PAC; use só se asma/DPOC.','Fexofenadina (Allegra) é 1x/dia (180 mg) — a lista antiga dizia 8/8h.','Nimesulida foi trocada por dipirona (hepatotoxicidade; não tem vantagem).']}
];

V.hosp=()=>`<h2 class="sec">Modelos do hospital</h2><p class="lead">Prescrições no formato do serviço ("1 amp + X mL AD"), revisadas. O que depende do peso usa <b>${fmt(S.w)} kg</b> (peso adulto no menu). Onde o modelo original tinha erro ou estava desatualizado, há um 📌 explicando o que mudou.</p>`+groups(HOSP,'hosp');
