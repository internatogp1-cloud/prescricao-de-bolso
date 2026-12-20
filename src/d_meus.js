/* ================= MEUS TEXTOS (thayhanna + thayllahanna) ================= */
let meusMode='a';
// T: escapa o texto e troca §chave§ pelo valor calculado
function T(s,v={}){return esc(s).replace(/§(\w+)§/g,(m,k)=>v[k]!==undefined?v[k]:m)}
const R1=(x,d=1)=>Math.round(x*Math.pow(10,d))/Math.pow(10,d);
const k=(x,d=1,u='')=>c(x,d,u), km=(x,mx,d=1,u='')=>cm(x,mx,d,u);
function ivermec(w){return w<15?'não indicado (< 15 kg)':w<=25?'½ cp':w<=44?'1 cp':w<=64?'1 e ½ cp':'2 cp'}
function osel(w){return w<=15?'30 mg (1 cápsula de 30 mg)':w<=23?'45 mg (1 cápsula de 45 mg)':w<=40?'60 mg (2 cápsulas de 30 mg)':'75 mg (1 cápsula de 75 mg)'}
function sroDengue(w){return w<10?130*w:w<=20?100*w:80*w}

/* ---------- ADULTO ---------- */
const MA=[
{id:'anamnese',t:'Anamnese, exame físico e conduta padrão',g:'Prontuário — adulto',blocks:[
['Anamnese padrão',`A̳N̳A̳M̳N̳E̳S̳E̳

PACIENTE VEIO AO PRONTO SOCORRO COM QUEIXA DE
» HP: COMORBIDADES: NEGA | ALERGIAS MEDICAMENTOSAS: NEGA | MUC: NEGA
» AO EXAME: REG, CONSCIENTE, ORIENTADA, AFEBRIL, EUPNEICA EM AA, HEMODINAMICAMENTE ESTÁVEL, ECG: 15
#CONDUTA:
> PRESCREVO MEDICAMENTO SINTOMÁTICOS HOSPITALAR
> ALTA HOSPITALAR COM RECEITA MÉDICA AMBULATORIAL+ ORIENTO SINAIS E SINTOMAS DE ALARME E RETORNO EM CASO DE PIORA CLÍNICA.
> AFASTO DE ATIVIDADES LABORAIS (ATESTADO MÉDICO) DURANTE 01 DIA.
> ENCAMINHO PARA SEGUIMENTO EM UNIDADE BÁSICA (UBS)`],
['EF mulher',`REG, CONSCIENTE, ORIENTADA, AFEBRIL, EUPNEICA EM AA, HEMODINAMICAMENTE ESTÁVEL, ECG: 15`],
['EF homem',`REG, CONSCIENTE, ORIENTADO, AFEBRIL, EUPNEICO EM AA, HEMODINAMICAMENTE ESTÁVEL, ECG: 15`],
['Exame complementar',`ACP: BNF, RCR EM 2T, SEM SOPROS;
AP: MV FISIOLÓGICO, SEM RA;
OROFARINGE: SEM HIPEREMIA, ABAULAMENTOS, PLACAS OU EXSUDATOS;
ABDOME: PLANO, FLÁCIDO, INDOLOR A PALPAÇÃO, RHA +, SEM VMG PALPÁVEIS, BLUMBERG (-), MURPHY (-), GIORDANO (-);
EXTREMIDADES: BEM PERFUNDIDAS, SEM EDEMAS, TEC < 2 SEG;
NEUROLÓGICO: ECG 15, SEM SINAIS DE MENINGISMO.`],
['Sintomas gripais',`PACIENTE VEIO AO PRONTO SOCORRO COM QUEIXA DE SINTOMAS GRIPAIS DE INICIO ONTEM. NEGA FEBRE.  NEGA USO DE SINTOMATICOS. NEGA DIARREIA OU VÔMITOS;
HP: COMORBIDADES: NEGA | ALERGIAS MEDICAMENTOSAS: NEGA | MUC: NEGA
#AO EXAME: REG, CONSCIENTE, ORIENTADA, AFEBRIL, EUPNEICA EM AA, HEMODINAMICAMENTE ESTÁVEL, ECG: 15
CONDUTA: PRESCREVO SINTOMÁTICOS + RECEITA MÉDICA + ORIENTO RETORNO EM CASO DE PIORA CLÍNICA.`],
['Trauma (SAMU) + ABCDE',`PACIENTE TRAZIDO PELO SAMU, VÍTIMA DE TRAUMA ____ HÁ ____. FAZIA/NEGA USO DE CAPACETE NO MOMENTO DO ACIDENTE. RELATA/NEGA PERDA DE CONSCIENCIA NO LOCAL. ATUALMENTE QUEIXA-SE DE ____.  NEGA/RELATA USO DE BEBIDAS ALCOOLICAS.
HP: NEGA  ALERGIAS MEDICAMENTOSAS; NEGA MEDICAMENTOS DE USO CONTÍNUO; NEGA COMORBIDADES;

A: VAP, COM COLAR CERVICAL E PRANCHA RÍGIDA.
B: MV + BILATERALMENTE, SEM RA. SATO2: _% EM AA.
C: RCR COM BNF, ABDOME INDOLOR, PELVE ESTÁVEL, SEM FRATURAS DE OSSOS LONGOS. FC: _ BPM. PA: __ MMHG.
D: GLASGOW 15, PIFR, SEM DÉFICIT.
E: ESCORIAÇÕES EM ____.`]]},
{id:'evolucoes',t:'Evoluções, reavaliação e resultados',g:'Prontuário — adulto',blocks:[
['Evoluções curtas',`> MEDIR TAX EM 1H
> ALTA HOSPITALAR APÓS MEDICAÇÕES
> ALTA HOSPITALAR APÓS MEDICAÇÕES, SE SEM ALGIAS, SEM VÔMITOS, AFEBRIL(TAX≤37.5ºC)
> REALIZAR RADIOGRAFIA DE TORAX APÓS MEDICAÇÕES
> REAVALIAR PACIENTE APÓS MEDICAÇÕES`],
['Reavaliação',`#REAVALIAÇÃO ÀS -- H :
PACIENTE EVOLUI COM MELHORA CLÍNICA APÓS SINTOMÁTICOS, SEM ALGIAS OU INTERCORRÊNCIAS. ATUALMENTE EM BOM ESTADO GERAL, ESTÁVEL, AFEBRIL E EUPNEICO EM AR AMBIENTE
CONDUTA: ALTA HOSPITALAR COM ORIENTAÇÕES DE SINAIS DE ALARME`],
['Resultado de exames',`#RESULTADO DE EXAMES SOLICITADOS:
HB // HT  // LEUCO  ( BAS 0% / SEG % / LINF % / MON %) // PLAQUETAS  // PCR
RX DE TÓRAX: AUSÊNCIA DE INFILTRADOS INFLAMATÓRIOS, DE CONSOLIDAÇÕES E DE DERRAMES`],
['Não compareceu',`>> CHAMADO PACIENTE 3X E NÃO COMPARECEU EM CONSULTÓRIO`],
['Medicado + exames',`>> PRESCREVO SINTOMÁTICOS, MEDICADO NA UNIDADE, EM OBSERVAÇÃO.
>> SOLICITO EXAMES LABORATORIAIS E AGUARDO.`],
['Reavaliação + alta',`>> PACIENTE RELATA MELHORA CLÍNICA TOTAL DO QUADRO APÓS MEDICAÇÕES REALIZADAS NA UNIDADE. NO MOMENTO ASSINTOMATICO, ESTAVEL CLINICAMENTE E HEMODINAMICAMENTE. RESULTADO DE EXAMES LAB SEM ALTERACOES.
>> ALTA + MEDICADO PARA CASA + ORIENTACAO (PACIENTE ENTENDE) + ENCAMINHADO PARA INVESTIGAÇÃO AMBULATORIAL + RETORNAR SE PIORA DOS SINTOMAS.`],
['RX de tornozelo',`RX DE TORNOZELO :  articulação tibiotársica`]]},
{id:'r-aftas',t:'Aftas',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
1. DEXAMETASONA ELIXIR (05 MG/5 ML) -------------- 1FR
REALIZAR BOCHECHO COM 5 ML DA SOLUÇÃO POR, PELO MENOS, 5 MINUTOS A CADA 8 HORAS POR 7 DIAS.
2. MUD ORAL ----------- 1TB
APLICAR FINA CAMADA SOBRE A LESÃO ATÉ DE 8/8 HORAS, POR 7 DIAS, APÓS AS REFEIÇÕES. USUALMENTE, APLICA-SE A CADA 24 HORAS, À NOITE, ANTES DE DORMIR.`]]},
{id:'r-alergia',t:'Alergia',g:'Receitas — adulto',blocks:[['Receita',`Uso oral
1 – TYNNA 20MG --------------------- 01 caixa
Tomar 1 cp, VO, 1x/dia por 5 dias
2 - Prednisona 20 mg --------------------- 01 caixa
Tomar 2 cp, vo, 1x/dia pela manha por 5 dia`]]},
{id:'r-conj',t:'Conjuntivite / hordéolo',g:'Receitas — adulto',blocks:[['Conjuntivite',`USO ORAL:
1- Dipirona 500mg--------------------------------------------------- 01 caixa
Tomar 01 comprimido de 6/6h se dor ou febre
2- Nimesulida 100mg ----------------------------------------------- 01 caixa
Tomar 01 comprimido de 12/12h durante 3 a 5 dias.
USO OCULAR:
3- Tobramicina 0,3% -----------------------------------------------01 frasco
Aplicar 01 gota no olho acometido de 6/6h durante 7 dias
4- Soro fisiológico ------------------------------------------------01 frasco
Aplicar no olho acometido várias vezes ao dia
Orientações:
-Compressas de água gelada 4x/dia por 15 minutos;
- Lavar bem as mãos e evitar tocar em objetos de outras pessoas;`],
['Hordéolo',`USO TÓPICO
1- CIPROFLOXACINO 1mg/mL + DEXAMETASONA 3mg/mL POMADA OFTÁLMICA
ESTÉRIL _______ 01 BISNAGA
APLICAR NA BORDA DOS CÍLIOS AFETADOS TRÊS VEZES AO DIA POR 15 DIAS
# APLICAR COMPRESSAS DE ÁGUA MORNA TRÊS VEZES AO DIA`]]},
{id:'r-cistite',t:'Cistite',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
1) NITROFURANTOINA 100 MG ——————— 28 CP
TOMAR 1 CP, VO, DE 6/6H POR 7 DIAS
2) BUSCOPAN COMPOSTO --------------------------------------01 CAIXA
TOMAR 01 COMPRIMIDO DE 6/6H SE DOR OU FEBRE
3) PYRIDIUM 100 MG ———————————————— 1 CX
TOMAR 1 CP, VO DE 8/8H SE DOR PARA URINAR`]]},
{id:'r-idoso',t:'Dor no idoso',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
1. COD PAR (500 MG + 30 MG) ------------------------------------------- 01 CX
TOMAR 1 CP DE 6 EM 6 HORAS POR 3 DIAS.
2. TROL PAR (325 MG +37,5 MG) ----------------- 01CX
TOMAR 1 COMPRIMIDO DE 6/6H SE DOR INTENSA`]]},
{id:'r-drge',t:'Gastrite e DRGE',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
1- OMEPRAZOL 20 MG ________________________________ 128 COMPRIMIDOS
TOMAR 02 COMPRIMIDOS PELA MANHÃ EM JEJUM, 30 MINUTOS ANTES DO  CAFÉ-DA-MANHÃ, POR 08 SEMANAS
2- SIMETICONA 40 MG ________________________________ 01 CAIXA
TOMAR 01 COMPRIMIDO SE DOR (GASES), PODENDO REPETIR DE 6/6H
3- HIDROXIDO DE ALUMÍNIO ___________________________
# ELEVAR A CABECEIRA DA CAMA (15cm): USAR UM APOIO SOB OS PÉS DA CAMA OU TRAVESSEIROS
# EVITAR DEITAR-SE NAS DUAS HORAS APÓS AS REFEIÇÕES`]]},
{id:'r-geca',t:'GECA',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL

1. MULTI-BI----------------------------------------------------------- 01 CX
TOMAR 01 FLACONETE AO DIA POR 3 DIAS.

2. BUSCOPAN COMPOSTO 10/250MG —---------------------------------- 01 CX
TOMAR 01 COMP. DE 08/08 HORAS SE CÓLICAS OU DORES ABDOMINAIS.

3. BROMOPRIDA 10MG ---------------------------------------------------- 01 CX
TOMAR 01 COMP. DE 08/08 HORAS SE NÁUSEAS OU VÔMITOS.

4. SIMECO PLUS---------------------------------- 01 FR
TOMAR 10ML VIA ORAL,  DE 08/08H SE GASES OU DESCONFORTO ABDOMINAL.

5. REHIDRAT 90 -------------------------------------------------- 03 SACHÊS
DISSOLVER 1 SACHÊ EM 500ML DE ÁGUA FILTRADA E TOMAR AO LONGO DO DIA. 1 SACHÊ POR  DIA.`]]},
{id:'r-cefaleia',t:'Cefaleia / enxaqueca',g:'Receitas — adulto',blocks:[
['Enxaqueca',`USO ORAL
1. CEFALIV ----------------------------------------------------------------01 CAIXA (Diidroergotamina + Dipirona + Cafeína)
TOMAR 01 COMP,,  SE CRISE DE ENXAQUECA. REPETIR MAIS 01 COMP APÓS 30MIN SE NÃO MELHORAR. MÁXIMO: 6 CP/DIA.
2. NARAMIG 2,5MG ----------------------------------------------------01 CAIXA (NARATRIPTANA)
TOMAR 01 CP, VO,  DE 8/8H EM CASO E DOR
3. ONDANSETRONA 4MG ------------------------ 01 CAIXA
TOMAR 01CP, VO, DE 8/8H SE NÁUSEAS OU VÔMITOS.`],
['Cefaleia leve',`Rx USO ORAL
1- DIPIRONA 500 MG __________________________ 01 CAIXA
TOMAR 02 COMPRIMIDOS VO SE FEBRE OU DOR, PODENDO REPETIR DE 6/6H
2- CETOPROFENO 100 MG ___________ 10 COMPRIMIDOS
TOMAR UM COMPRIMIDO SE DOR, PODENDO REPETIR DE 12/12H POR ATÉ 05 DIAS SEGUIDOS`]]},
{id:'r-gota',t:'Gota',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
1.	CETOPROFENO 100MG --------------- 1CX
TOMAR 1 COMPRIMIDO DE 12/12 HORAS POR 5 DIAS
2.	PREDNISOLONA 20MG ---------------- 1CX
TOMAR 1 COMPRIMIDO DE 12/12H POR 5 DIAS
3.	COLCHICINA 0,5MG ---------------- 1CX
TOMAR 3 COMPRIMIDOS, UMA VEZ AO DIA, POR 5 DIAS`]]},
{id:'r-hemorroida',t:'Hemorroida',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
1.	PARACETAMOL 750MG ----------- 1CX
TOMAR 1 COMPRIMDIO DE 06/06H SE DOR
2) CETOPROFENO 100MG ---------- 1CX
TOMAR 1 COMPRIMIDO DE 12/12H POR 3 DIAS
3) ÓLEO MINERAL 100ML/FR----- 1FR
TOMAR 15ML, VIA ORAL DE 12/12H.
USO LOCAL
4) LIDOCAINA GEL 20MG/G-------------- 1TB
APLICAR UMA FINA CAMADA APÓS O BANHO.
- BANHO DE ASSENTO COM ÁGUA MORNA 2 A 3X AO DIA.
4) PROCTYL PROMADA ---------------- 1TB
APLICAR 2CM DA ÁREA AFETADA , 3X AO DIA.`]]},
{id:'r-lombalgia',t:'Lombalgia',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL:
1. TRIPLO A 150MG ------------------------------------------------01 caixa
Tomar 01 comprimido de 12/12h por 3 a 5 dias
2. Ciclobenzaprina 10mg ---------------------------------------- 05 comps
Tomar 01 comprimido 1x/dia à noite por 3 a 5 dias
3. KETTO 10MG --------------- 01 FR
Colocar 1 comprimido sublingual de 8/8h se dor intensa

USO IM
1.	DUOFLAM 5MG/ML + 2MG/ML --------------- 1 CAIXA
APLICAR 1 AMPOLA, IM, AGORA.`]]},
{id:'r-mordedura',t:'Mordedura',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
1)	CETOPROFENO 100MG -------- 1CX
TOMAR 1 COMPRIMDO DE 12/12H POR 3 DIAS
2)	PARACETAMOL 500MG --------- 1CX
TOMAR 1 COMPRIMDIO DE 06/06H SE DOR
3) AMOXICILINA + CLAVULANATO 500MG+125MG ----- 1CX
TOMAR 1 COMPRIMIDO DE 12/12H POR 3 A 5 DIAS.
USO LOCAL
1)	NEBACETIN PROMADA------- 1TB
APLICAR DE 12/12H NA REGIAO POR 5 DIAS
ORIENTO:
ACIDENTE LEVE:
-- OBSERVAR ANIMAL DURANTE 10 DIAS  CASO O ANIMAL DESAPARECA, APRESENTE SINAIS DE RAIVA, MORRA OU ADOEÇA  PROCURAR UNIDADE DE SAÚDE PARA ADMINISTRAR AS 4 DOSES DA VACINA NOS DIA 0, 3, 7, 14.
ACIDENTES GRAVES:
- LAVAR COM ÁGUA E SABÃO
- OBSERVAR ANIMAL POR 10 DIAS -> CASO ELE DESAPARECE, APRESENTA SINAIS DE RAIVA OU MORRE -> PROCURAR UNIDADE DE SAÚDE PARA PROFILAXIA COM SORO (SAR OU IGHAR) E VACINA* (ID OU IM – DIAS  0, 3, 7 E 14)`]]},
{id:'r-cerume',t:'Otalgia por cerume',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
1.	CIBEX 100MG ------------------------ 1CX
TOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12H POR 3 DIAS
USO LOCAL
1.	CERUMIN GOTAS ---------------- 1FR
APLICAR 5 GOTAS, EM CADA OUVIDO, 3X AO DIA, DURANTE 5 DIAS.
MODO: DEITAR A CABEÇA, APLICAR 5 GOTAS NO OUVIDO AFETADO, AGUARDAR 5 MINUTOS NA POSIÇÃO E ENXUGAR`]]},
{id:'r-queim',t:'Queimadura',g:'Receitas — adulto',blocks:[['Receita',`USO TÓPICO
1- SULFADIAZINA DE PRATA 10mg/g _________________________ 01 BISNAGA
APLICAR UMA CAMADA NA LESÃO E COBRIR COM CURATIVO COM GAZE, DUAS
VEZES AO DIA, ATÉ MELHORA`]]},
{id:'r-sutura',t:'Sutura',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
2)	CETOPROFENO 100MG ------------------ 1CX
TOMAR 1 COMPRIMDO DE 12/12H POR 3 DIAS
3)	PARACETAMOL 500MG ------------------- 1CX
TOMAR 1 COMPRIMDIO DE 06/06H SE DOR
USO LOCAL
4)	NEBACETIN PROMADA------------------ 1TB
APLICAR DE 12/12H NA REGIAO POR 5 DIAS
ORIENTAÇÕES:
- RETIRAR PONTOS COM 10 DIAS EM POSTINHO (UBS)
- LAVAR LOCAL COM ÁGUA E SABÃO NEUTRO.`]]},
{id:'r-sut',t:'Sangramento uterino',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL:
1.	ÁCIDO TRANEXÂMICO 250MG ------------------ 30 CP.
TOMAR 2 CP, VIA ORAL, A CADA 8 HORAS, POR 5 DIAS.
2.	ÁCIDO MEFENÂMICO 500MG ------------------ 15 CP.
TOMAR 1 CP, VIA ORAL, A CADA 8 HORAS, POR 5 DIAS.`]]},
{id:'r-sinusite',t:'Sinusite',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL:
1- AMOXICILINA + CLAVULONATO 875MG+125MG ---- 28 CP.
TOMAR 1 CP, VIA ORAL, A CADA 12 HORAS, POR 14 DIAS.
2- PREDNISONA 20MG ----------------------------------- 10 CP.
TOMAR 1 CP, VIA ORAL, A CADA 12 HORAS, POR 5 DIAS.
3- DIPIRONA 500MG ----------------------- 1CX
TOMAR 1 COMPRIMIDO VIA ORAL, A CADA 6 HORAS, POR 3 DIAS.
USO EXTERNO:
4. SOLUÇÃO NASAL ADULTO --------------------------------- 1 FR.
APLICAR 2 GOTAS EM CADA NARINA, 4 VEZES AO DIA.
5. BECLOMETASONA SPRAY NASAL 250 MCG/DOSE --------- 1 FR.
APLICAR 1 JATO EM CADA NARINA, DUAS VEZES AO DIA,   POR 30 DIAS.`]]},
{id:'r-bell',t:'Paralisia de Bell',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
1- VALACICLOVIR 500 MG ______________________________ 42 COMPRIMIDOS
TOMAR 02 COMPRIMIDOS DE 8/8H, POR 07 DIAS SEGUIDOS
HORÁRIO SUGERIDO: 06:00 – 14:00 – 22:00
2- PREDNISONA 20 MG ______________________________ 10 COMPRIMIDOS
TOMAR 01 COMPRIMIDO DE 12/12H POR 05 DIAS SEGUIDOS
HORÁRIO SUGERIDO: 08:00 – 20:00
USO TÓPICO
3- LACRIMA PLUS ______________________________ 01 FRASCO
PINGAR UMA GOTA NO OLHO PARALISADO, DE 30/30 MINUTOS`]]},
{id:'r-pneumonia',t:'Pneumonia',g:'Receitas — adulto',blocks:[['Receita',`1- Amoxicilina + Clavulonato 875mg+125mg ---- 14 cp.
Tomar 1 cp, via oral, a cada 12 horas, por 7 dias.
 Azitromicina 500mg ------------------------------- 5 cp.
Tomar 1 cp, via oral, uma vez ao dia, por 5 dias.
2) PARACETAMOL 500MG ------------------- 1CX
TOMAR 1 COMPRIMDIO DE 06/06H SE DOR OU FEBRE
3) PREDNISOLONA 20MG ---------------- 1CX
TOMAR 1 COMPRIMIDO DE 12/12H POR 4 DIAS
USO NASAL
5)LAVAGEM NASAL COM 10ML DE SF0,9% EM CADA NARINA.`]]},
{id:'r-gripe',t:'Gripe / gripe + diarreia',g:'Receitas — adulto',blocks:[
['Gripe',`USO ORAL
1.	 KOIDE D  XAROPE ----------------- 1FR
TOMA 10ML, VIA ORAL, DE 08/08H POR 5 DIAS
2.	CETOPROFENO 100MG ------------- 1CX
TOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12H POR 3 DIAS
3.	DIPIRONA 1G ----------------- 1CX
TOMAR 1 COMPRIMIDO VIA ORAL, DE 06/06H SE DOR OU FEBRE
USO NASAL
1.	 SORO FISIOLÓGICO NASAL _________ 01 FRASCO
 APLICAR VÁRIAS VEZES AO DIA
#ORIENTO: AUMENTAR INGESTÃO DE ÁGUA.`],
['Gripe + diarreia',`USO ORAL
1.KOIDE D  XAROPE ----------------- 1FR
TOMA 10ML, VIA ORAL, DE 08/08H POR 5 DIAS
2.DIPIRONA 1G ---------------------- 1CX
TOMAR 1 COMPRIMIDO VIA ORAL, DE 06/06H SE DOR OU FEBRE
3. MULTI-BI-------------------------- 01 CX
TOMAR 01 FLACONETE AO DIA POR 3 DIAS
4.	ONDANSETRONA 8MG ------------------------------------ 1 CAIXA
TOMAR 01 COMPRIMIDO, VIA ORAL, DE 8/8H SE NAUSEAS OU VOMITOS
USO NASAL
1. SORO FISIOLÓGICO NASAL _________ 01 FRASCO
 APLICAR VÁRIAS VEZES AO DIA
#ORIENTO: AUMENTAR INGESTÃO DE ÁGUA.
## ATENTAR SE SINAIS DE ALARME: SUDORESE FRIA, VOMITOS INCOERCIVEIS, DESMAIO, TONTURA, DOR ABDO INTENSA, SANGRAMENTOS. RETORNAR AO PS`]]},
{id:'r-tontura',t:'Tontura / vertigem',g:'Receitas — adulto',blocks:[['Receita',`USO ORAL
1- BETAHISTINA 16 MG _____________________________ 01 CAIXA
TOMAR 01 COMPRIMIDO DE 8/8H OU 12/12H, POR 7 A 10 DIAS
2- ONDANSETRONA 4 MG (VONAU) _____________________________ 01 CAIXA
TOMAR 01 COMPRIMIDO SUBLINGUAL DE 8/8H EM CASO DE NÁUSEAS OU VÔMITOS.`]]}
];

