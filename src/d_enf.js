/* ================= ENFERMARIA ================= */
// --- helpers de dose da enfermaria ---
const clv=()=>S.cl===''?null:+S.cl;
const clTxt=()=>clv()===null?' <small>(ClCr não informado no menu — confira a função renal)</small>':` <small>(ClCr ${clv()} mL/min)</small>`;
const SER=[20,40,60,80,100,120];
function seringa(mg){return SER.find(x=>x>=mg)||120}
function enoxProf(w){const cl=clv();
 if(cl!==null&&cl<30)return `Enoxaparina <span class="calc">20 mg</span> SC 1x/dia${clTxt()}`;
 if(w>=120)return `Enoxaparina <span class="calc">40 mg SC 12/12h</span> (peso ≥ 120 kg)${clTxt()}`;
 if(w<45)return `Enoxaparina <span class="calc">20–30 mg</span> SC 1x/dia (baixo peso)${clTxt()}`;
 return `Enoxaparina <span class="calc">40 mg</span> SC 1x/dia${clTxt()}`}
function enoxPlena(w){const cl=clv(),mg=Math.round(w);
 return `Enoxaparina 1 mg/kg = ${c(mg,0,'mg')} SC ${cl!==null&&cl<30?'<b>1x/dia</b>':'<b>12/12h</b>'} — ${mg>120?`combinar seringas: 120 mg + ${seringa(mg-120)} mg (desprezar o excedente para somar ${mg} mg)`:seringa(mg)===mg?`seringa de ${mg} mg`:`usar seringa de ${seringa(mg)} mg e desprezar até ${fmt(mg/100,2)} mL`}${clTxt()}${w>150?' — peso > 150 kg: dosar anti-Xa':''}`}
const hnfProf=w=>`Heparina não fracionada 5.000 UI (0,25 mL da ampola 5.000 UI/0,25 mL) SC ${w<50?'12/12h':'8/8h'}`;
function vancoTxt(w){const cl=clv();const at=Math.min(3000,Math.round(25*w/250)*250),m=Math.round(15*w/250)*250;const int=cl===null?'12/12h (ajustar pelo ClCr)':cl>=90?'8/8–12/12h':cl>=50?'12/12h':cl>=30?'24/24h':'dose única e redosar por nível';
 return `Vancomicina: ataque ${c(at,0,'mg')} (25 mg/kg) → manutenção ${c(m,0,'mg')} (15 mg/kg) EV ${int}. Diluir cada 1 g em SF 0,9% 250 mL; correr em ≥ 1 h (≤ 10 mg/min). Vale antes da 4ª dose.${clTxt()}`}
const LAX='Lactulose 667 mg/mL 20 mL VO 12/12h se sem evacuar há 48 h (suspender se diarreia)';
const SN=[
 'Dipirona 1 g (2 mL) + AD 8 mL EV lento 6/6h se dor ou T ≥ 37,8 °C (alternativa: paracetamol 750 mg VO 6/6h)',
 'Ondansetrona 4 mg (2 mL) + SF 0,9% 50 mL EV em 15 min 8/8h se náusea ou vômito',
 'HGT 6/6h (se diabético) + insulina regular SC conforme escala de correção'];