/* ---------- CRIANÇA (valores preenchidos pelo peso) ---------- */
const dip=w=>k(Math.min(0.3*w,20),1,'mL'), par=w=>k(Math.min(Math.round(w),35),0,'gotas');
const MP=[
{id:'p-anamnese',t:'Anamnese, exame físico e condutas',g:'Prontuário — criança',p:1,blocks:[
['Anamnese',w=>T(`CRIANÇA VEM AO PRONTO SOCORRO DESTE SERVIÇO ACOMPANHADA COM HISTÓRIA DE
↪ HPP: COMORBIDADES: NEGA | MUC: NEGA |  ALERGIAS MEDICAMENTOSAS: NEGA | PESO: §p§

» AO EXAME: REG, HIDRATADA, NORMOCORADA, ACIANOTICA, ANICTERICA, EUPNEICA, AFEBRIL (TAX:  ºC)
AP: MURMURIO VES. FISIOLOGICO, SEM RUIDOS ADVENTICIOS. SAT:
AC: RR 2T BNF SS
OROSCOPIA: NORMAL S/HIPEREMIA DE OROFARINGE, S/HIPERTROFIA DE AMIGDALAS, SEM PLACAS EM PILARES
ABDOME: PLANO, FLÁCIDO, DEPRESSÍVEL E INDOLOR , RHA PRESENTES E SEM VMG
SEM OUTRAS ALTERAÇÕES NO EXAME FISICO.`,{p:k(w,1,'KG')})],
['Conduta — receita',`» Conduta: FORNEÇO RECEITUÁRIO MÉDICO PARA TRATAMENTO AMBULATORIAL (PAIS ENTENDEM) + ORIENTADO RESPONSÁVEL QUANTO AOS SINAIS DE ALERTA, DEVENDO RETORNAR IMEDIATAMENTE AO SERVIÇO DE SAÚDE EM CASO DE PIORA CLÍNICA.`],
['Conduta — sintomáticos + receita',`» Conduta: PRECREVO SINTOMATICOS EM AMBIENTE HOSPITALATAR + FORNEÇO RECEITUÁRIO MÉDICO PARA TRATAMENTO AMBULATORIAL (PAIS ENTENDEM) + ORIENTADO RESPONSÁVEL QUANTO AOS SINAIS DE ALERTA, DEVENDO RETORNAR IMEDIATAMENTE AO SERVIÇO DE SAÚDE EM CASO DE PIORA CLÍNICA.`],
['Conduta — exames',`» Conduta: PRECREVO SINTOMATICOS EM AMBIENTE HOSPITALATAR + SOLICITO EXAMES LABORATORIAIS + ORIENTADO RESPONSÁVEL QUANTO AOS SINAIS DE ALERTA, DEVENDO RETORNAR PARA RESULTADO DE EXAMES E REAVALIAÇÃO CLÍNICA DA CRIANÇA.`],
['Otoscopia',`OTOSCOPIA: OE: MT ÍNTEGRA, TRANSLÚCIDA, SEM ABAULAMENTOS OU NÍVEL HÍDRICO, CONE LUMINOSO VISÍVEL E TÓPICO.`],
['Retorno de exames',`CRIANÇA RETORNA A UNIDADE PARA RESULTADOS DE EXAMES LABORATORIAIS SOLICITADOS HOJE.
LABORATÓRIO ( ): HB // HT  // LEUCO  ( BAS 0% / SEG % / LINF % / MON %) // PLAQUETAS  // PCR
EAS (): ESTERASE LEUCOCITÁRIA: + ; HEMÁCIAS:  /CAMPO ; LEUCÓCITOS:  /CAMPO`],
['HDA TCE',`MÃE INFORMA QUADRO DE QUEDA DA CRIANÇA DE APROXIMADAMENTE… CM DE ALTURA. NEGA EPISÓDIO DE PERDA DE CONSCIÊNCIA, NEGA VÔMITOS, NEGA DESORIENTAÇÃO, CRIANÇA NÃO APRESENTA HEMATOMA OU CEFALEIA, RESPONSÁVEL NEGA PERCEPÇÃO DE QUE A CRIANÇA NÃO ESTÁ AGINDO NORMALMENTE.
AO EXAME FÍSICO: COURO CABELUDO SEM HEMATOMAS, DEPRESSÕES OU OUTRAS ANORMALIDADES; CRIANÇA NÃO APRESENTA ABAULAMENTO OU CONVEXIDADE DE FONTANELAS, GLASGOW 15, SEM ANORMALIDADES/DEFICITS NEUROLOGICOS FOCAIS, SEM SINAIS DE OTORREIA OU OTORRAGIA, SEM SINAIS DE LETARGIA OU IRRITABILIDADE
CD: SOLICITO TC DE CRÂNIO
CD: MANTENHO EM OBSERVAÇÃO POR 4 HORAS PARA AVALIAR SURGIMENTO DE SINAIS DE ALARME`]]},
{id:'p-evol',t:'Evoluções, reavaliação e resultados',g:'Prontuário — criança',p:1,blocks:[
['Evoluções',w=>T(`✔ ALTA HOSPITALAR APÓS MEDICAÇÕES
✔ REAVALIAR PACIENTE APÓS MEDICAÇÕES
✔ REALIZAR RADIOGRAFIA DE TORAX APÓS MEDICAÇÕES

✔ MEDIR TAX EM 1H
✔ COLETAR LABORATÓRIO APÓS MELHORA DA FEBRE
✔ ALTA HOSPITALAR APÓS MEDICAÇÕES, SE SEM ALGIAS, SEM VÔMITOS, AFEBRIL(TAX≤37.5ºC)

● PARACETAMOL GOTAS -  §par§, VIA ORAL, 1H APÓS DIPIRONA SE PRESENÇA DE FEBRE
● IBUPROFENO GOTAS (100 MG/ML) -  §ibu§, VIA ORAL, 1H APÓS PARACETAMOL SE PRESENÇA DE FEBRE`,{par:par(w),ibu:k(Math.min(Math.round(w),40),0,'GOTAS')})],
['Reavaliação + alta',`#REAVALIAÇÃO ÀS -- H :
PACIENTE EVOLUI COM MELHORA CLÍNICA APÓS SINTOMÁTICOS, SEM ALGIAS OU INTERCORRÊNCIAS. ATUALMENTE EM BOM ESTADO GERAL, ESTÁVEL, AFEBRIL E EUPNEICO EM AR AMBIENTE
PACIENTE EM CONDIÇÕES CLÍNICAS DE ALTA HOSPITALAR
» CONDUTA: ALTA HOSPITALAR + FORNEÇO RECEITUÁRIO MÉDICO PARA TRATAMENTO AMBULATORIAL (PAIS ENTENDEM) + ORIENTADO RESPONSÁVEL QUANTO AOS SINAIS DE ALERTA, DEVENDO RETORNAR IMEDIATAMENTE AO SERVIÇO DE SAÚDE EM CASO DE PIORA CLÍNICA.`],
['Resultados',`#RESULTADO DE EXAMES SOLICITADOS:
HB // HT  // LEUCO  ( BAS 0% / SEG % / LINF % / MON %) // PLAQUETAS  // PCR

» RX DE TÓRAX: AUSÊNCIA DE INFILTRADOS INFLAMATÓRIOS, DE CONSOLIDAÇÕES E DE DERRAMES

>> CHAMADO PACIENTE 3X E NÃO COMPARECEU EM CONSULTÓRIO`],
['Assinatura',w=>T(`§nome§
CRM §crm§`,{nome:esc(S.medico||'(preencha seu nome em Montar receita)'),crm:esc(S.crm||'')})]]},

{id:'p-ivas',t:'IVAS / gripe',g:'Receitas — criança',p:1,blocks:[
['Receita',w=>T(`USO ORAL

1. Dipirona 50mg/ml ———————————1 frasco
Tomar §dip§ (peso x 0,3 ml), via oral, de até 6/6h se febre (Tax ≥37,5ºC) ou dor
Ou
Paracetamol gotas 200mg/ml ———————1 frasco
Tomar §par§ (1 gota/kg), via oral, de até 4/4h se febre (Tax ≥37,5ºC) ou dor
 2. Mel de abelha———————————1 frasco
Dar 1 colher de sopa, via oral, de 8/8h

USO NASAL
1. Soro fisiológico 0,9%———————————1 frasco
Aplicar 10 a 20 ml em cada narina 6x/dia para lavagem nasal

✔ ORIENTAÇÕES: ar condicionado acima de 25ºC, usar umidificador, elevar cabeceira da cama, beber muito líquido
✔ RETORNAR A URGÊNCIA SE:  desconforto respiratório (cansaço), vômitos persistentes, recusa em beber líquidos, xixi diminuído, sonolência ou irritabilidade excessiva, palidez ou cianose, febre por mais de 3 dias ou retorno da febre.`,{dip:dip(w),par:par(w)})],
['Inalatório',`USO INALATÓRIO
1- Salbutamol 100 mcg/dose spray bucal (aerossol dosimetrado) -------- 01 fr
Inalar 2 jatos com espaçador, a cada 6 horas, se chiado ou cansaço

2- Ipratrópio (Atrovent®) 0,25 mg/mL solução para inalação ----------- 01 fr
Nebulizar 13 gotas + 5 mL de SF 0,9%, via inalatória, se crises de cansaço

3- Soro Fisiológico 0,9% --------- 01 frasco
Nebulizar 4ml, via inalatória, de 08/08h

Clenil A ------- 01 caixa
Diluir meio flaconete + 4ml de SF0,9%, via inalatório, de 12/12h por 5 dias.`],
['Doses da lavagem nasal',`1. lactentes menores de 6 meses:
- spray nasal: 4 a 6 borrifadas em cada narina
- jato:1 jato 3 -10 segundos pressionado
- seringa: 1ml
2.Crianças de 6 meses a 2 anos
- jato:1 jato 3 -10 segundos pressionado
- seringa: 3-20ml
3.Crianças maiores de 2 anos
- jato:1 jato 3 -10 segundos pressionado
- seringa: 5-20ml
- alto volume: 120 ou 240 ml`],
['Oseltamivir',w=>T(`Oseltamivir (TAMIFLU) ------------------- 1 caixa
Dose para §p§: §ose§, via oral, de 12/12h por 5 dias.

< 1 ano (cápsula de 30 mg aberta em 6 mL de água filtrada e fervida adocicada ou SG 10% = 5 mg/mL):
<3 meses: 12mg = 2,4 mL 12/12h | 3 a 5 meses: 20mg = 4 mL 12/12h | 6 a 11 meses: 25mg = 5 mL 12/12h
✔ Administrar a mistura imediatamente após o preparo; repetir o preparo a cada dose.

> 1 ano, por peso:
≤ 15 kg: 30mg | 15 a 23 kg: 45mg | 23 a 40 kg: 60mg | > 40 kg: 75mg — 12/12h por 5 dias`,{p:k(w,1,'kg'),ose:`<span class="calc">${osel(w)}</span>`})]]},
{id:'p-geca',t:'GECA / diarreia',g:'Receitas — criança',p:1,blocks:[
['Receita',w=>T(`Uso oral:
1. Soro de reidratação oral -------- 3 saches
Diluir 1 sachê em 1l de água filtrada e tomar 1 copo (200ml) várias vezes ao dia.
2. Bromoprida gotas (4 mg/mL) --------------- 1fr
Dar §bro§ (1 gota/kg), até de 8/8h, se náuseas ou vômitos.
Ou ondansetrona 4mg———————————-1 caixa
Diluir (6m-2 anos: meio comprimido | > 2 anos: 1 comprimido) em 5ml de água filtrada, de até 8/8h se náusea ou vômitos
3. Paracetamol gotas 200mg/ml ———————1 frasco
Tomar §par§, via oral, de até 4/4h se febre (tax ≥37,5ºc) ou dor
4.  Floratil --------- 1cx
Dar 1 sachê, 2 vezes ao dia, por 5 dias.
5. Unizinco ---------------------------------------------- 1fr
Dar (<6m: 2,5ml | >6m: 5 ml), 1x/dia, por 10-14 dias.

✔ ORIENTAÇÕES:
- aumentar a ingesta de agua
- proibida a ingesta dar comidas e bebidas industrializadas e frituras. (refrigerantes, doces, salgadinhos, frituras, iogurtes, chocolate, bolacha recheada).
✔ RETORNAR A URGÊNCIA SE: sangue nas fezes; diarreia por mais de 05 dias; vômitos incontroláveis (mais de 3 episódios); dor abdominal que não melhora após analgésico; febre por mais de 48 horas a partir de hoje;`,{bro:k(Math.min(Math.round(w),50),0,'gotas'),par:par(w)})],
['Com muco / sangue',w=>T(`➀ Sulfametoxazol-trimetoprim 200+40mg/5ml --------- 1 fr
Dar §smx§ (peso ÷ 2) vo de 12/12h por 7 dias
➁ Metronidazol 200mg/5ml --------- 1 fr
Dar §met§ (10 mg/kg/dose) via oral de 8/8h por 7 dias.
➂ Azitromicina 200 mg/5 mL------------------1fr
Dar §azi§ (peso ÷ 4), 1x/dia, por 5 dias.
600mg – 15ml | 900mg – 22,5 ml | 1500mg – 37,5ml

***** Crianças > 10 anos (>30 kg) e adolescentes
Ciprofloxacino 500 mg/comprimido: 1 comprimido de 12/12h, via oral, por 3 dias`,{smx:km(w/2,20,1,'mL'),met:km(w/4,12.5,1,'mL'),azi:km(w/4,12.5,1,'mL')})],
['Antiparasitários',w=>T(`➀ Albendazol 400mg/10ml -------------------- 05 fr
Dar 01 fr (10ml), vo, 1x/dia por 5 dias.
*contraindicado em < 2 anos.
➁ Azox 20mg/ml ------------------------ 01 fr
Dar §azox§ (7,5 x peso/20), vo, 12/12h, por 3 dias.
*contraindicado em < 1 ano.`,{azox:km(7.5*w/20,25,1,'mL')})],
['Diarreia osmótica',w=>T(`➀ Tiorfan §tio§-------------------1cx
Dê 1 sache via oral de 8/8 horas por 3 dias.
---tiorfan de 10 mg até 25 kg | 30 mg acima de 25 kg | 100 mg adultos`,{tio:`<span class="calc">${w<=25?'10 mg':'30 mg'}</span>`})],
['ATB no hospital',w=>T(`➀ METRONIDAZOL 5MG/ML (BOLSA COM 100ML) ------ FAZER §mtz§ (PESO x 2,5) EV DE 8/8H
DOSE: 40MG/KG/DIA, EM 3 TOMADAS             DOSE MÁX: 1,5 G/DIA`,{mtz:km(2.5*w,100,1,'mL')})]]},
{id:'p-constip',t:'Constipação',g:'Receitas — criança',p:1,blocks:[
['Manutenção',w=>T(`1. Peg 4000 --------------------------------30 saches
Dar 0,2 a 0,8g/kg/dia = §peg§, diluir em água ou suco 1x/dia (> 1ano)
2. Lactulose xarope 667mg/ml-------------------------1frasco
Dar 1 a 3ml/kg/dia = §lac§ por dia, até de 12/12h (> 6meses)`,{peg:cr(0.2*w,0.8*w,1,'g'),lac:cr(w,3*w,0,'mL')})],
['Lavagem intestinal no hospital',w=>T(`➀ Solução glicerinada 10 ml/kg = §sg§ de solução aquecida, gota a gota.`,{sg:k(10*w,0,'mL')})]]},
{id:'p-colica',t:'Cólicas do RN',g:'Receitas — criança',p:1,blocks:[['Receita',w=>T(`Uso oral:
1) Colidis ................................ 1 vd
Dar 5 gotas, via oral, de 24/24 horas até completar 3 meses de idade
2) Simeticona gotas ......................... 1 vd
Dar 6 gotas (lactentes), via oral, de 8/8 horas se cólicas (espremedeira/choro intenso).
Lactentes: 6 gotas | até 12 anos: 12 gotas | >12anos: 16 gotas — 8/8h
3) Paracetamol gotas ............... 1 vd
Dar §par§ via oral de 6/6 horas (até de 4/4 horas) se persistência da dor.

# MEDIDAS PARA REDUZIR AS CÓLICAS:
- fazer massagens em região abdominal;
- colocar barriga com barriga da mãe;
- colocar compressas mornas em região abdominal;
- fazer movimento de pedaladas com as pernas do rn.`,{par:par(w)})]]},
{id:'p-asma',t:'Asma (casa e crise no hospital)',g:'Receitas — criança',p:1,blocks:[
['Receita',w=>T(`USO ORAL:
1) Prednisolona 3mg/ml ---------------------------- 1 frasco
Oferecer §pred§ (1 mg/kg), via oral, 1x/dia pela manhã, durante 5 dias

USO INALATÓRIO:
1. SORO FISIOLÓGICO 0,9% -------- 4ML + CLENIL A --------- MEIO FLACONETE
NEBULIZAR, VIA INALATÓRIA, DE 12/12H POR 5 DIAS.
2. Aerolin spray 100mcg———————————1 frasco
Inalar 4 jatos com espaçador e máscara de 6/6 horas por 5 dias. Após somente se crise de tosse persistente ou cansaço
3. Clenil HFA Spray 200mcg———————————1 frasco
Inalar 1 jato com espaçador e máscara à noite por 5 dias. Lavar a boca após o uso. Agitar por 10 segundos, acoplar ao espaçador, fazer o jato e manter o espaçador acoplado na face do paciente por 10 segundos

✔ ORIENTAÇÕES - PARA RECEBER O AEROLIN (GLOBO OU PAGUE MENOS): PROGRAMA FARMÁCIA POPULAR; CERTIDÃO DE NASCIMENTO; CARTÃO SUS; COMPROVANTE DE ENDEREÇO.`,{pred:km(w/3,40/3,1,'mL')})],
['Durante a crise (hospital)',w=>T(`1. SALBUTAMOL SPRAY 100MCG (AEROLIN)
FAZER §sal§ COM ESPAÇADOR E MÁSCARA EM 3 ETAPAS (20MIN / 20MIN / 20MIN). AGITAR BEM ANTES DE CADA JATO. AGUARDAR 10 SEGUNDOS COM O ESPAÇADOR NA FACE APÓS CADA JATO.

2. ATROVENT (brometo de ipratrópio 0,25 mg/mL)
NBZ 3 ETAPAS 20/20MIN: SF0,9% 5ML + ATROVENT §atr§ + O2 ÚMIDO 6L/MIN
(< 20kg: 20 gotas | > 20kg: 40 gotas)

3. SULFATO DE MAGNÉSIO 10%
§mg§ (PESO X 0,5 ML = 50 mg/kg) + DILUIR A DOSE EM 60ML SF 0,9% E CORRER EM 30 MINUTOS EV

4. Metilprednisolona 125 mg/fr EV — reconstituir em 2 mL (62,5 mg/mL), diluir §mp§ (0,02 x peso) em SF0,9% 20 mL ou 50 mL e infundir EV em 30 minutos`,{sal:k(Math.max(2,Math.min(10,Math.round(w/2.5))),0,'PUFFS'),atr:k(w<20?20:40,0,'GOTAS'),mg:km(0.5*w,20,1,'mL'),mp:km(0.02*w,60/62.5,2,'mL')})]]},
{id:'p-laringite',t:'Laringite',g:'Receitas — criança',p:1,blocks:[['No hospital',w=>T(`1. Dexametasona 4mg/ml - 0,6mg/kg IM = §dex§ (peso x 0,15)
2. NBZ com adrenalina 1mg/ml - 0,5ml/kg = §adr§ (máx 3ml no seu protocolo; até 5 mL em outras referências), sem diluir`,{dex:km(0.15*w,4,2,'mL'),adr:km(0.5*w,3,1,'mL')})]]},
{id:'p-impetigo',t:'Impetigo',g:'Receitas — criança',p:1,blocks:[['Receita',w=>T(`USO ORAL:
1) Cefalexina 250mg/5ml ---------- 01 frasco
Oferecer §cef§ (12,5 mg/kg) via oral de 6/6h por 7 dias
2) Paracetamol 200mg/ml---------------------- 1 frasco
Dar §par§, por via oral, até de 6/6h se dor ou febre (tax >=37,5°c)
Uso tópico:
1) Mupirocina 2% pomada ---------------------- 01 tubo
Aplicar nas lesões de pele de 8/8h após higiene local por 7 dias`,{cef:km(w/4,10,1,'mL'),par:par(w)})]]},
{id:'p-dengue',t:'Dengue',g:'Receitas — criança',p:1,blocks:[['Receita',w=>{const v=sroDengue(w);return T(`USO ORAL:
1) SORO DE REIDRATAÇÃO ORAL ---------- 1 Caixa
Oferecer §sro§ por dia de SRO
OBS: dar §out§ de outros líquidos (água, suco, água de coco)
(total §tot§/dia: ⅓ SRO e ⅔ outros líquidos — <10kg: 130ml/kg/dia | 10-20kg: 100ml/kg/dia | >20kg: 80ml/kg/dia | > 13a: 60ml/kg/dia)
VALIDADE DA MISTURA: 24H
2) Dipirona 50mg/ml ———————————1 frasco
Tomar §dip§, via oral, de até 6/6h se febre (Tax ≥37,5ºC) ou dor
Ou
 Paracetamol gotas 200mg/ml ———————1 frasco
Tomar §par§, via oral, de até 4/4h se febre (Tax ≥37,5ºC) ou dor
3) Ondansetrona 4mg———————————-1 caixa
Diluir (6m-2 anos: meio comprimido | >2 anos: 1 comprimido) em 5ml de água filtrada, de até 8/8h SE náusea ou vômitos
4) Hidroxizina 2mg/ml ———— 01frasco
Dar §hid§, via oral, de 8/8 horas se coceira
5) Floratil————————————1 caixa
Dar 1 sachê, via oral, de 12/12h por 5 dias SE DIARREIA.

✔ ORIENTAÇÕES:
1. Não usar antiinflamatórios ❌
✔ RETORNAR A URGÊNCIA SE: dor abdominal intensa e contínua, vômitos persistentes, dificuldade para respirar, hipotensão, desmaio, sangramento de mucosa, sonolência e/ou irritabilidade.`,{sro:k(v/3,0,'mL'),out:k(2*v/3,0,'mL'),tot:k(v,0,'mL'),dip:dip(w),par:par(w),hid:km(w/4,12.5,1,'mL')})}]]},
{id:'p-amigdalite',t:'Amigdalite',g:'Receitas — criança',p:1,blocks:[['Receita',w=>T(`USO ORAL
1.  Ibuprofeno gotas 50mg/ml ———————————1 frasco
Dar §ibu§ (2 gotas/kg = 10 mg/kg), via oral, de 8/8h por 3 dias.

❀ Bacteriana
➀  Sinot clav 400mg/57mg/5ml----------------1 fr
Dar §amx§, 12/12h, por 7 dias.
Dose: 50mg/kg/dia → (px50)÷80 = dividir em 2 tomadas

➁ PENICILINA BENZATINA
11-25KG: 600.000 ui IM EM DOSE ÚNICA
>25KG: 1.200.000 ui IM EM DOSE ÚNICA  → para este peso: §pen§`,{ibu:k(Math.min(2*Math.round(w),40),0,'gotas'),amx:km(w*50/80/2,875/80,1,'mL'),pen:`<span class="calc">${w>25?'1.200.000 UI':'600.000 UI'}</span>`})]]},
{id:'p-mbp',t:'Mão-pé-boca',g:'Receitas — criança',p:1,blocks:[['Receita',w=>T(`Uso oral:
1. Hidroxizina 2mg/ml --------- 1fr
Dar §hid§ (peso ÷ 4) vo de 8/8h, até melhora do prurido ou lesoes de pele.

2. Cetoprofeno 20mg/ml --------- 1 fr (profenid, cetofenid)
Dar §cet§ (1 gota por kg) vo de 8/8h

Uso externo
Permanganato de potassio 100mg ------------------10cp
Diluir 1 comp em 3 litros de agua e realizar banho 2x ao dia

>3 anos:
2. Hexomedine————————————————————1 frasco
Aplicar 3 jatos até de 4/4 horas na cavidade oral, direcionando o aplicador para onde as lesões se concentram
<3 anos:
 Bismu-Jet————————————————————1 frasco
Pingar 2 gotas sobre local afetado, 3x/dia

BANHO DE AVEIA
1. Adicione uma xicara cheia de aveia coloidal pronta ou manipulada (2ª opção - flocos finos pura passada no liquidificador), na água morna e mexa lentamente.
2. Deixe a criança imersa por 10 a 15 minutos.
3. Após o banho, seque de forma leve

✔ ORIENTAÇÕES: Dieta oral livre, conforme tolerância da criança. Pode-se optar por consumo de alimentos frios ou gelados para alívio do desconforto e melhor aceitação. Evitar alimentos ácidos e quentes.`,{hid:km(w/4,12.5,1,'mL'),cet:k(Math.min(Math.round(w),50),0,'gotas')})]]},
{id:'p-pneumonia',t:'Pneumonia',g:'Receitas — criança',p:1,blocks:[
['Receita',w=>T(`Uso oral:
1) Sinot 400mg/5ml—-------1frasco
Dar §amx§ de 12/12h por 7 dias.
Dose: 50mg/kg/dia — (p x 50) ÷ 80 = ml/dia (dividir em 2 doses) ou peso / 3
Ou
Sinot clav 400mg/57mg/5ml----------------1 fr
Dar §amx§, 12/12h, por 7 dias.
Ou
Azitromicina 200mg/5ml ---------- 1fr
Dar §azi§ via oral 1x ao dia por 5 dias
** 600mg -- 15ml | 900mg -- 22,5ml | 1500mg -- 37,5ml
2) Dipirona 50mg/ml --------------- 1 frasco
Dar §dip§, via oral, de 6 em 6 horas, se dor ou febre
Ou
Paracetamol 200mg/ml ----------- 1 frasco
Dar §par§, via oral. De 4 em 4 horas se dor ou febre
3) Prednisolona 3mg/ml --------- 1 frasco
Dar §pred§, via oral, de manhã por 5 dias.
Uso nasal
5) Soro fisiológico 0,9% ----- 1 frasco
Aplicar 10ml, em cada narina, 6x ao dia.

✔ ORIENTAÇÕES:
➔ Após aberto o frasco de Amoxicilina, armazenar no fundo da geladeira (não na porta!)
➔ Sinais de alarme: desconforto respiratório (cansaço), vômitos persistentes, recusa em beber líquidos, xixi diminuído, sonolência ou irritabilidade excessiva, palidez ou cianose, febre por mais de 3 dias ou retorno da febre.`,{amx:km(w*50/80/2,875/80,1,'mL'),azi:km(w/4,12.5,1,'mL'),dip:dip(w),par:par(w),pred:km(w/3,40/3,1,'mL')})],
['ATB IM (ceftriaxona)',w=>T(`TRIAXIN 1G (1 FR + 2ML DP ≈ 500 mg/mL): ${w>20?'> 20 KG: FAZER 2ML':'> 10 KG: FAZER PESO/10 = §t1§'}, IM, UMA VEZ AO DIA POR 5 DIAS
TRIAXIN 500MG (1 FR + 2ML DP ≈ 250 mg/mL): ${w>=10?'≥ 10 KG: FAZER 2ML':'< 10 KG: FAZER PESO/5 = §t5§'}, IM, UMA VEZ AO DIA, POR 5 DIAS`,{t1:k(w/10,1,'mL'),t5:k(w/5,1,'mL')})],
['ATB EV',w=>T(`• Ceftriaxona 1g — diluir 1 frasco em 10ml AD (100 mg/mL): 50 mg/kg = §cft§ EV 1x/dia (meningite 100 mg/kg/dia: §cft§ de 12/12h)
• Oxacilina 500mg + 5ML AD (100 mg/mL; >10 kg: 2 AMP + 10ML AD) — FAZER §oxa§ (PESO x 0,5) + 30-50ML SF0,9%, EV EM 10-15MIN, DE 6/6H (50 MG/KG/DOSE)
• Clindamicina 150MG/ML (amp 4 mL = 600 mg) + 46 ML SG 5% (12 mg/mL) — FAZER §cli§ (10 mg/kg) EV EM 20 MIN, DE 8/8H
• Ampicilina 500 mg + 5 mL AD ou 1 g + 10 mL AD (100 mg/mL) — FAZER §amp§ (PESO/4 = 25 mg/kg), EV, DE 6/6H
• Amicacina 15 mg/kg/dia, 24/24h — ⚠️ conferir a ampola:
   se ampola de 100 mg/2 mL + 18 mL AD (5 mg/mL): FAZER §am1§ (3 mL/kg)
   se ampola de 200 mg/2 mL (100 mg/mL) + 18 mL AD (10 mg/mL): FAZER §am2§ (1,5 mL/kg)`,{cft:km(w/2,20,1,'mL'),oxa:km(0.5*w,20,1,'mL'),cli:km(w*10/12,50,1,'mL'),amp:k(w/4,1,'mL'),am1:k(3*w,0,'mL'),am2:k(1.5*w,0,'mL')})]]},
{id:'p-escabiose',t:'Escabiose',g:'Receitas — criança',p:1,blocks:[['Receita',w=>T(`USO ORAL
IVERMECTINA 6 MG ---------- 1 COMPRIMIDO
DAR ½ CP A CADA 15KG, POR VIA ORAL, EM DOSE ÚNICA → para este peso: §iv§

USO EXTERNO
PERMETRINA 5% ------------ 1TUBO
PASSAR POR TODO O CORPO, À NOITE, APÓS O BANHO E DEIXAR AGIR POR TODA A NOITE, RETIRAR NO BANHO PELA MANHÃ. FAZER POR 3 NOITES CONSECUTIVAS. REPETIR APÓS 1 SEMANA

✔ ORIENTAÇÕES:
**LAVAR ROUPAS DE USO PESSOAL, DE CAMA E DE BANHO DIARIAMENTE COM ÁGUA QUENTE (ACIMA DE 60°C);
**EVITAR CONTATO DIRETO PELE A PELE;
**EVITAR COMPARTILHAR UTENSÍLIOS.`,{iv:`<span class="calc">${ivermec(w)}</span>`})]]},
{id:'p-alergia',t:'Alergia e anafilaxia',g:'Receitas — criança',p:1,blocks:[
['Receita',w=>T(`➀ PREDNISOLONA 3MG/ML -----------------1 FR
DAR §pred§, 1X AO DIA PELA MANHÃ POR 5 DIAS

➁ DESLORATADINA 0,5MG/ML ---------------------- 1FR
DAR (6 MESES - 1 ANO: 2 ML | 1 - 5 ANOS: 2,5 ML | 6 - 11 ANOS: 5 ML | >12 ANOS: 10 ML), VIA ORAL, UMA VEZ AO DIA, POR 7 DIAS

➂ HIXIZINE 2MG/ML ---------------------------- 1FR
DAR §hid§, VIA ORAL, 8/8H POR 7 DIAS`,{pred:km(w/3,40/3,1,'mL'),hid:km(w/4,12.5,1,'mL')})],
['Anafilaxia (hospital)',w=>T(`- ADRENALINA 1MG/ML -----  FAZER §adr§ (PESO/100) - MAX: 0,3ML (0,5 mL adolescente), IM NO VASTO LATERAL DA COXA. REPETIR A CADA 5-10MIN
- PROMETAZINA 25MG/ML ----- FAZER §pro§ (PESO x 0,02) IM (> 2 anos)
- DEXAMETASONA 4MG/ML ------ FAZER §dex§ (PESO x 0,04) IM
- Metilprednisolona 125 mg/fr ----- Reconstituir em 2 mL (62,5 mg/mL); 1 mg/kg = §mp§ em SF0,9% 20 mL ou 50 mL EV em 30 minutos de 12/12h

➝ ALTA HOSPITALAR:
PREDNISOLONA 3MG/ML: §pa§ (PESO/3) DE 12/12H POR 5 DIAS
ANTI-HISTAMÍNICO VO POR 7 DIAS`,{adr:km(w/100,0.3,2,'mL'),pro:km(0.02*w,1,2,'mL'),dex:km(0.04*w,2.5,2,'mL'),mp:km(w/62.5,60/62.5,2,'mL'),pa:km(w/3,20/3,1,'mL')})]]},
{id:'p-otite',t:'Otite e cerume',g:'Receitas — criança',p:1,blocks:[['Receita',w=>T(`Uso oral
Amoxicilina clavulanato 400 + 57 mg/5ml --------- 1fr
Dar §amx§ (50 mg/kg/dia) via oral de 12/12h por 10 dias   [dose alta 90 mg/kg/dia: §amxa§]

Ibuprofeno 100mg/ml ----------------------------- 1fr
Dar §ibu§ (1 gota/kg), via oral, 8/8h por 5 dias

Paracetamol 200mg/ml ---------------- 1fr
Dar §par§, 6/6h se dor ou febre (tax >  37,5°c)

Uso local
Otociriax solução otológica ------------------- 1fr
Aplicar 1 gota em ouvido afetado de 12/12h por 7 dias

Elotin solução otológica ----------------- 1 fr
Aplicar 1 gota em ouvido afetado de 8/8 horas, por 10 dias

✿ cerume
Uso externo:
1.Cerumin...............................................1 fr
Pingar 03-05 gotas em cada ouvido de 8/8hs por 07 dias.
#após colocar o medicamento, ocluir ouvido com algodão.`,{amx:km(w*50/80/2,875/80,1,'mL'),amxa:km(w*90/80/2,2000/80,1,'mL'),ibu:k(Math.min(Math.round(w),40),0,'gotas'),par:par(w)})]]},
{id:'p-conj',t:'Conjuntivite / hordéolo',g:'Receitas — criança',p:1,blocks:[['Receita',`1) Tobramicina (Tobrex, Tobracin) Colírio 0,3% ——————————————- 1 frasco
Aplicar 1 gota no olho afetado, 4/4h, por 5 dias
Indicação: conjuntivite bacteriana (evitar em < 2 meses)
Compressas de água gelada sobre os olhos, 4x/dia, por 15 minutos, enquanto durarem os sintomas.

-Hordéolo-
1)Tobracin d ou Tobracort pomada 3 mg/g + 1 mg/g ------------- 1TB
Aplicar fina camada, 3 a 4x/dia, durante 7 dias
Oriento: compressa morna de 08/08h.`]]},
{id:'p-itu',t:'ITU / cistite',g:'Receitas — criança',p:1,blocks:[['Receita',w=>T(`1. Cefalexina 250mg/5ml ------------------------------------ 1 fr
Dar §cef§, via oral, de 6/6h, por 7 dias
2. Se dor ou febre acima de 37,5°c:
Dipirona sol. Oral (50mg/ml) --- dar §dip§, até de 6/6h ou
Paracetamol gotas (200mg/ml) --- dar §par§, até de 6/6h`,{cef:km(w/4,10,1,'mL'),dip:dip(w),par:par(w)})]]},
{id:'p-derm',t:'Dermatites, parasitas de pele, tinea, fimose',g:'Receitas — criança',p:1,blocks:[
['Pano branco',`Uso externo
1. Cetoconazol (2% xampu) —————————————————1 frasco
Aplicar no couro cabeludo e nos locais das lesões 1x/dia, por 2-4 semanas, e deixar agir por 5-10 minutos antes de enxaguar.
2. Cetoconazol (2% creme) —————————————————1 tubo
Aplicar uma fina camada nas lesões 2x/dia, por 2-4 semanas`],
['Brotoeja / miliária',`1. Pasta d' água —————————————————1 frasco
Aplicar no local acometido 2-3x/dia
Ou
 Talco líquido —————————————————1 frasco
Aplicar nos locais acometidos 2-3x/dia.
2. Corticosteroides tópicos. Escolha uma das opções:
>Baixa potência: Acetato de hidrocortisona 1% creme ou pomada : Aplicar no local 2x/dia;
>Média potência: Desonida 0,05% creme : Aplicar no local 2x/dia;
3. Se infecção bacteriana associada:
Mupirocina creme ou pomada : Aplicar no local 2x/dia 7-14 dias;`],
['Queimadura',`▸▸ Queimadura 1º
1. Cutisanol gel —--------------------------------- 1 tubo
Aplicar na região afetada 3x/dia
▸▸ Queimadura 2º grau
1. Sulfadiazina de prata pomada —----------------------- 1 tubo
Aplicar na área queimada 1x/dia após limpeza. Realizar curativo após`],
['Larva migrans',w=>T(`1) Albendazol 400mg/10ml -------------------- 05 fr
Dar 1 fr (10ml), 1x ao dia, por 5 dias.
2) Ivermectina 6mg -------------------------- 01 cp
Tomar §iv§ durante 1-2 dias. (15-25kg: ½cp | 26-44kg: 1cp | 45-64kg: 1cp + ½cp | > 65kg: 2cps)
Uso local
2) Tiabendazol pomada ----------------- 01 tubo
Aplicar nas lesões 3 vezes ao dia por 10 dias.
2) Derms pomada -------------------------- 1 tubo (infectada)
Friccionar a pomada durante 5 minutos, 3 vezes ao dia no trajeto das lesões durante 5 dias.
Se prurido:
Desloratadina 0,5mg/ml ----------------- 01 fr
Tomar (6m-11m: 2ml | 1-5a: 2,5ml | 6-11a: 5ml | >12a: 10ml), 1x/dia, por 10 dias.
Hidroxizine (hixizine) 2mg/ml ------------------------- 01 fr
Tomar §hid§, vo, 8/8h por 5 dias.`,{iv:`<span class="calc">${ivermec(w)}</span>`,hid:km(w/4,12.5,1,'mL')})],
['Pediculose',w=>T(`1) Ivermectina 6mg -------------------------------- 01 cp
Tomar §iv§ em dose única. Repetir medicação após 7 dias.
2) Permetrina 1% xampu ____________ 01 fr
Lavar o couro cabeludo e deixar agir por 10min e enxaguar. Utilizar 3-5 vezes por semana.
Remoção manual das lêndeas:
3) Solução de água e vinagre (1:1)
Deixar nos cabelos por 30min e remover as lêndeas com pente fino.`,{iv:`<span class="calc">${ivermec(w)}</span>`})],
['Tinea capitis',w=>T(`1)	Terbinafina 125 ou 250mg/cp ---------1cx
§ter§, vo 1x ao dia por 4-6 semanas (tinea tricofítica) ou 6-12 sem (tinea microspórica), macerado com a refeição
Somente acima de 2 anos (10-20kg: 62,5mg | 20-40kg: 125mg | >40kg: 250mg)
Uso local
2)	Cetoconazol 2% shampoo--------1 fr
Aplicar no couro cabeludo 2-3x/semana, por 2 a 4 semanas ou até cura clinica. Deixar agir por 5 a 10 min antes de enxaguar!!
3)	Sulfeto de selênio (2,5% shampoo) ------ 1fr
Aplicar no couro cabeludo 2-3x por semana, durante 2 a 4 semanas ou até cura. Deixar agir por 5 a 10 min antes de enxaguar`,{ter:`<span class="calc">${w<10?'não indicado (< 10 kg)':w<=20?'62,5 mg (½ cp de 125 mg)':w<=40?'125 mg':'250 mg'}</span>`})],
['Fimose',`USO TÓPICO
1. POSTEC-------------------------------1 TB
APLICAR 2X/DIA NA REGIÃO DO PREPÚCIO, POR 3-4 SEMANAS`]]},
{id:'p-outros',t:'Tosse, antialérgicos, corticoide nasal, tópicos, colírios',g:'Receitas — criança',p:1,blocks:[
['Tosse seca / antialérgicos',w=>T(`-. LEVODROPROPIZINA XAROPE 6MG/ML--------- 1 FR
DAR §lev§ VO DE 8/8H (10-20KG: 3ML | >20KG: 5ML)
-. Dexclorfeniramina 0,4 mg/mL ------------- 1 frasco
Dar (2-6 anos: 1,25mL | 6-12 anos: 2,5mL | >12 anos: 5 mL), via oral, 3x ao dia durante 7 dias. (> 2 anos)
-. Hidroxizine 2 mg/mL -------------- 1 Frasco
Dar §hid§, 3 vezes por dia (8/8h)
- Cetirizina 1mg/ml --------- 1 Frasco
    <5anos: 2,5 ml vo de 12/12h | 5-12anos: 2,5ml vo de 8/8h | >12anos: 5ml vo de 8/8h
- Desalex (desloratadina) 0,5mg/ml ----------------- 01 fr
    6m-11m: 2ml | 1-5a: 2,5ml | 6-11a: 5ml | >12a: 10ml — 1x/dia, por 10 dias.
- Koide d (dexclorfeniramina + betametasona) ---------------- 01 fr
Dar §koi§ (p/4), vo, 8/8h, por 5 dias.
- Allegra pediátrico (fexofenadina 6mg/ml)————-1 frasco
Dar 6m-2anos: 2,5ml | 2-11 anos: 5 ml — 12/12h por 5 dias`,{lev:`<span class="calc">${w<10?'(< 10 kg: não indicado)':w<=20?'3 mL':'5 mL'}</span>`,hid:km(w/4,12.5,1,'mL'),koi:km(w/4,5,1,'mL')})],
['Tosse produtiva',w=>T(`1. Hedera helix xarope———————————1 frasco
Dar 3ml, via oral, de 12/12h por 5 dias (≥2 anos)
2. Aires ou fluimucil 20mg/ml———————————1 frasco
Dar §flu§ (peso x 0,25), via oral, de 8/8h por 5 dias (≥2 anos)
3. Acebrofilina 25mg/5ml (filinar)---------------------------------1 fr
Dar (3-6 anos: 5 ml | > 6 anos: 10 ml) via oral de 12/12hs por 07 dias.
4. Ambroxol 15 mg/5ml (expectuss)--------------------------.1 fr
Dar (2-6 anos: 2,5 ml | > 6 anos: 5 ml) via oral de 8/8hs por 07 dias.`,{flu:km(0.25*w,10,1,'mL')})],
['Corticoide nasal',`BUDESONIDA SPRAY NASAL 32MCG --------- 1 JATO EM CADA NARINA 6/6H > 6 ANOS
FLUTICASONA SPRAY NASAL 50MCG --------- 1 JATO EM CADA NARINA 12/12H > 2 ANOS
MOMETASONA SPRAY NASAL 50MCG --------- 1 JATO EM CADA NARINA 1X/DIA > 2 ANOS`],
['Tópicos dermatológicos',`Dermodex / babyneo pomada --------- 1tb
Assadura: aplicar de 8/8h por 5 dias (lavar e secar bem antes de passar). Dermatite: aplicar na região afetada 2x/dia
Tiabendazol pomada 50mg/g --------- 1tb  (larva migrans < 5 lesões, tínea)
Aplicar na região afetada 3x/dia por 2 semanas
Trok / candicort creme --------- 1tb
Aplicar fina camada na região afetada 2x/dia durante 7 dias
Trok n / novacort / cetobeta creme --------- 1tb
Aplicar fina camada no local 2x/dia por 5 dias
Trok g / diprogenta creme --------- 1tb
Aplicar fina camada na região afetada 3x/dia
Neomicina + bacitracina pomada --------- 1tb
Aplicar na região afetada de 6/6h durante 5-10 dias
Ácido fusídico 20mg/g creme --------- 1tb
Aplicar fina camada na área afetada, 2x/dia por 7 dias
Cetoconazol creme 2% --------- 1tb
Aplicar 2x/dia por 2 semanas
Quadriderm / quadribeta / permut creme --------- 1tb (> 3 anos)
Aplicar fina camada na região afetada de 12/12h durante 10 dias
Cutisanol pó --------- 1 vd
Sobre a pele limpa e seca, polvilhar diretamente na região afetada de 12/12h durante 10 dias
Omcilon a orabase / mud oral --------- 1tb
Aplicar pequena quantidade sobre a lesão, sem esfregar, 2x/dia, durante 7 dias
Hexomedine spray ------------ 1 fr (> 2 anos)
Aplicar 1 jato na garganta, 30 min antes das principais refeições
Oncilerg mud pomada --------- 1tb
Aplicar sobre a área afetada 2x/dia por 7 dias
Dexclorfeniramina 10mg/g creme --------- 1 tb
Aplicar na área afetada 2x/dia por 5 dias
Permanganato de potássio --------- envelope
Diluir 1 envelope em 2l de água e banhar 1x/dia, todos os dias até melhora
Flogo rosa ------------------- 10 sachês
Diluir 1 sachê em 1l de água e fazer asseio 2x/dia
Valerato de betametasona + hialuronidase pomada (postec) ---------- 1 tb
Aplicar 2x/dia na região do prepúcio, por 3-4 semanas`],
['Antibióticos orais',w=>T(`1- Amoxicilina 250 mg/5 mL suspensão oral ----------------------------- 01 fr
Dar §amo§ (50 mg/kg/dia), 8/8h, durante 7 dias

2- Amoxicilina + Clavulanato 400 + 57 mg/5 mL suspensão oral ----------- 01 fr
Dar §amx§ (50 mg/kg/dia), 12/12h, durante 10 dias

3- Cefalexina 250 mg/5 mL suspensão oral ------------------------------- 01 fr
Dar §cef§, 6/6h, durante 7 dias

4- Sulfametoxazol + Trimetoprima 200 + 40 mg/5 mL suspensão oral ------- 01 fr
Dar §smx§, 12/12h, durante 5 dias

5- Azitromicina 200 mg/5mL ------------------------- 01fr
Dar §azi§, 1x ao dia, durante 5 dias.`,{amo:km(w/3,10,1,'mL'),amx:km(w*50/80/2,875/80,1,'mL'),cef:km(w/4,10,1,'mL'),smx:km(w/2,20,1,'mL'),azi:km(w/4,12.5,1,'mL')})],
['Colírios e gotas otológicas',`Se ressecamento:
1) Lacrifilm-------------------------------- 01 tubo
Pingar 1 gota, 4/4h, nos olhos.
Se infecção:
2) Cilodex (ciprofloxacino + dexametasona) ------------- 01 fr
Aplicar 1 gota no olho afetado, 8/8h por 7 dias.
3) Tobrex (tobramicina) -------------------------------- 01 fr
Aplicar 01 gota no olho afetado, 6/6h, por 5 dias.
4) Gentamicina colírio ------------------ 01 fr
Aplicar 01 gota no olho afetado, 6/6h, por 5 dias.
5) Maxitrol (dexametasona + neomicina + polimixina b) ---------------------- 01 fr
Aplicar 01 gota no olho afetado, 6/6h, por 5 dias.
Uso tópico
6) Tobramicina pomada --------------------- 01 tubo
Aplicar no olho afetado, 8/8h, por 5 dias.
7) Epitezan ------------------- 01 tubo
Aplicar no olho afetado, 8/8h, por 5 dias.
Limpeza:
8) SF 0,9% ----------------------------- 01 fr
Lavagem ocular 4x/dia, antes de aplicar o colírio

USO OTOLÓGICO:
1) Otociriax (ciprofloxacino + hidrocortisona) ---------- 01 fr (>1 ano)
Aplicar 3 gotas na orelha afetada, 8/8h, por 7 dias.
2) Biamotil (ciprofloxacino) -------------------------- 01 fr
Aplicar 3 gotas na orelha afetada, 6/6h, por 5 dias.
3) Oto betnovate ----------------------- 01 fr
Aplicar 3 gotas na orelha afetada, 6/6h, por 5 dias.
4) Otosporin ------------------------ 01 fr
Aplicar 3 gotas na orelha afetada, 6/6h, por 5 dias.`]]},
{id:'p-sint',t:'Sintomáticos (doses pelo peso)',g:'Receitas — criança',p:1,blocks:[['Sintomáticos',w=>T(`OMEPRAZOL: 0,7 a 1 mg/kg/dia = §ome§ via oral 1x/dia

ONDANSETRONA:
• Ondansetrona 4mg — diluir (6m-2 anos: meio comprimido | >2 anos: 1 comprimido) em 5ml de água filtrada, de até 8/8h se náusea ou vômitos
• Ondif 4mg — dar 1 filme, via oral, de até 8/8h, se náusea ou vômitos
• EV: Ondansetrona 2mg/ml — 0,1 a 0,15 mg/kg/dose (máx 8 mg; até 3 anos 0,1 mg/kg) = §ond§; doses > 8 mg diluir em 50-100 ml de SF ou SG5%, correr em 15 min

IBUPROFENO (a partir de 6m, > 5kg; 5-10 mg/kg/dose de 6/6 a 8/8h)
Ibuprofeno gotas 100mg/ml — tomar §ibu§ (1 gota/kg), via oral, de até 6/6h se febre (Tax ≥37,5ºC) ou dor

ESCOPOLAMINA (evitar em < 6 anos)
• Buscopan gotas 10mg/ml — 5 a 10 gotas/dose (1 a 6 anos) / 10 a 20 gotas/dose (> 6 anos), até 8/8h
• Buscopan composto gotas — 5 a 7 gotas (1 a 3 anos) / 7 a 12 gotas (3 a 6 anos) / 13 a 20 gotas (7 a 11 anos), 6/6h

DIMENIDRINATO (1,25 mg/kg/dose 6/6h)
Dramin B6 50 mg/mL injetável — §dra§ IM puro (peso × 0,02 mL = 1 mg/kg)
Dramin B6 DL 30 mg/10mL injetável — §drd§ (peso x 0,4) EV diluído em SF0,9% 50 mL em 30 min`,{ome:cr(0.7*w,Math.min(w,20),1,'mg'),ond:cr(0.1*w/2,Math.min(0.15*w,8)/2,2,'mL'),ibu:k(Math.min(Math.round(w),40),0,'gotas'),dra:km(1.25*w/50,1,2,'mL'),drd:k(0.4*w,1,'mL')})]]},

{id:'h-doses',t:'Doses no hospital (seus macetes em mL)',g:'No hospital — criança',p:1,
html:w=>table({h:['Medicação','Macete','Para '+fmt(w)+' kg','Dose'],r:[
 ['Dexametasona 4 mg/mL IM','peso × 0,04 mL',km(0.04*w,2.5,2,'mL'),'0,16 mg/kg'],
 ['Dexametasona 4 mg/mL EV (+ AD)','peso × 0,05 mL',km(0.05*w,2.5,2,'mL'),'0,2 mg/kg'],
 ['Dexametasona laringite IM','peso × 0,15 mL',km(0.15*w,4,2,'mL'),'0,6 mg/kg (máx. 16 mg)'],
 ['Hidrocortisona 100 mg + 2 mL AD','peso × 0,1 mL + 20 mL AD EV lento',km(0.1*w,4,2,'mL'),'5 mg/kg 6/6h (máx. 200 mg)'],
 ['Hidrocortisona 500 mg + 5 mL AD','peso × 0,05 mL + 20 mL AD EV lento',km(0.05*w,2,2,'mL'),'5 mg/kg'],
 ['Metilprednisolona 125 mg + 2 mL (62,5 mg/mL) EV asma','peso × 0,02 mL em 20–50 mL SF, 30 min',km(0.02*w,60/62.5,2,'mL'),'1,25 mg/kg (máx. 60 mg)'],
 ['Metilprednisolona 125 ou 500 mg (62,5 mg/mL) IM 12/12h','peso × 0,016 mL',km(w/62.5,60/62.5,2,'mL'),'1 mg/kg (máx. 60 mg)'],
 ['Prometazina 25 mg/mL IM (> 2 anos)','peso × 0,02 mL',km(0.02*w,1,2,'mL'),'0,5 mg/kg'],
 ['Adrenalina 1 mg/mL IM (anafilaxia)','peso ÷ 100 mL (máx. 0,3)',km(w/100,0.3,2,'mL'),'0,01 mg/kg'],
 ['Adrenalina NBZ (laringite)','0,5 mL/kg puro (máx. 3 mL)',km(0.5*w,3,1,'mL'),''],
 ['Sulfato de magnésio 10%','peso × 0,5 mL em 60 mL SF, 30 min',km(0.5*w,20,1,'mL'),'50 mg/kg (máx. 2 g)'],
 ['Atrovent 0,25 mg/mL NBZ','< 20 kg 20 gotas · ≥ 20 kg 40 gotas',k(w<20?20:40,0,'gotas'),''],
 ['Diazepam 10 mg/2 mL EV','peso × 0,06 mL sem diluir',km(0.06*w,2,2,'mL'),'0,3 mg/kg (máx. 10 mg)'],
 ['Midazolam 5 mg/mL IM','peso × 0,04 mL',km(0.04*w,2,2,'mL'),'0,2 mg/kg (máx. 10 mg)'],
 ['Fenitoína 50 mg/mL — ataque','peso × 0,4 mL + 100 mL SF, 20–30 min',km(0.4*w,30,1,'mL'),'20 mg/kg (máx. 1.500 mg)'],
 ['Fenitoína — 1 amp + 245 mL SF (1 mg/mL)','peso × 20 mL',k(20*w,0,'mL'),'20 mg/kg'],
 ['Fenitoína — 2 mL + 8 mL SF (10 mg/mL)','peso × 2 mL',k(2*w,1,'mL'),'20 mg/kg'],
 ['Fenitoína — manutenção','5 mg/kg/dia 12/12h (12 h após ataque)',k(2.5*w,0,'mg por dose'),'1 mg/kg/min'],
 ['Fenobarbital 100 mg/mL — ataque','peso × 0,2 mL da ampola pura, depois diluir em SF/SG 5% e correr em 20 min',k(0.2*w,1,'mL'),'20 mg/kg'],
 ['Glicose (hipoglicemia)','2 mL/kg de SG 10% (1 parte G50% + 4 AD)',k(2*w,0,'mL')+` = ${k(0.4*w,1,'mL')} G50% + ${k(1.6*w,1,'mL')} AD`,'0,2 g/kg'],
 ['Ondansetrona 2 mg/mL EV','0,15 mg/kg (≤ 3 anos 0,1)',cr(0.05*w,Math.min(0.075*w,4),2,'mL'),'máx. 8 mg'],
 ['Naloxona 0,4 mg/mL','0,1 mg/kg (máx. 2 mg)',km(0.25*w,5,2,'mL'),'repetir a cada 2–3 min'],
 ['Flumazenil 0,1 mg/mL','0,01 mg/kg em 30 s (máx. 0,2 mg)',km(0.1*w,2,2,'mL'),''],
 ['N-acetilcisteína VO','ataque 140 mg/kg → 70 mg/kg 4/4h',k(140*w,0,'mg')+' → '+k(70*w,0,'mg'),''],
 ['Carvão ativado','1 g/kg (máx. 50 g) a 10% em água/suco',km(w,50,0,'g'),'até 1 h da ingestão'],
 ['Concentrado de hemácias','10–15 mL/kg em 1–2 h (máx. 4 h)',cr(10*w,15*w,0,'mL'),''],
 ['Plaquetas','1 U/7–10 kg (< 15 kg: 5–10 mL/kg)',w<15?cr(5*w,10*w,0,'mL'):cr(Math.ceil(w/10),Math.ceil(w/7),0,'U'),'em 30 min']]}),
fix:['Volumes calculados pelo peso da criança e limitados à dose máxima (marcados "máx." quando o teto é atingido).','Diluir EV em AD ou SF conforme a droga; IM sempre puro e no vasto lateral da coxa em &lt; 2 anos.']},
{id:'h-hv',t:'Hidratação venosa (seu método)',g:'No hospital — criança',p:1,
html:w=>{const vol=w<=10?100*w:w<=20?1000+50*(w-10):1500+20*(w-20);const pc=vol/100;
 const na=3*pc/1.7,kk=2*pc/1.3,ca=pc/0.5,mg=0.5*pc/0.8;const et=vol<=500?1:vol<=1000?2:vol<=1500?3:4;const hrs=24/et;
 const tot=(vol+na+kk+ca+mg)/et;
 return `<div class="blk b-rx"><h4>Para ${fmt(w)} kg<button class="copy" data-ct>Copiar</button></h4><pre class="mytxt">${T(`1) Volume: §vol§/dia
2) Peso calórico: §pc§
3) Eletrólitos/dia: NaCl 10% §na§ | KCl 10% §k§ | Gluconato de Ca 10% §ca§ | Sulfato de Mg 10% §mg§
4) Número de etapas: §et§ (de §h§ h cada)

HV – §et§ etapa(s) – §h§ horas
- SG 5% _______________ §sg§
- NaCl 10% ___________ §na1§
- KCl 10% ____________ §k1§
- Gluc. de Ca 10%____ §ca1§
- Sulf. de Mg 10%____ §mg1§
Correr em §gts§ gotas/min (§mlh§)`,{vol:k(vol,0,'mL'),pc:k(pc,1,'kg'),na:k(na,1,'mL'),k:k(kk,1,'mL'),ca:k(ca,1,'mL'),mg:k(mg,1,'mL'),et:k(et,0),h:k(hrs,0),sg:k(vol/et,0,'mL'),na1:k(na/et,1,'mL'),k1:k(kk/et,1,'mL'),ca1:k(ca/et,1,'mL'),mg1:k(mg/et,1,'mL'),gts:k(tot/hrs/3,0),mlh:k(tot/hrs,1,'mL/h')})}</pre></div>`},
fix:['Regra: NaCl 10% = 3 × PC ÷ 1,7 · KCl 10% = 2 × PC ÷ 1,3 · Ca = 1 × PC ÷ 0,5 · Mg = 0,5 × PC ÷ 0,8. Etapas: até 500 mL 1; 500–1.000 mL 2; 1.000–1.500 mL 3; > 1.500 mL 4.']},
{id:'h-conv',t:'Crise convulsiva (sua prescrição)',g:'No hospital — criança',p:1,blocks:[['Prescrição',w=>T(`1. DIETA ZERO
2. HIDRATAÇÃO: 20ML/KG EV EM 30MIN = §hid§
3. BENZODIAZEPÍNICO INICIAL
- DIAZEPAM 10MG/2ML -------- FAZER §dzp§ (PESO x 0,06 ML) EV (sem diluir)
- MIDAZOLAM 5MG/ML -------- FAZER §mdz§ (0,2 mg/kg) IM   [se 1mg/ml: §mdz1§]
4. FENITOÍNA 50MG/ML (AMP 5ML)
ATAQUE: 20 MG/KG = §fen§ (PESO X 0,4ML) + 100ML SF0,9% EV, CORRER EM 20-30MIN
DILUIÇÃO: 1AMP + 245ML SF 0,9% -------- FAZER §fen1§ EV (1MG/ML)
             ou 2ML DA AMP + 8ML SF 0,9% -------- FAZER §fen10§ EV (10MG/ML)
MANUTENÇÃO: 5MG/KG/DIA EV DE 12/12H (INICIAR 12H APÓS DOSE DE ATAQUE) - correr a 1mg/kg/min
- FENOBARBITAL 100MG/ML: ATAQUE 20 mg/kg = §fnb§ DA AMPOLA PURA, diluir em SG5% e correr em 20 min
5. CUIDADOS - O2 SOB CATETER NASAL A 3L/MIN - MONITORIZAÇÃO CARDÍACA + OXIMETRIA DE PULSO - GLICEMIA CAPILAR 6/6H E SINAIS VITAIS 1/1H - BALANÇO HIDRICO 6/6H`,{hid:k(20*w,0,'mL'),dzp:km(0.06*w,2,2,'mL'),mdz:km(0.04*w,2,2,'mL'),mdz1:km(0.2*w,10,1,'mL'),fen:km(0.4*w,30,1,'mL'),fen1:k(20*w,0,'mL'),fen10:k(2*w,1,'mL'),fnb:k(0.2*w,1,'mL')})]]},
{id:'h-formula',t:'Fórmula infantil',g:'No hospital — criança',p:1,blocks:[['Orientação',`FÓRMULA INFANTIL DE PARTIDA (TIPO 1 / 0-6 MESES) OU FÓRMULA PARA PREMATURO
DAR _____ ML, VIA ORAL, DE 3/3 HORAS, SOMENTE APÓS AS MAMADAS, CONFORME DILUIÇÃO ABAIXO:

MEDIDA DE FÓRMULA — MEDIDA DE ÁGUA FILTRADA OU FERVIDA
1 — 30ML | 2 — 60ML | 3 — 90ML | ETC.
OBS: - A CADA 1 MEDIDA DE FORMULA, AUMENTAR 30ML DE ÁGUA
     - SEMPRE PRIORIZAR A AMAMENTAÇÃO AO SEIO MATERNO
     - NÃO DAR MAMADEIRA OU CHUPETA
     - SE O COCÔ DO BEBÊ FICAR RESSECADO, DAR 10ML DE ÁGUA FILTRADA 30 MINUTOS APÓS A FÓRMULA`]]}
];
MA.forEach(t=>t.a=1);
function meusBody(tp){
 const w=tp.p?S.wp:S.w;let h='';
 if(tp.p)h+=`<div class="note" style="margin-top:0">Valores em amarelo calculados para <b>${fmt(S.wp)} kg</b> (peso da criança). Conferir antes de usar.</div>`;
 (tp.blocks||[]).forEach(b=>{const body=typeof b[1]=='function'?b[1](w):esc(b[1]);h+=`<div class="blk b-rx"><h4>📋 ${b[0]}<button class="copy" data-ct>Copiar</button></h4><pre class="mytxt">${body}</pre></div>`});
 if(tp.html)h+=tp.html(w);
 if(tp.fix)h+=`<div class="blk b-fx"><h4>📌 Observação</h4><ul>${tp.fix.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
 h+=topicFoot(tp,'meus');
 return h;
}
{const i=MP.findIndex(t=>t.id=='h-doses');const HD=MP.splice(i,1)[0];HD.t='Doses de urgência em mL (IM/EV)';HD.g='Prescrição hospitalar em mL';PED.push(HD)}
MP2.forEach(t=>{t.g={'h-iot':'Sedação e analgesia','h-seringa':'Sedação e analgesia','h-rcp':'Emergências','h-neo':'Recém-nascido e lactente'}[t.id]||'Prescrição hospitalar em mL';PED.push(t)});
const MEUS=MA.concat(MP);
V.meus=(id)=>{if(id){const t0=MEUS.find(x=>x.id==id);if(t0)meusMode=t0.p?'p':'a'}const it=MEUS.filter(t=>meusMode=='a'?t.a:t.p);
 return `<h2 class="sec">Meus textos</h2><p class="lead">Seus textos do dia a dia (anamnese, evolução, condutas e receitas), com botão de copiar. Na criança, os espaços já vêm preenchidos pelo peso.</p>
 <div class="chips"><button class="chip ${meusMode=='a'?'on':''}" data-meus="a">Adulto · ${MA.length}</button><button class="chip ${meusMode=='p'?'on':''}" data-meus="p">Criança · ${MP.length}</button>${meusMode=='p'?`<span class="inline-in" style="margin-left:8px">Peso da criança <input type="number" id="pedW" value="${S.wp}" inputmode="decimal"> kg</span>`:''}</div>`+groups(it,'meus')};
document.addEventListener('click',e=>{const t=e.target;
 if(t.dataset.meus){meusMode=t.dataset.meus;rerender();return}
 if(t.matches('[data-ct]')){const p=t.closest('.blk').querySelector('pre');if(!p)return;const txt=typeof getTxt=='function'?getTxt(p):p.textContent;(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('Copiado'),()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Copiado')}catch(x){}ta.remove()})}});