// --- textos-modelo (blocos copiáveis) ---
const EVO_ADM=`ADMISSÃO NA ENFERMARIA — __/__/____ __:__
# ID: ______, __ anos, sexo __, natural/procedente de ______.
# QP: ______ há __ dias.
# HDA: ______.
# HPP: comorbidades ______ | cirurgias ______ | internações prévias ______
# MEDICAÇÕES EM USO: ______
# ALERGIAS: nega / ______
# HÁBITOS: tabagismo __ | etilismo __ | drogas __
# EXAME FÍSICO: REG, LOTE, corado, hidratado, acianótico, anictérico, afebril, eupneico em AA.
PA __x__ mmHg | FC __ bpm | FR __ irpm | Tax __ °C | SpO2 __% AA | HGT __ mg/dL | Peso __ kg
ACV: RCR 2T, BNF, sem sopros. | AR: MV+ bilateral, sem RA. | ABD: flácido, RHA+, indolor, sem VMG. | EXT: sem edemas, panturrilhas livres. | NEURO: Glasgow 15, sem déficits focais.
# EXAMES DA ADMISSÃO: ______
# HIPÓTESES DIAGNÓSTICAS:
1. ______
2. ______
# CONDUTA:
- Interno em enfermaria de ______
- Prescrevo ______ (D1 de ______)
- Solicito ______
- Profilaxia de TEV: ______
- Oriento paciente e acompanhante sobre o quadro e a conduta.`;
const EVO_DIA=`EVOLUÇÃO MÉDICA — ENFERMARIA — __/__/____ — DIH __
# ID: ______, __ anos, internado(a) por ______.
# DIAGNÓSTICOS:
1. ______
2. ______
# ATB: ______ D__/__ | PROFILAXIA DE TEV: ______

Paciente refere ______. Nega dor torácica, dispneia, febre, náuseas ou vômitos. Boa aceitação da dieta. Diurese presente, evacuação presente (última __/__). Sono preservado. Deambulando.

» AO EXAME: REG, LOTE, corado(a), hidratado(a), acianótico(a), anictérico(a), afebril, eupneico(a) em AA.
SSVV 24 h: PA __–__ mmHg | FC __–__ bpm | FR __ irpm | Tax máx __ °C | SpO2 __% AA | HGT __–__ mg/dL
Balanço hídrico: __ mL | Diurese: __ mL/24 h | Peso: __ kg
ACV: RCR 2T, BNF, sem sopros. TEC < 3 s.
AR: MV presente bilateralmente, sem ruídos adventícios.
ABD: plano, flácido, RHA+, indolor à palpação, sem VMG.
EXT: sem edemas, panturrilhas livres, pulsos presentes.
NEURO: Glasgow 15, sem déficits focais.
DISPOSITIVOS: AVP em __ (D__) | SVD: não

» EXAMES (__/__): Hb __ | Ht __ | Leuco __ | Plaq __ | Ur __ | Cr __ | Na __ | K __ | PCR __
» CULTURAS: ______

» IMPRESSÃO: Paciente no __º dia de internação por ______, evoluindo com ______ (melhora clínica / estabilidade / piora).

#CONDUTA:
> Mantenho ______ (D__/__)
> Solicito ______
> Aguardo ______
> Programo ______
> Mantenho profilaxias e cuidados gerais.`;
const EVO_SIS=`EVOLUÇÃO POR SISTEMAS — __/__/____ — DIH __
# NEURO: Glasgow __, orientado(a), sem déficits. Analgesia: ______. Sono: ______.
# CARDIOVASCULAR: PA __–__ | FC __–__ | ritmo ______. Sem DVA. Edemas: ______.
# RESPIRATÓRIO: SpO2 __% em ______ (AA / CN __ L/min). FR __. MV ______.
# RENAL/METABÓLICO: Diurese __ mL/24 h | BH __ | Ur __ | Cr __ | Na __ | K __ | Mg __ | P __. HGT __–__.
# GASTROINTESTINAL/NUTRIÇÃO: dieta ______, aceitação __%. Evacuação ______. Abdome ______.
# INFECTOLÓGICO: Tax máx __. Leuco __ | PCR __. ATB: ______ D__/__. Culturas: ______.
# HEMATOLÓGICO: Hb __ | Plaq __ | INR __. Profilaxia de TEV: ______.
# PELE/DISPOSITIVOS: ______ | AVP D__ | SVD ______ | lesão por pressão ______.
# IMPRESSÃO: ______
# PLANO: ______`;
const COND=`CONDUTAS — FRASES PRONTAS
- Mantenho conduta atual. Sigo acompanhando.
- Mantenho antibioticoterapia (______ D__/__); programo __ dias de tratamento.
- Escalono antibiótico para ______ conforme cultura/evolução clínica.
- Descalono antibiótico para ______ conforme antibiograma.
- Troco antibiótico para via oral (______), paciente afebril há 48 h, estável e aceitando VO.
- Suspendo ______ por ______.
- Ajusto doses à função renal (ClCr __ mL/min).
- Solicito exames laboratoriais de controle (hemograma, função renal e eletrólitos) para amanhã.
- Solicito ______ e aguardo resultado.
- Solicito parecer da ______ (motivo: ______).
- Aguardo vaga/realização de ______.
- Reposição de ______ conforme prescrição; controle em __ h.
- Inicio dieta ______ e progrido conforme aceitação.
- Estimulo deambulação e fisioterapia motora/respiratória.
- Mantenho profilaxia de TEV e cuidados gerais.
- Converso com paciente e familiar sobre quadro clínico, prognóstico e conduta; compreendem e concordam.
- Paciente com melhora clínica, programo alta hospitalar para amanhã, se mantiver estabilidade.
- Alta hospitalar hoje com receita, orientações de sinais de alarme e retorno ambulatorial em __ dias (______).
- Encaminho para seguimento na UBS/ambulatório de ______ com relatório.
- Comunico intercorrência à equipe de enfermagem; reavaliação em __ h.
- Solicito transferência para UTI por ______; comunicado à regulação/equipe de plantão.`;
const EVO_ALTA=`SUMÁRIO DE ALTA — __/__/____
# ID: ______, __ anos. Internação: __/__ a __/__ (__ dias).
# MOTIVO DA INTERNAÇÃO: ______
# DIAGNÓSTICOS: 1. ______ 2. ______
# RESUMO DA INTERNAÇÃO: Paciente admitido(a) com ______. Realizado ______ (exames principais: ______). Tratado(a) com ______ por __ dias, evoluindo com ______. Intercorrências: ______.
# CONDIÇÕES DE ALTA: BEG, LOTE, afebril há __ h, eupneico(a) em AA, hemodinamicamente estável, aceitando dieta VO, deambulando.
# MEDICAÇÕES NA ALTA: ______ (novas: ______ | suspensas: ______)
# ORIENTAÇÕES: sinais de alarme (______), retornar ao PS se ______.
# SEGUIMENTO: retorno em __ dias com ______ (UBS/ambulatório de ______). Exames pendentes: ______.`;
const EVO_INTER=`INTERCORRÊNCIA — __/__/____ __:__
Chamado(a) pela enfermagem por ______.
Paciente de __ anos, internado(a) por ______, no __º DIH.
Ao exame: ______. PA __x__ | FC __ | FR __ | SpO2 __% | Tax __ | HGT __ | Glasgow __.
Impressão: ______.
Conduta:
- ______
- ______
- Reavaliação em __ h / comunico ao médico assistente/plantonista.`;
const SBAR=`PASSAGEM DE PLANTÃO (SBAR) — Leito __
S (situação): ______, __ anos, DIH __, internado(a) por ______. Hoje: ______.
B (história): comorbidades ______; ATB ______ D__; alergias ______; código: pleno / limitado (______).
A (avaliação): estável / instável. SSVV: ______. Pendências de exames: ______.
R (recomendação): ficar atento a ______; se ______, fazer ______; aguardando ______.`;
const OBITO=`CONSTATAÇÃO DE ÓBITO — __/__/____ __:__
Chamado(a) pela enfermagem para avaliar paciente ______, __ anos, internado(a) por ______.
Ao exame: ausência de pulsos centrais, ausência de movimentos respiratórios, bulhas cardíacas inaudíveis, pupilas midriáticas e fixas, sem resposta a estímulos.
Constato óbito às __:__.
Causa provável: ______.
Família comunicada (______, grau de parentesco ______) às __:__. Declaração de óbito preenchida / encaminhado ao SVO/IML (______).`;

const ENF=[
/* ---- MODELOS ---- */
{id:'m-admissao',t:'Admissão na enfermaria',g:'Modelos de evolução e conduta',kw:'evolução admissão template',blocks:[['Admissão',EVO_ADM]]},
{id:'m-evolucao',t:'Evolução diária',g:'Modelos de evolução e conduta',kw:'evolução diária template',blocks:[['Evolução diária',EVO_DIA],['Evolução por sistemas (paciente complexo)',EVO_SIS]]},
{id:'m-condutas',t:'Condutas: frases prontas',g:'Modelos de evolução e conduta',kw:'conduta plano mantenho solicito',blocks:[['Condutas',COND]]},
{id:'m-alta',t:'Sumário de alta',g:'Modelos de evolução e conduta',kw:'alta sumário resumo',blocks:[['Sumário de alta',EVO_ALTA]],
 rx:w=>['Reconciliação medicamentosa: o que suspender, manter e iniciar','Receita com duração (ATB: quantos dias faltam)','Sinais de alarme por escrito','Retorno marcado e exames pendentes','Profilaxias que continuam (ex.: TEV pós-ortopedia)'],rxT:'Checklist da alta'},
{id:'m-inter',t:'Intercorrência, passagem de plantão e óbito',g:'Modelos de evolução e conduta',kw:'intercorrência SBAR óbito',blocks:[['Intercorrência',EVO_INTER],['Passagem de plantão (SBAR)',SBAR],['Constatação de óbito',OBITO]]},

/* ---- INTERCORRÊNCIAS ---- */
{id:'i-febre',t:'Febre no paciente internado',g:'Intercorrências (chamado da enfermagem)',kw:'febre hemocultura',
rx:w=>['Avaliar: foco novo (pulmão, urina, cateter, ferida, diarreia), sinais de sepse (PA, FC, FR, lactato, consciência)','Dipirona 1 g (2 mL) + AD 8 mL EV lento agora (ou paracetamol 750 mg VO)','Hemoculturas 2 pares (periférico + cateter se houver) antes de mudar ATB; urocultura; RX de tórax conforme clínica','Retirar/trocar acesso com flebite; checar sítio de punção','Se critérios de sepse: lactato, ATB de amplo espectro em 1 h (ver Sepse) e cristaloide'],
blocks:[['Evolução',`INTERCORRÊNCIA: chamado(a) por febre (Tax __ °C) às __:__. Paciente ______, sem/com queixas de ______. Ao exame: ______. PA __ | FC __ | FR __ | SpO2 __%.
CONDUTA: antitérmico; colho hemoculturas (2 pares) e urocultura; solicito hemograma, PCR e RX de tórax; reavalio em 1 h.`]]},
{id:'i-hipotensao',t:'Hipotensão',g:'Intercorrências (chamado da enfermagem)',
rx:w=>['Confirmar PA (manual), posição supina, elevar MMII; checar perfusão, consciência, diurese, sangramento, medicações (anti-hipertensivo, opioide, diurético)',`SF 0,9% ou Ringer lactato 500 mL EV rápido (em 15–30 min); reavaliar; até ${c(30*w,0,'mL')} (30 mL/kg) se séptico sem congestão`,'Suspender anti-hipertensivos/diuréticos','HGT, ECG, gasometria com lactato, hemograma, eletrólitos','Sem resposta a volume: acionar UTI (noradrenalina — ver UTI)'],
blocks:[['Evolução',`INTERCORRÊNCIA: hipotensão (PA __x__ mmHg) às __:__. Paciente ______, perfusão ______, diurese ______. Sem sinais de sangramento.
CONDUTA: expansão volêmica com __ mL de ______; suspendo ______; solicito ______; reavalio em 30 min.`]]},
{id:'i-dessat',t:'Dessaturação / desconforto respiratório',g:'Intercorrências (chamado da enfermagem)',
rx:w=>['Cabeceira elevada; O₂ para SpO₂ 92–96% (88–92% se DPOC): cateter nasal 1–5 L/min → máscara com reservatório 10–15 L/min','Avaliar: congestão (estertores, BH positivo), broncoespasmo, aspiração, TEP, pneumotórax, sedação/opioide','Congestão: furosemida 40 mg (4 mL) EV em bolus lento','Broncoespasmo: salbutamol 4 jatos + ipratrópio 4 jatos com espaçador (ou nebulização)','Gasometria arterial, RX de tórax, ECG; considerar VNI / acionar UTI se esforço ou SpO₂ < 90% com O₂'],
blocks:[['Evolução',`INTERCORRÊNCIA: dessaturação (SpO2 __% em ______) às __:__. Paciente ______, FR __, ausculta ______.
CONDUTA: O2 por ______ a __ L/min com SpO2 __%; ______; solicito gasometria arterial e RX de tórax; reavalio em 30 min.`]]},
{id:'i-glic',t:'Hiperglicemia e hipoglicemia',g:'Intercorrências (chamado da enfermagem)',
rx:w=>['<b>HGT < 70 consciente:</b> 15–20 g de carboidrato VO (1 copo de suco); repetir HGT em 15 min','<b>HGT < 70 sem VO/rebaixado:</b> glicose 50% 40 mL (20 g) EV em veia calibrosa; repetir HGT em 15 min. Sem acesso: glucagon 1 mg IM','Rever esquema: reduzir dose total de insulina em 10–20%','<b>HGT > 300:</b> checar cetonemia/gasometria se DM1 ou sintomático; insulina regular SC pela escala de correção; hidratação; buscar causa (infecção, corticoide, dieta)','<b>HGT > 250 persistente:</b> ajustar basal-bolus (ver "Hiperglicemia no paciente internado")'],
blocks:[['Evolução',`INTERCORRÊNCIA: HGT __ mg/dL às __:__. Paciente ______ (sintomas ______).
CONDUTA: ______; novo HGT em 15 min/1 h; ajusto esquema de insulina para ______.`]]},
{id:'i-dor-tor',t:'Dor torácica na enfermaria',g:'Intercorrências (chamado da enfermagem)',
rx:w=>['ECG em 10 min (comparar com o da admissão); SSVV; SpO₂','Troponina agora e em 1–3 h','Suspeita de SCA: AAS 300 mg VO mastigado + ver tema SCA; nitrato se PAS > 90','Considerar TEP (imobilizado), pericardite, dissecção, pneumotórax, DRGE'],
blocks:[['Evolução',`INTERCORRÊNCIA: dor torácica às __:__, de caráter ______, intensidade __/10, irradiação ______. PA __ | FC __ | SpO2 __%.
ECG: ______. CONDUTA: solicito troponina seriada; ______; reavalio após resultado.`]]},
{id:'i-agit',t:'Agitação / delirium',g:'Intercorrências (chamado da enfermagem)',
rx:w=>['Buscar causa: dor, retenção urinária, hipóxia, hipoglicemia, infecção, abstinência, medicações (benzodiazepínico, anticolinérgico, opioide)','Medidas não farmacológicas: acompanhante, reorientação, luz/ruído, óculos e aparelho auditivo','Haloperidol 5 mg/mL: 0,5–1 mg (0,1–0,2 mL) IM ou EV; repetir em 30–60 min se necessário (idoso: máx. ~3–5 mg/dia)','Parkinson/demência com corpos de Lewy: quetiapina 12,5–25 mg VO','Abstinência alcoólica: diazepam 10 mg VO (ver tema) + tiamina'],
blocks:[['Evolução',`INTERCORRÊNCIA: agitação psicomotora às __:__. Paciente ______ (desorientado, ______). HGT __ | SpO2 __% | Tax __.
CONDUTA: medidas não farmacológicas; haloperidol __ mg ______; investigo ______; reavalio em 1 h.`]]},
{id:'i-oligu',t:'Oligúria / retenção urinária',g:'Intercorrências (chamado da enfermagem)',
rx:w=>[`Oligúria = diurese < 0,5 mL/kg/h = < ${c(0.5*w,0,'mL/h')} por 6 h`,'Palpar bexigoma / USG de bexiga: retenção → sondagem de alívio (ou SVD se > 400–500 mL ou recorrente)','Avaliar volemia: hipovolêmico → SF 0,9% 500 mL EV em 30 min e reavaliar; congesto → furosemida 40 mg EV','Suspender nefrotóxicos (AINE, contraste, aminoglicosídeo); rever IECA/BRA','Solicitar ureia, creatinina, K, gasometria venosa, urina tipo 1'],
blocks:[['Evolução',`INTERCORRÊNCIA: diurese de __ mL em __ h. Bexiga ______. PA __ | FC __. Volemia ______.
CONDUTA: ______; solicito função renal e eletrólitos; reavalio diurese em __ h.`]]},
{id:'i-pa',t:'PA elevada na enfermaria',g:'Intercorrências (chamado da enfermagem)',
rx:w=>['Repetir PA após 15 min de repouso; tratar dor, ansiedade, retenção urinária','Sem lesão aguda de órgão-alvo: NÃO baixar rápido — dar a medicação oral habitual que estiver atrasada ou ajustar o esquema (ex.: anlodipino 5 mg VO, captopril 25 mg VO se já usa IECA)','Com sintoma (dor torácica, dispneia, déficit, confusão): avaliar emergência hipertensiva (ver PS)','Evitar nifedipino de liberação rápida e captopril sublingual'],
blocks:[['Evolução',`INTERCORRÊNCIA: PA __x__ mmHg às __:__, assintomático(a), sem sinais de lesão aguda de órgão-alvo.
CONDUTA: ______ (analgesia/ajuste de anti-hipertensivo oral); nova aferição em 1 h.`]]},
{id:'i-queda',t:'Queda do leito',g:'Intercorrências (chamado da enfermagem)',
rx:w=>['Avaliar trauma: cabeça (anticoagulado? Glasgow, pupilas), quadril, punhos; dor; HGT','TC de crânio se anticoagulado/antiagregado, TCE com rebaixamento, vômitos ou idoso com trauma craniano','Radiografia das áreas dolorosas','Notificar evento adverso; grades elevadas, cama baixa, acompanhante; rever sedativos'],
blocks:[['Evolução',`INTERCORRÊNCIA: queda do leito às __:__, ______ (presenciada/não presenciada). Nega/refere perda de consciência. Ao exame: Glasgow __, pupilas ______, ______.
CONDUTA: ______; notificado evento; medidas de prevenção de quedas reforçadas.`]]},
{id:'i-vomito',t:'Náusea, vômitos e dor',g:'Intercorrências (chamado da enfermagem)',
rx:w=>['Ondansetrona 4 mg (2 mL) + SF 0,9% 50 mL EV em 15 min (até 8/8h)','ou Metoclopramida 10 mg (2 mL) + SF 0,9% 50 mL EV em 15 min (evitar se Parkinson, QT longo)','ou Bromoprida 10 mg (2 mL) + AD 8 mL EV lento','Dor leve: dipirona 1 g (2 mL) + AD 8 mL EV lento','Dor moderada: tramadol 100 mg (2 mL) + SF 0,9% 100 mL EV em 30 min (máx. 400 mg/dia; idoso 50 mg)','Dor intensa: morfina 10 mg/mL — 1 mL + 9 mL AD (1 mg/mL): fazer 2–3 mL (2–3 mg) EV lento; repetir em 10–15 min se necessário'],
blocks:[['Evolução',`INTERCORRÊNCIA: ______ às __:__. Abdome ______. SSVV estáveis.
CONDUTA: ______ EV; reavalio após medicação.`]]},

/* ---- A PRESCRIÇÃO DE INTERNAÇÃO ---- */
{id:'modelo',t:'Modelo de prescrição de internação',g:'A prescrição de internação',kw:'estrutura dieta cuidados',
rxT:'Prescrição-modelo (PAC) — com diluições',
rx:w=>['Dieta oral branda, livre conforme aceitação (hipossódica se IC/HAS)','Cabeceira a 30°; SSVV e SpO₂ 6/6h; HGT 6/6h se diabético; balanço hídrico; peso diário','Acesso venoso periférico salinizado com SF 0,9% 10 mL 8/8h','Ceftriaxona 1 g + SF 0,9% 100 mL EV 1x/dia, correr em 30 min (D1)','Azitromicina 500 mg + SF 0,9% 250 mL EV 1x/dia, correr em 1 h (D1/3) — ou 500 mg VO',...SN,'Omeprazol 20 mg VO em jejum (só se indicação de profilaxia de úlcera)',enoxProf(w),'Fisioterapia respiratória e motora','Exames: hemograma, ureia, creatinina, Na, K em 48 h'],
fix:['Ordem: Dieta → Cuidados → Acesso/hidratação → Tratamento específico → Sintomáticos (SN) → Profilaxias → Exames → Interconsultas.','Toda medicação EV: dose + diluente e volume + via + frequência + tempo de infusão + dia do ATB (D1, D2…).']},
{id:'hidrat',t:'Hidratação de manutenção e reposição',g:'A prescrição de internação',kw:'soro manutenção',
rx:w=>[`Necessidade diária: água 25–30 mL/kg = ${cr(25*w,30*w,0,'mL')}; Na 1 mEq/kg = ${c(w,0,'mEq')}; K 1 mEq/kg = ${c(w,0,'mEq')}; glicose 50–100 g`,`Opção isotônica (preferida): Ringer lactato ou SF 0,9% ${c(25*w/24,0,'mL/h')} + SG 5% se jejum prolongado`,`Soro clássico: SG 5% 500 mL + NaCl 20% 10 mL + KCl 19,1% 5 mL — ${fmt(Math.round(27.5*w/500*2)/2)} etapas/dia a ${c(27.5*w/24,0,'mL/h')} (cada etapa: Na 34 mEq, K 12,8 mEq)`,`Reposição de perdas (diarreia, vômitos, dreno): volume perdido em Ringer lactato, além da manutenção`],
fix:['Idoso, IC, DRC: 20–25 mL/kg/dia.','Gotejamento: macrogotas/min = mL ÷ (horas × 3); microgotas/min = mL/h.']},
{id:'tev',t:'Profilaxia de tromboembolismo venoso',g:'A prescrição de internação',kw:'enoxaparina heparina Padua Caprini',
rx:w=>[`Clínico com Padua ≥ 4 sem alto risco de sangramento:`,enoxProf(w),`ou ${hnfProf(w)}`,'Contraindicado/sangrando: compressão pneumática intermitente','Plaquetas basais e a cada 2–3 dias se heparina (HIT)'],
fix:['Seringas de enoxaparina: 20, 40, 60, 80, 100, 120 mg (0,2–1,2 mL; 100 mg/mL).','Risco de sangramento: IMPROVE Bleeding ≥ 7 → preferir mecânica.']},
{id:'anticoag',t:'Anticoagulação plena (TVP/TEP, FA, SCA)',g:'A prescrição de internação',kw:'enoxaparina heparina plena TTPa',
rx:w=>[enoxPlena(w),`> 75 anos na SCA: 0,75 mg/kg = ${c(0.75*w,0,'mg')} SC 12/12h (sem bolus EV)`,`Heparina não fracionada (ClCr < 15, risco de procedimento, instável): 25.000 UI (5 mL) + SF 0,9% 245 mL = 100 UI/mL. Bolus 80 UI/kg = ${c(80*w,0,'UI')} (${c(0.8*w,1,'mL')}) EV → 18 UI/kg/h = ${c(0.18*w,1,'mL/h')}. TTPa 6 h após início e após cada ajuste (alvo 1,5–2,5x)`,'DOAC (estável, sem interação, ClCr ok): rivaroxabana 15 mg VO 12/12h por 21 dias → 20 mg/dia; ou apixabana 10 mg VO 12/12h por 7 dias → 5 mg 12/12h'],
tab:{h:['TTPa (relação)','Ajuste da HNF (nomograma)'],r:[['< 1,2','bolus 80 UI/kg; aumentar 4 UI/kg/h'],['1,2–1,5','bolus 40 UI/kg; aumentar 2 UI/kg/h'],['1,5–2,3','manter'],['2,3–3','reduzir 2 UI/kg/h'],['> 3','suspender 1 h; reduzir 3 UI/kg/h']]}},
{id:'glic',t:'Hiperglicemia no paciente internado',g:'A prescrição de internação',kw:'insulina basal bolus correção NPH',
rx:w=>[`Meta: 140–180 mg/dL. Dose total diária (DTD): 0,3–0,5 UI/kg = ${cr(0.3*w,0.5*w,0,'UI')}`,`Com DTD de 0,4 UI/kg (${c(0.4*w,0,'UI')}): Insulina NPH ${c(0.4*w/2*2/3,0,'UI')} SC às 7 h + ${c(0.4*w/2/3,0,'UI')} SC às 22 h (ou glargina ${c(0.2*w,0,'UI')} SC 1x/dia)`,`Insulina regular ${c(0.2*w/3,0,'UI')} SC 30 min antes de café, almoço e jantar (suspender se não comer)`,'Correção (regular SC antes das refeições): 150–199 +2 UI | 200–249 +4 | 250–299 +6 | 300–349 +8 | ≥ 350 +10 e avisar','Jejum/dieta enteral contínua: só basal (reduzir 20%) + correção 4/4–6/6h','HGT antes das refeições e às 22 h'],
fix:['Escala de correção isolada não é tratamento.','Corticoide pela manhã → hiperglicemia vespertina: NPH pela manhã junto do corticoide.']},
{id:'sn',t:'Sintomáticos "se necessário" e analgesia',g:'A prescrição de internação',kw:'SN ACM',
rx:w=>[...SN.slice(0,2),'Metoclopramida 10 mg (2 mL) + SF 0,9% 50 mL EV em 15 min 8/8h se náusea (alternativa)','Tramadol 50–100 mg + SF 0,9% 100 mL EV em 30 min 6/6h se dor moderada (ou 50 mg VO)','Morfina 10 mg/mL: 1 mL + 9 mL AD = 1 mg/mL → 2 mg (2 mL) EV 4/4h se dor intensa (idoso/DRC: 1 mg; considerar fentanil)',LAX,'Bisacodil 5–10 mg VO à noite se constipação persistente','Haloperidol 0,5–1 mg (0,1–0,2 mL de 5 mg/mL) IM/EV se agitação no idoso','Simeticona 40 gotas VO 8/8h se distensão'],
al:['Opioide fixo = laxante fixo.','Evitar benzodiazepínico e anti-histamínico de 1ª geração no idoso.']},
{id:'eletro-enf',t:'Reposição de eletrólitos na enfermaria',g:'A prescrição de internação',kw:'potássio magnésio fósforo KCl',
rx:w=>['<b>K 3,0–3,5:</b> KCl xarope 6% 15 mL VO 8/8h (≈ 36 mEq/dia) ou KCl 600 mg 2 cp VO 8/8h','<b>K < 3,0 ou sem VO:</b> KCl 19,1% 10 mL (25 mEq) + SF 0,9% 500 mL EV em 3 h (≤ 10 mEq/h em veia periférica); repetir conforme K. Não diluir em SG','<b>Mg < 1,8:</b> sulfato de magnésio 50% 4 mL (2 g) + SF 0,9% 100 mL EV em 1 h','<b>P < 2,5:</b> fosfato de potássio 2 mEq/mL — 10 mL + SF 0,9% 250 mL EV em 4–6 h (ou suplemento VO)','<b>Ca iônico baixo sintomático:</b> gluconato de cálcio 10% 20 mL + SG 5% 100 mL EV em 20 min','Controle: K e Mg em 24 h (ou 4–6 h se K < 3,0)'],
fix:['Hipocalemia refratária: corrigir magnésio.','DRC: repor K com metade da dose e controle mais próximo.']},
{id:'delirium',t:'Delirium na enfermaria',g:'A prescrição de internação',kw:'confusão 4AT CAM',
rx:w=>['Rastrear com 4AT/CAM diariamente nos idosos','Não farmacológico: óculos/aparelho auditivo, orientação, sono à noite, mobilização, acompanhante, retirar sondas desnecessárias','Tratar causa: infecção, dor, retenção urinária, constipação, hipóxia, drogas','Agitação com risco: haloperidol 0,5–1 mg (0,1–0,2 mL de 5 mg/mL) VO/IM, repetir após 30–60 min (máx. ~5 mg/dia) ou quetiapina 12,5–25 mg VO']},

/* ---- INFECÇÕES ---- */
{id:'pacint',t:'Pneumonia adquirida na comunidade: internação',g:'Infecções',kw:'PAC',
rx:w=>['Dieta branda conforme aceitação; cabeceira 30°','O₂ por cateter nasal se SpO₂ < 92%','Ceftriaxona 1 g (2 g se grave) + SF 0,9% 100 mL EV 1x/dia, correr em 30 min — D1 (total 5–7 dias)','Azitromicina 500 mg + SF 0,9% 250 mL EV em 1 h 1x/dia (ou VO) — D1/3','Alergia grave a β-lactâmico: levofloxacino 750 mg (bolsa pronta 150 mL) EV 1x/dia em 90 min','PAC grave: + hidrocortisona 50 mg (100 mg + AD 2 mL, fazer 1 mL) EV 6/6h por 4–7 dias',...SN,enoxProf(w),'Fisioterapia respiratória','Hemoculturas (se grave), antígeno urinário, hemograma/PCR/função renal em 48 h'],
blocks:[['Conduta para a evolução',`- Mantenho ceftriaxona D__/5–7 + azitromicina D__/3.
- Fisioterapia respiratória. Mantenho O2 para SpO2 ≥ 92%.
- Troca para VO (amoxicilina + clavulanato 875/125 mg 12/12h) quando afebril por 48 h, estável e aceitando dieta.
- Solicito hemograma, PCR e função renal para amanhã.`]],src:'ATS/IDSA 2019; ATS 2025.'},
{id:'pieloint',t:'Pielonefrite e ITU complicada: internação',g:'Infecções',
rx:w=>['Dieta livre; hidratação oral','Ceftriaxona 1 g + SF 0,9% 100 mL EV 1x/dia em 30 min — D1','ESBL prévio: ertapenem 1 g + SF 0,9% 100 mL EV 1x/dia em 30 min'+(clv()!==null&&clv()<30?' — <b>ClCr < 30: 500 mg</b>':''),'Choque: meropenem 1 g + SF 0,9% 100 mL EV 8/8h em 30 min (ou 3 h)',...SN,'Urocultura e hemoculturas; USG se sem melhora em 48–72 h','Duração total: 7 dias se boa resposta'],
blocks:[['Conduta para a evolução',`- Mantenho ceftriaxona D__/7; aguardo urocultura para descalonar.
- Troca para VO conforme antibiograma (ciprofloxacino 500 mg 12/12h ou outro sensível).
- Se febre após 72 h: USG de vias urinárias.`]]},
{id:'celint',t:'Erisipela e celulite: internação',g:'Infecções',
rx:w=>['Repouso com membro elevado; demarcar bordas','Cefazolina 2 g + SF 0,9% 100 mL EV 8/8h em 30 min (ou oxacilina 2 g + SF 0,9% 100 mL EV 4/4h)','Erisipela típica: penicilina cristalina 2.000.000 UI + SF 0,9% 100 mL EV 4/4h em 30 min','MRSA suspeito: '+vancoTxt(w),...SN.slice(0,2),enoxProf(w),'Tratar porta de entrada (tinea interdigital)'],
blocks:[['Conduta para a evolução',`- Mantenho cefazolina D__; lesão com regressão das bordas demarcadas.
- Troca para cefalexina 500 mg VO 6/6h quando melhora (total 5–7 dias).`]]},
{id:'pediab',t:'Pé diabético infectado',g:'Infecções',
rx:w=>['Leve: cefalexina 500 mg VO 6/6h ou amoxicilina-clavulanato 875/125 VO 12/12h','Moderado: ampicilina-sulbactam 3 g + SF 0,9% 100 mL EV 6/6h em 30 min (ou ceftriaxona 1 g/dia + metronidazol 500 mg EV 8/8h)','Grave/MR: piperacilina-tazobactam 4,5 g + SF 0,9% 100 mL EV 6/6h (em 30 min ou 4 h) ± vancomicina','Desbridamento, retirada de carga, avaliação vascular; RX/RM se suspeita de osteomielite; cultura de tecido profundo']},
{id:'cdif',t:'Diarreia por C. difficile',g:'Infecções',
rx:w=>['Precaução de contato; suspender ATB desnecessário, IBP e laxantes','Vancomicina 125 mg VO 6/6h por 10 dias (cápsula ou solução manipulada da ampola de 500 mg)','ou Fidaxomicina 200 mg VO 12/12h por 10 dias','Fulminante: vancomicina 500 mg VO/SNG 6/6h + metronidazol 500 mg EV 8/8h'],
fix:['Metronidazol VO isolado só se vancomicina/fidaxomicina indisponíveis.']},

/* ---- CARDIOVASCULAR ---- */
{id:'icd',t:'Insuficiência cardíaca descompensada',g:'Cardiovascular',kw:'IC furosemida',
rx:w=>['Dieta hipossódica (2 g Na/dia); restrição hídrica 1–1,5 L/dia se hiponatremia','Cabeceira elevada; peso diário em jejum; balanço hídrico; diurese','O₂ se SpO₂ < 92%','Furosemida 20 mg/2 mL: 40 mg (4 mL) EV em bolus lento 12/12h (ou 2–2,5x a dose oral diária, dividida); meta −0,5 a −1,5 kg/dia','Resposta ruim: dobrar dose ou associar hidroclorotiazida 25 mg VO / acetazolamida 500 mg VO','Carvedilol/bisoprolol (manter se sem hipoperfusão) + IECA/BRA/sacubitril-valsartana + espironolactona 25 mg VO 1x/dia + dapagliflozina 10 mg VO 1x/dia',enoxProf(w),'KCl conforme K; Na, K, ureia, creatinina diários'],
blocks:[['Conduta para a evolução',`- Mantenho furosemida __ mg EV 12/12h; BH __ mL, perda de __ kg em 24 h.
- Otimizo terapia: ______.
- Solicito Na, K, ureia e creatinina para amanhã; peso diário.`]]},
{id:'fa',t:'Fibrilação atrial: internação',g:'Cardiovascular',
rx:w=>['Controle de FC (meta < 110): metoprolol 25–50 mg VO 12/12h ou bisoprolol 2,5–10 mg VO 1x/dia; FE preservada: diltiazem 30–60 mg VO 8/8h','Agudo EV: metoprolol 5 mg (5 mL) EV em 2 min, até 3x; ou deslanosídeo 0,4 mg (2 mL) EV lento se IC','Anticoagulação se CHA₂DS₂-VA ≥ 2: apixabana 5 mg VO 12/12h (2,5 mg se 2 de: ≥ 80 anos, ≤ 60 kg, Cr ≥ 1,5) ou '+enoxPlena(w),'TSH, eletrólitos, ecocardiograma']},
{id:'scaint',t:'SCA: internação (após o PS)',g:'Cardiovascular',
rx:w=>['Dieta hipossódica e hipolipídica; repouso relativo nas primeiras 24 h; monitorização','AAS 100 mg VO após almoço','Ticagrelor 90 mg VO 12/12h (ou clopidogrel 75 mg VO 1x/dia)',enoxPlena(w)+' até o cateterismo (ou fondaparinux 2,5 mg SC 1x/dia)','Atorvastatina 80 mg VO à noite','Metoprolol 25 mg VO 12/12h (se sem IC/choque/BAV)','IECA (enalapril 5 mg 12/12h) se FE < 40%, HAS ou DM','Omeprazol 20 mg VO (dupla antiagregação)','Troponina seriada, ECG diário, ecocardiograma, perfil lipídico, HbA1c']},

/* ---- RESPIRATÓRIO ---- */
{id:'dpocint',t:'Exacerbação de DPOC: internação',g:'Respiratório',
rx:w=>['O₂ por máscara de Venturi, alvo SpO₂ 88–92%','Salbutamol 100 mcg 4 jatos + ipratrópio 20 mcg 4 jatos com espaçador 4/4h (ou NBZ: SF 3 mL + salbutamol 10 gotas + ipratrópio 40 gotas 4/4h)','Prednisona 40 mg VO 1x/dia por 5 dias (ou metilprednisolona 40 mg EV 1x/dia)','Amoxicilina-clavulanato 875/125 mg VO 12/12h por 5 dias ou azitromicina 500 mg VO 1x/dia por 3 dias (se escarro purulento)','VNI se pH < 7,35 e PaCO₂ > 45',enoxProf(w),'Fisioterapia; cessação do tabagismo; revisar técnica inalatória']},
{id:'asmaint',t:'Crise de asma: internação',g:'Respiratório',
rx:w=>['O₂ alvo SpO₂ 93–95%','Salbutamol 100 mcg 4–8 jatos com espaçador 2/2–4/4h (espaçar conforme resposta)','Ipratrópio nas primeiras 24–48 h se grave','Prednisona 40–50 mg VO 1x/dia por 5–7 dias (ou metilprednisolona 40 mg EV 12/12h)','Iniciar/otimizar corticoide inalatório antes da alta']},

/* ---- GASTRO E FÍGADO ---- */
{id:'cirrose',t:'Cirrose com ascite, PBE e encefalopatia',g:'Gastro e fígado',kw:'paracentese albumina lactulose',
rx:w=>['Dieta hipossódica 2 g Na, proteína 1,2–1,5 g/kg/dia, ceia noturna','Espironolactona 100 mg + furosemida 40 mg VO pela manhã (escalonar 100:40 até 400:160)',`Paracentese > 5 L: albumina 20% 6–8 g por litro retirado (1 frasco de 50 mL = 10 g; ex.: 8 L → 5–6 frascos) EV`,`PBE (PMN ≥ 250): ceftriaxona 2 g + SF 0,9% 100 mL EV 1x/dia por 5 dias + albumina 1,5 g/kg = ${c(1.5*w,0,'g')} (${fmt(Math.ceil(1.5*w/10))} frascos) no D1 e 1 g/kg = ${c(w,0,'g')} (${fmt(Math.ceil(w/10))} frascos) no D3`,'Encefalopatia: lactulose 20–30 mL VO 8/8–12/12h (2–3 evacuações pastosas/dia) + buscar gatilho; rifaximina 550 mg VO 12/12h na recorrência','Profilaxia secundária de PBE: norfloxacino 400 mg VO 1x/dia','Profilaxia de TEV se sem sangramento ativo (cirrose não "anticoagula")','Evitar AINE, IECA/BRA, aminoglicosídeo, benzodiazepínico'],
blocks:[['Conduta para a evolução',`- Mantenho diuréticos (espironolactona __ mg + furosemida __ mg); peso __ kg (−__ kg).
- Lactulose ajustada para 2–3 evacuações/dia; encefalopatia grau __.
- Solicito Na, K, ureia, creatinina, INR, bilirrubinas.`]]},
{id:'hdav',t:'HDA varicosa e úlcera: após a endoscopia',g:'Gastro e fígado',
rx:w=>['Varicosa: terlipressina 1 mg (frasco + diluente 5 mL): 2 mg EV em bolus 4/4h nas 1ªs 48 h → 1 mg 4/4h até 2–5 dias (1 mg se < 50 kg)','Ceftriaxona 1 g + SF 0,9% 100 mL EV 1x/dia por 7 dias','Após suspender o vasoativo: propranolol 20 mg VO 12/12h ou carvedilol 6,25 mg VO 1x/dia','Úlcera com terapia endoscópica: omeprazol 40 mg + diluente 10 mL EV 12/12h por 72 h → 40 mg VO 12/12h até 14 dias → 1x/dia por 6–8 semanas','Pesquisar e tratar H. pylori','Dieta líquida 24 h após EDA se estável; Hb 12/12h']},
{id:'pancint',t:'Pancreatite aguda: internação',g:'Gastro e fígado',
rx:w=>[`Ringer lactato ${c(1.5*w,0,'mL/h')} (1,5 mL/kg/h) nas primeiras 24 h, reavaliar (evitar > 3–4 L/24 h)`,'Dieta oral leve assim que tolerar; se não tolerar em 72 h, enteral por SNE','Dipirona 1 g (2 mL) + AD 8 mL EV lento 6/6h fixo','Morfina 1 mg/mL (1 mL + 9 mL AD): 2–4 mg EV 4/4h se dor','Ondansetrona 4 mg + SF 0,9% 50 mL EV 8/8h se náusea','Sem antibiótico profilático','Biliar leve: colecistectomia na mesma internação',enoxProf(w)]},
{id:'colang',t:'Colangite e colecistite agudas',g:'Gastro e fígado',
rx:w=>['Jejum inicial; hidratação','Ceftriaxona 2 g + SF 0,9% 100 mL EV 1x/dia + metronidazol 500 mg (bolsa 100 mL) EV 8/8h em 1 h','Grave/hospitalar: piperacilina-tazobactam 4,5 g + SF 0,9% 100 mL EV 6/6h',...SN.slice(0,2),'Colangite: CPRE em 24–48 h (urgente se grave); colecistite: colecistectomia < 72 h','Duração após controle do foco: 4–7 dias']},

/* ---- NEURO ---- */
{id:'avcint',t:'AVC isquêmico: unidade de AVC',g:'Neurológico',
rx:w=>['Dieta zero até teste de deglutição (fonoaudiologia)','Cabeceira 0–30°; monitorização 24–72 h; checagem neurológica 4/4h','PA: tratar se > 220/120 (sem trombólise) ou > 180/105 (pós-trombólise)','AAS 100–300 mg VO/SNE (24 h após trombólise, após TC); AVC menor: AAS + clopidogrel 75 mg por 21 dias','Atorvastatina 40–80 mg VO à noite','HGT 6/6h, meta 140–180; dipirona 1 g EV se T ≥ 37,5','Compressão pneumática; '+enoxProf(w)+' após 24–48 h se imobilizado','ECG/Holter, ecocardiograma, Doppler de carótidas/angio-TC, perfil lipídico, HbA1c']},
{id:'epint',t:'Crise epiléptica: internação e manutenção',g:'Neurológico',
rx:w=>['Levetiracetam 500 mg (5 mL) + SF 0,9% 100 mL EV 12/12h em 15 min (ou 500–1.000 mg VO 12/12h)'+(clv()!==null&&clv()<50?' — ClCr < 50: reduzir':''),'ou Fenitoína 100 mg (2 mL) + SF 0,9% 100 mL EV 8/8h (só SF, ≤ 50 mg/min); nível sérico','Precauções para crise; EEG; RM de crânio']},

/* ---- RIM, ELETRÓLITOS, ENDÓCRINO ---- */
{id:'lraint',t:'Lesão renal aguda: internação',g:'Rim, eletrólitos e endócrino',
rx:w=>['Balanço hídrico rigoroso e peso diário; diurese de 6/6h','Hipovolêmico: SF 0,9% 500 mL EV em 1 h e reavaliar; congesto: furosemida 40–80 mg EV','Suspender nefrotóxicos e ajustar todas as doses (Medicamentos → ClCr no menu)','Evitar contraste; se indispensável, SF 0,9% 1 mL/kg/h por 6–12 h antes e depois = '+c(w,0,'mL/h'),'K, Na, gasometria venosa, ureia, creatinina diários','Diálise se acidose/hipercalemia/congestão refratárias ou uremia']},
{id:'hiponaint',t:'Hiponatremia: internação',g:'Rim, eletrólitos e endócrino',
rx:w=>['Grave sintomática: NaCl 3% (SF 0,9% 445 mL + NaCl 20% 55 mL) 150 mL EV em 20 min, até 2–3x','Hipovolêmica: SF 0,9% 500–1.000 mL EV em 4–6 h e reavaliar Na','SIADH: restrição hídrica < 800 mL/dia; ureia 15–30 g/dia VO ou sal VO','Na 6/6h nas primeiras 24 h; limite de correção 8–10 mEq/L/24 h (≤ 8 se alto risco)','Supercorreção: SG 5% 3 mL/kg = '+c(3*w,0,'mL')+' EV em 1 h ± desmopressina 2 mcg EV']},
{id:'ketoSC',t:'Cetoacidose resolvida: transição para insulina SC',g:'Rim, eletrólitos e endócrino',
rx:w=>[`DTD estimada: 0,5–0,6 UI/kg/dia = ${cr(0.5*w,0.6*w,0,'UI')} (ou a dose prévia)`,`Glargina ${c(0.25*w,0,'UI')} SC 1x/dia (aplicar 2 h antes de desligar a bomba)`,`Regular ou ultrarrápida ${c(0.25*w/3,0,'UI')} SC antes de cada refeição + correção`,'Manter insulina EV por 1–2 h após a basal']},
{id:'realim',t:'Desnutrição e síndrome de realimentação',g:'Rim, eletrólitos e endócrino',
rx:w=>[`Alto risco: iniciar com 10–15 kcal/kg/dia = ${cr(10*w,15*w,0,'kcal')}, progredir em 4–7 dias`,'Tiamina 100 mg/mL: 300 mg (3 mL) + SF 0,9% 100 mL EV 1x/dia antes de iniciar, por 10 dias','Fósforo, K e Mg diários por 3–5 dias; repor se baixo','Polivitamínico']},

/* ---- HEMATO ---- */
{id:'anemia',t:'Anemia: transfusão e reposição',g:'Hematologia',
rx:w=>['Concentrado de hemácias 1 unidade (~300 mL) EV em 2 h se Hb < 7 (< 8 se coronariopata); reavaliar Hb antes da 2ª unidade','Ferro EV (sacarato de hidróxido férrico 20 mg/mL): 200 mg (10 mL) + SF 0,9% 200 mL EV em 30 min, até 3x/semana (total por Ganzoni)','Ferro VO: sulfato ferroso 40 mg Fe elementar 1x/dia ou em dias alternados','B12: cianocobalamina 1.000 mcg IM 1x/dia por 7 dias → semanal × 4 → mensal','Ácido fólico 5 mg VO 1x/dia']},

/* ---- SITUAÇÕES ESPECIAIS ---- */
{id:'alcoolint',t:'Abstinência alcoólica: internação',g:'Situações especiais',
rx:w=>['Tiamina 300 mg (3 mL de 100 mg/mL) + SF 0,9% 100 mL EV 1x/dia antes de glicose (Wernicke: 500 mg 8/8h por 3 dias)','Diazepam 10 mg VO de 1/1h se CIWA-Ar ≥ 10 (reaplicar CIWA de hora em hora); grave: diazepam 10 mg (2 mL) EV lento sem diluir','Hepatopata grave/idoso: lorazepam 2 mg VO','Ácido fólico 5 mg VO 1x/dia; polivitamínico; repor Mg, K, P','Precaução de quedas; ambiente calmo']},
{id:'fimvida',t:'Fim de vida na enfermaria',g:'Situações especiais',kw:'paliativo conforto',
rx:w=>['Dieta de conforto; suspender exames e medicações sem benefício','Morfina 10 mg/mL: 2–5 mg SC 4/4h fixo + 2 mg SC de resgate (ou infusão SC 10–20 mg/24 h)','Sororoca: escopolamina 20 mg (1 mL) SC 6/6–8/8h','Agitação: haloperidol 1–2 mg SC; refratária: midazolam 2,5–5 mg SC ou infusão','Náusea: metoclopramida 10 mg SC 8/8h','Cuidados com boca e pele; presença da família']},
{id:'idoso',t:'Prescrição segura no idoso',g:'Situações especiais',kw:'Beers',
rx:w=>['ClCr por Cockcroft-Gault e ajuste de doses','Evitar (Beers): benzodiazepínicos, anti-histamínicos de 1ª geração, relaxantes musculares, AINE contínuo, glibenclamida, sliding scale isolada','Preferir paracetamol, ondansetrona, dose baixa de opioide com laxante','Rever anticolinérgicos (delirium, retenção)']},
{id:'periop',t:'Medicações no perioperatório',g:'Situações especiais',
rx:w=>['Manter: betabloqueador, estatina, anticonvulsivante, inalatórios, levotiroxina','Suspender no dia: diurético; IECA/BRA 24 h antes; metformina','iSGLT2: suspender 3 dias antes','Varfarina: 5 dias antes (ponte só se alto risco)','DOAC: 24–48 h antes conforme risco e ClCr','Enoxaparina profilática: última dose 12 h antes; plena: 24 h antes','AAS: manter na maioria; clopidogrel 5 dias, ticagrelor 3–5 dias','Corticoide crônico: hidrocortisona 50–100 mg EV na indução']}
];
