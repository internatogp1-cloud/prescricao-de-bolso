/* ================= MEDICAMENTOS A–Z ================= */
const SA='Sem ajuste.';
const MEDS=[
{n:'AAS (ácido acetilsalicílico)',c:'Antiplaquetário',vo:'SCA: 300 mg mastigado, depois 100 mg 1x/dia após almoço.',r:SA,o:'Evitar com ClCr < 10 em dose analgésica. Contraindicado < 18 anos em virose (Reye).'},
{n:'Acetilcisteína',c:'Antídoto e mucolítico',ev:w=>`Paracetamol (esquema 21 h): 150 mg/kg = ${c(150*Math.min(w,100),0,'mg')} em SG 5% 200 mL em 1 h → 50 mg/kg = ${c(50*Math.min(w,100),0,'mg')} em 500 mL em 4 h → 100 mg/kg = ${c(100*Math.min(w,100),0,'mg')} em 1.000 mL em 16 h (peso máx. 100 kg para o cálculo).`,vo:'Mucolítico: 600 mg 1x/dia.',r:SA},
{n:'Aciclovir',c:'Antiviral',ev:w=>`10 mg/kg = ${c(10*w,0,'mg')} EV 8/8h em SF 100–250 mL em 1 h (encefalite, zóster disseminado). Hidratar.`,vo:'Zóster: 800 mg 5x/dia por 7 dias. Herpes labial/genital: 400 mg 8/8h por 5–7 dias.',r:[[50,999,'dose plena'],[25,50,'EV 12/12h; VO 800 mg 8/8h'],[10,25,'EV 24/24h; VO 800 mg 12/12h'],[0,10,'EV 50% 24/24h; VO 800 mg 12/12h']],o:'Nefrotoxicidade por cristalúria: hidratação.'},
{n:'Adenosina',c:'Antiarrítmico',ev:'6 mg EV em bolus rápido + flush 20 mL SF; se não reverter, 12 mg. Reduzir para 3 mg se acesso central, dipiridamol ou transplante cardíaco.',r:SA,o:'Evitar em asma grave e FA pré-excitada.'},
{n:'Adrenalina',c:'Vasopressor',ev:w=>`PCR: 1 mg EV a cada 3–5 min. Anafilaxia: 0,5 mg IM. Infusão: 4 mg + SG 5% 246 mL = 16 mcg/mL; 0,05 mcg/kg/min = ${c(mlh(0.05,w,16),1,'mL/h')}.`,r:SA},
{n:'Albumina 20%',c:'Coloide',ev:'Paracentese > 5 L: 6–8 g/L retirado. PBE: 1,5 g/kg D1 e 1 g/kg D3. SHR: 1 g/kg/dia por 2 dias (máx. 100 g). 50 mL = 10 g.',r:SA},
{n:'Alopurinol',c:'Redutor de urato',vo:'Iniciar 100 mg/dia (50 mg se DRC) e subir 100 mg a cada 2–4 semanas até urato < 6.',r:[[60,999,'iniciar 100 mg'],[30,60,'iniciar 50–100 mg'],[0,30,'iniciar 50 mg; titular devagar']],o:'HLA-B*58:01 (asiáticos): risco de SSJ. Não iniciar na crise sem profilaxia com colchicina.'},
{n:'Alteplase',c:'Trombolítico',ev:w=>`AVCi: 0,9 mg/kg = ${cm(0.9*w,90,1,'mg')} (10% bolus, resto em 60 min). TEP: 100 mg em 2 h. IAM: 15 mg bolus + 0,75 mg/kg = ${cm(0.75*w,50,0,'mg')} em 30 min + 0,5 mg/kg = ${cm(0.5*w,35,0,'mg')} em 60 min (máx. 100 mg).`,r:SA},
{n:'Amicacina',c:'Aminoglicosídeo',ev:w=>`15 mg/kg = ${c(15*w,0,'mg')} EV 1x/dia em SF 100 mL em 30–60 min (choque/MR: 20–25 mg/kg).`,r:[[60,999,'24/24h'],[40,60,'36/36h'],[20,40,'48/48h'],[0,20,'dose única e redosar por nível']],o:'Nefro e ototóxico; dosar vale.'},
{n:'Amiodarona',c:'Antiarrítmico',ev:w=>`PCR: 300 mg → 150 mg. Com pulso: 150 mg em SG 5% 100 mL em 10 min; 900 mg em SG 5% 500 mL: 1 mg/min (${c(60/1.8,0,'mL/h')}) por 6 h e 0,5 mg/min (${c(30/1.8,0,'mL/h')}) por 18 h.`,vo:'Ataque 200 mg 8/8h por 7 dias → 200 mg 12/12h por 7 dias → 200 mg/dia.',r:SA,o:'Somente SG 5%. Flebite: preferir acesso central. Interação com varfarina e digoxina; TSH e função hepática.'},
{n:'Amitriptilina',c:'Antidepressivo tricíclico',vo:'Dor neuropática/enxaqueca: 12,5–25 mg à noite, subir até 75 mg.',r:SA,o:'Anticolinérgico (evitar no idoso), QT longo, letal em overdose.'},
{n:'Amoxicilina',c:'Penicilina',vo:'500 mg 8/8h (PAC: 1 g 8/8h). OMA/sinusite: 500–875 mg 12/12h ou 500 mg 8/8h.',r:[[30,999,'dose plena'],[10,30,'500 mg 12/12h'],[0,10,'500 mg 24/24h']]},
{n:'Amoxicilina-clavulanato',c:'Penicilina + inibidor',ev:'1 g/200 mg EV 8/8h.',vo:'875/125 mg 12/12h ou 500/125 mg 8/8h.',r:[[30,999,'dose plena'],[10,30,'500/125 12/12h (não usar 875)'],[0,10,'500/125 24/24h']],o:'Diarreia frequente; tomar no início da refeição.'},
{n:'Ampicilina',c:'Penicilina',ev:'1–2 g EV 6/6h; meningite/endocardite: 2 g 4/4h.',r:[[50,999,'dose plena'],[10,50,'6/6–12/12h'],[0,10,'12/12–24/24h']]},
{n:'Ampicilina-sulbactam',c:'Penicilina + inibidor',ev:'3 g EV 6/6h (CRAB: até 9 g de sulbactam/dia em infusão estendida).',r:[[30,999,'3 g 6/6h'],[15,30,'3 g 12/12h'],[0,15,'3 g 24/24h']]},
{n:'Anfotericina B lipossomal',c:'Antifúngico',ev:w=>`3–5 mg/kg = ${cr(3*w,5*w,0,'mg')} EV 1x/dia em SG 5% em 2 h.`,r:SA,o:'Hidratar com SF; monitorar K, Mg e creatinina.'},
{n:'Anlodipino',c:'Bloqueador de canal de cálcio',vo:'5–10 mg 1x/dia.',r:SA,o:'Edema de MMII dose-dependente.'},
{n:'Apixabana',c:'Anticoagulante oral',vo:'FA: 5 mg 12/12h (2,5 mg se 2 de: ≥ 80 anos, ≤ 60 kg, Cr ≥ 1,5). TEV: 10 mg 12/12h por 7 dias → 5 mg 12/12h.',r:[[25,999,'dose conforme indicação'],[15,25,'FA: 2,5 mg 12/12h; TEV: usar com cautela'],[0,15,'evitar (dados limitados)']]},
{n:'Atenolol',c:'Betabloqueador',vo:'25–100 mg 1x/dia.',r:[[35,999,'dose plena'],[15,35,'máx. 50 mg/dia'],[0,15,'máx. 25 mg/dia']]},
{n:'Atorvastatina',c:'Estatina',vo:'Alta intensidade 40–80 mg 1x/dia; moderada 10–20 mg.',r:SA},
{n:'Atropina',c:'Anticolinérgico',ev:'Bradicardia: 1 mg EV a cada 3–5 min (máx. 3 mg). Organofosforado: 2–5 mg e dobrar a cada 5 min até secar secreções.',r:SA},
{n:'Azitromicina',c:'Macrolídeo',ev:'500 mg EV 1x/dia em SF 250 mL em ≥ 1 h.',vo:'500 mg 1x/dia por 3–5 dias. Uretrite: 1 g dose única.',r:SA,o:'QT longo.'},
{n:'Benzilpenicilina benzatina',c:'Penicilina',ev:'Faringite: 1.200.000 UI IM dose única. Sífilis recente: 2.400.000 UI IM (1.200.000 em cada glúteo); tardia: 2.400.000 UI semanal × 3.',r:SA},
{n:'Bicarbonato de sódio 8,4%',c:'Alcalinizante',ev:'1 mEq/mL. Hipercalemia com acidose: 50–100 mEq. Intoxicação por tricíclico: 1–2 mEq/kg em bolus até QRS < 100 ms.',r:SA},
{n:'Bisoprolol',c:'Betabloqueador',vo:'IC: 1,25 mg/dia, dobrar a cada 2 semanas até 10 mg. HAS/FA: 2,5–10 mg/dia.',r:[[20,999,'dose plena'],[0,20,'máx. 10 mg']]},
{n:'Bromoprida',c:'Antiemético',ev:'10 mg EV/IM 8/8h.',vo:'10 mg 8/8h antes das refeições.',r:SA,o:'Extrapiramidal (como metoclopramida).'},
{n:'Budesonida-formoterol',c:'Corticoide + LABA inalatório',vo:'200/6 mcg: 1–2 inalações 12/12h + 1 inalação se necessário (máx. 12/dia) — estratégia MART.',r:SA},
{n:'Captopril',c:'IECA',vo:'12,5–50 mg 8/8–12/12h.',r:[[30,999,'dose plena'],[10,30,'iniciar 6,25–12,5 mg'],[0,10,'evitar/cautela']],o:'Não usar sublingual na "urgência" hipertensiva.'},
{n:'Carbamazepina',c:'Anticonvulsivante',vo:'200 mg 12/12h, aumentar até 400 mg 8/8–12/12h. Neuralgia do trigêmeo: 100–200 mg 12/12h.',r:SA,o:'Indutor enzimático; hiponatremia; HLA-B*15:02 (SSJ).'},
{n:'Carvão ativado',c:'Adsorvente',vo:'1 g/kg (máx. 50 g) VO/SNG até 1 h da ingestão, se via aérea protegida.',r:SA,o:'Não adsorve álcoois, lítio, ferro, ácidos/álcalis.'},
{n:'Carvedilol',c:'Betabloqueador',vo:'IC: 3,125 mg 12/12h, dobrar a cada 2 semanas até 25 mg 12/12h (50 mg se > 85 kg). Cirrose: 6,25–12,5 mg/dia.',r:SA},
{n:'Cefalexina',c:'Cefalosporina 1ª',vo:'500 mg 6/6h (pele: 5–7 dias; ITU: 7 dias).',r:[[50,999,'500 mg 6/6h'],[10,50,'500 mg 8/8–12/12h'],[0,10,'500 mg 12/12–24/24h']]},
{n:'Cefazolina',c:'Cefalosporina 1ª',ev:w=>`1–2 g EV 8/8h. Profilaxia cirúrgica: ${w>=120?'3 g':'2 g'} 30–60 min antes.`,r:[[35,999,'2 g 8/8h'],[11,35,'1 g 12/12h'],[0,11,'1 g 24/24h']]},
{n:'Cefepima',c:'Cefalosporina 4ª',ev:'2 g EV 8/8h em SF 100 mL (30 min ou infusão estendida de 3–4 h).',r:[[60,999,'2 g 8/8h'],[30,60,'2 g 12/12h'],[11,30,'2 g 24/24h'],[0,11,'1 g 24/24h']],o:'Neurotoxicidade (encefalopatia, mioclonia) se não ajustada.'},
{n:'Ceftazidima-avibactam',c:'Cefalosporina + inibidor',ev:'2,5 g EV 8/8h em 2 h.',r:[[50,999,'2,5 g 8/8h'],[31,50,'1,25 g 8/8h'],[16,31,'0,94 g 12/12h'],[6,16,'0,94 g 24/24h'],[0,6,'0,94 g 48/48h']],o:'Reserva: KPC/OXA-48; associar aztreonam para metalo-β-lactamase.'},
{n:'Ceftriaxona',c:'Cefalosporina 3ª',ev:'1–2 g EV/IM 1x/dia; meningite 2 g 12/12h. Diluir em SF 100 mL (EV) ou lidocaína 1% (IM).',r:SA,o:'Não misturar com cálcio EV em neonatos. Barro biliar.'},
{n:'Cetamina',c:'Anestésico dissociativo',ev:w=>`Indução 1–2 mg/kg = ${cr(w,2*w,0,'mg')}; analgesia 0,1–0,3 mg/kg = ${cr(0.1*w,0.3*w,0,'mg')}; agitação 4–5 mg/kg IM.`,r:SA},
{n:'Cetoprofeno',c:'AINE',ev:'100 mg EV em SF 100 mL em 20 min, até 12/12h.',vo:'100 mg 12/12h ou 150 mg (liberação prolongada) 1x/dia.',r:[[60,999,'dose plena'],[30,60,'evitar/curto prazo'],[0,30,'evitar']]},
{n:'Ciclobenzaprina',c:'Relaxante muscular',vo:'5–10 mg à noite (até 8/8h) por até 2–3 semanas.',r:SA,o:'Anticolinérgico; evitar no idoso.'},
{n:'Ciprofloxacino',c:'Quinolona',ev:'400 mg EV 12/12h (8/8h para Pseudomonas).',vo:'500 mg 12/12h (pielonefrite 7 dias).',r:[[30,999,'dose plena'],[0,30,'500 mg 24/24h (EV 400 mg 24/24h)']],o:'Tendinopatia, QT, disglicemia, aneurisma; interage com cátions (separar 2 h).'},
{n:'Claritromicina',c:'Macrolídeo',vo:'500 mg 12/12h.',ev:'500 mg EV 12/12h.',r:[[30,999,'dose plena'],[0,30,'50% da dose']],o:'Forte inibidor de CYP3A4 (estatinas!); QT.'},
{n:'Clindamicina',c:'Lincosamida',ev:'600–900 mg EV 8/8h (necrosante: 900 mg 8/8h).',vo:'300–450 mg 6/6–8/8h.',r:SA,o:'C. difficile.'},
{n:'Clonazepam',c:'Benzodiazepínico',vo:'0,25–2 mg à noite (até 3x/dia).',r:SA,o:'Notificação B (azul). Evitar no idoso.'},
{n:'Clopidogrel',c:'Antiplaquetário',vo:'Ataque 300–600 mg; manutenção 75 mg/dia.',r:SA,o:'Suspender 5 dias antes de cirurgia.'},
{n:'Cloreto de potássio 19,1%',c:'Eletrólito',ev:'2,56 mEq/mL (10 mL = 25 mEq). Periférico ≤ 10 mEq/h e ≤ 40–60 mEq/L; central até 20 mEq/h com monitor.',vo:'Xarope 6% (0,8 mEq/mL): 15 mL 8/8h. Comprimido 600 mg = 8 mEq.',r:[[30,999,'cautela habitual'],[0,30,'reduzir dose; K frequente']],o:'NUNCA em bolus EV.'},
{n:'Colchicina',c:'Anti-inflamatório',vo:'Gota: 1 mg + 0,5 mg após 1 h; depois 0,5 mg 12/12h. Pericardite: 0,5 mg 12/12h (≤ 70 kg: 1x/dia) por 3 meses.',r:[[30,999,'dose plena'],[0,30,'0,5 mg dose única; não repetir em < 2 semanas']],o:'Interação grave com claritromicina, ciclosporina, azólicos.'},
{n:'Complexo protrombínico (4 fatores)',c:'Reversor',ev:w=>`25–50 UI/kg = ${cr(25*w,50*w,0,'UI')} EV (INR 2–4: 25; 4–6: 35; > 6: 50) + vitamina K 10 mg EV.`,r:SA},
{n:'Dabigatrana',c:'Anticoagulante oral',vo:'150 mg 12/12h (110 mg 12/12h se ≥ 80 anos ou alto risco de sangramento).',r:[[50,999,'150 mg 12/12h'],[30,50,'150 ou 110 mg 12/12h'],[0,30,'contraindicada']],o:'Reversor: idarucizumabe 5 g.'},
{n:'Dapagliflozina',c:'iSGLT2',vo:'10 mg 1x/dia (IC, DRC, DM2).',r:[[25,999,'10 mg/dia'],[0,25,'pode manter se já em uso (IC/DRC); não iniciar para glicemia']],o:'CAD euglicêmica; suspender 3 dias antes de cirurgia e em doença aguda grave.'},
{n:'Dexametasona',c:'Corticoide',ev:'Meningite: 10 mg 6/6h por 4 dias. Edema cerebral tumoral: 10 mg ataque → 4 mg 6/6h. Enxaqueca: 10 mg dose única.',vo:'Crupe: 0,15–0,6 mg/kg dose única.',r:SA},
{n:'Dexclorfeniramina',c:'Anti-histamínico 1ª geração',ev:'5 mg IM/EV.',vo:'2 mg 6/6–8/8h.',r:SA,o:'Sedação; evitar no idoso.'},
{n:'Dexmedetomidina',c:'Sedativo alfa-2',ev:w=>`200 mcg + SF 48 mL = 4 mcg/mL; 0,2–1,4 mcg/kg/h = ${cr(0.2*w/4,1.4*w/4,1,'mL/h')}. Sem bolus no instável.`,r:SA,o:'Bradicardia e hipotensão.'},
{n:'Diazepam',c:'Benzodiazepínico',ev:w=>`Crise: 0,15–0,2 mg/kg (máx. 10 mg/dose) = ${cm(0.2*w,10,0,'mg')} EV em 2 min, sem diluir; repetir 1x em 5 min.`,vo:'Abstinência: 10–20 mg 1/1h por CIWA. Ansiedade: 5–10 mg.',r:SA,o:'Não diluir (precipita). Notificação B.'},
{n:'Diclofenaco',c:'AINE',ev:'75 mg IM profundo.',vo:'50 mg 8/8h por até 5 dias.',r:[[60,999,'dose plena'],[0,60,'evitar']]},
{n:'Digoxina',c:'Digitálico',vo:'0,125–0,25 mg/dia (idoso/DRC: 0,0625–0,125).',ev:'Deslanosídeo 0,4 mg EV (até 0,8 mg/dia) para controle agudo de FC.',r:[[50,999,'dose habitual'],[10,50,'reduzir 25–75%; nível sérico'],[0,10,'evitar ou 0,0625 mg em dias alternados']],o:'Nível 0,5–0,9 ng/mL. Hipocalemia potencializa toxicidade.'},
{n:'Diltiazem',c:'Bloqueador de canal de cálcio',ev:w=>`0,25 mg/kg = ${c(0.25*w,0,'mg')} EV em 2 min; 2ª dose 0,35 mg/kg após 15 min. Infusão 5–15 mg/h.`,vo:'30–90 mg 6/6–8/8h; liberação prolongada 120–360 mg/dia.',r:SA,o:'Evitar se FE reduzida e na FA pré-excitada.'},
{n:'Dimenidrinato',c:'Antiemético e antivertiginoso',ev:'30 mg EV (com piridoxina) diluído, ou 50 mg IM, até 6/6h.',vo:'50 mg 6/6h.',r:SA,o:'Sedação.'},
{n:'Dipirona',c:'Analgésico e antitérmico',ev:'1 g EV 6/6h (até 2 g/dose em dor intensa; máx. 4–5 g/dia).',vo:'500 mg–1 g 6/6h.',r:SA,o:'Agranulocitose rara; hipotensão se EV rápida.'},
{n:'Dobutamina',c:'Inotrópico',ev:w=>`250 mg + SG 5% 230 mL = 1.000 mcg/mL; 2,5–20 mcg/kg/min (5 mcg/kg/min = ${c(mlh(5,w,1000),1,'mL/h')}).`,r:SA},
{n:'Domperidona',c:'Procinético',vo:'10 mg 8/8h antes das refeições (máx. 30 mg/dia, por até 1 semana).',r:[[30,999,'dose plena'],[0,30,'10 mg 1–2x/dia']],o:'QT longo.'},
{n:'Doxiciclina',c:'Tetraciclina',vo:'100 mg 12/12h (leptospirose leve 7 dias; MRSA comunitário 5–7 dias).',r:SA,o:'Tomar com água, em pé; fotossensibilidade.'},
{n:'Enalapril',c:'IECA',vo:'5–20 mg 12/12h (IC: iniciar 2,5 mg 12/12h).',r:[[30,999,'dose plena'],[0,30,'iniciar 2,5 mg/dia']]},
{n:'Enoxaparina',c:'Heparina de baixo peso',ev:w=>`Tratamento: 1 mg/kg = ${c(w,0,'mg')} SC 12/12h. Profilaxia: 40 mg SC 1x/dia.`,r:[[30,999,'dose plena'],[0,30,'tratamento: 1 mg/kg 24/24h; profilaxia: 20 mg/dia']],o:'Peso > 120 kg/IMC ≥ 40: considerar anti-Xa.'},
{n:'Ertapenem',c:'Carbapenêmico',ev:'1 g EV/IM 1x/dia.',r:[[30,999,'1 g/dia'],[0,30,'500 mg/dia']],o:'Não cobre Pseudomonas, Acinetobacter, enterococo.'},
{n:'Escitalopram',c:'Antidepressivo ISRS',vo:'5–10 mg/dia, até 20 mg (idoso máx. 10 mg).',r:SA,o:'QT longo; hiponatremia no idoso. Receita C1.'},
{n:'Escopolamina (butilbrometo)',c:'Antiespasmódico',ev:'20 mg EV/IM até 6/6h. Sororoca: 20 mg SC 6/6–8/8h.',vo:'10–20 mg 6/6–8/8h.',r:SA},
{n:'Esmolol',c:'Betabloqueador EV',ev:w=>`Bolus 500 mcg/kg = ${c(0.5*w,0,'mg')} em 1 min; infusão 50–300 mcg/kg/min (10 mg/mL → 50 mcg/kg/min = ${c(0.05*w*6,1,'mL/h')}).`,r:SA},
{n:'Espironolactona',c:'Antagonista de aldosterona',vo:'IC: 25–50 mg/dia. Ascite: 100–400 mg/dia (com furosemida 40–160).',r:[[50,999,'dose plena'],[30,50,'25 mg/dia ou dias alternados; K frequente'],[0,30,'evitar']],o:'Hipercalemia; ginecomastia.'},
{n:'Etomidato',c:'Hipnótico',ev:w=>`0,3 mg/kg = ${c(0.3*w,0,'mg')} EV.`,r:SA,o:'Supressão adrenal transitória.'},
{n:'Fenitoína',c:'Anticonvulsivante',ev:w=>`Ataque 20 mg/kg = ${c(20*w,0,'mg')} em SF (só SF), ≤ 50 mg/min com monitor. Manutenção 100 mg 8/8h.`,vo:'100 mg 8/8h.',r:SA,o:'Nível corrigido pela albumina. Hipotensão, bradiarritmia, flebite.'},
{n:'Fenobarbital',c:'Anticonvulsivante',ev:w=>`20 mg/kg = ${c(20*w,0,'mg')} EV a 50–100 mg/min.`,vo:'100 mg à noite.',r:[[10,999,'dose habitual'],[0,10,'aumentar intervalo']],o:'Depressão respiratória.'},
{n:'Fentanil',c:'Opioide',ev:w=>`Bolus 1–2 mcg/kg = ${cr(w,2*w,0,'mcg')}. Infusão 2.500 mcg/250 mL = 10 mcg/mL; 1 mcg/kg/h = ${c(w/10,1,'mL/h')}.`,r:SA,o:'Preferível ao morfina na DRC. Notificação A.'},
{n:'Fexofenadina',c:'Anti-histamínico 2ª geração',vo:'180 mg 1x/dia (ou 120 mg).',r:[[30,999,'dose plena'],[0,30,'60 mg/dia']]},
{n:'Fluconazol',c:'Azólico',ev:'Candidemia (sensível): ataque 800 mg → 400 mg/dia.',vo:'Candidíase vaginal: 150 mg dose única. Esofágica: 200–400 mg/dia 14–21 dias.',r:[[50,999,'dose plena'],[0,50,'ataque pleno; manutenção 50%']],o:'QT; inibidor de CYP (varfarina).'},
{n:'Flumazenil',c:'Antídoto',ev:'0,2 mg EV a cada 1 min até 1 mg.',r:SA,o:'Pode precipitar convulsão em usuário crônico de benzodiazepínico ou intoxicação mista com tricíclico.'},
{n:'Fosfomicina',c:'Fosfonato',vo:'Cistite: 3 g dose única diluída em água, à noite.',r:SA},
{n:'Furosemida',c:'Diurético de alça',ev:'EAP: 40–80 mg EV (ou 1–2,5x a dose oral). Infusão 5–20 mg/h.',vo:'20–80 mg 1–2x/dia.',r:SA,o:'Com ClCr baixo são necessárias doses MAIORES para efeito.'},
{n:'Gabapentina',c:'Anticonvulsivante e dor neuropática',vo:'300 mg à noite, subir até 300–600 mg 8/8h.',r:[[60,999,'até 3.600 mg/dia'],[30,60,'até 1.400 mg/dia (12/12h)'],[15,30,'até 700 mg/dia'],[0,15,'até 300 mg/dia']],o:'Sedação, tontura; receita C1.'},
{n:'Gentamicina',c:'Aminoglicosídeo',ev:w=>`5–7 mg/kg = ${cr(5*w,7*w,0,'mg')} EV 1x/dia.`,r:[[60,999,'24/24h'],[40,60,'36/36h'],[20,40,'48/48h'],[0,20,'por nível']]},
{n:'Glicose 50%',c:'Hipoglicemia',ev:'50 mL (25 g) EV; preferir veia calibrosa (irritante). Alternativa: SG 10% 250 mL.',r:SA},
{n:'Gluconato de cálcio 10%',c:'Eletrólito',ev:'Hipercalemia: 30 mL EV em 10 min. Hipocalcemia sintomática: 10–20 mL em 10 min + infusão.',r:SA,o:'Não misturar com bicarbonato.'},
{n:'Haloperidol',c:'Antipsicótico',ev:'Agitação: 5 mg IM (idoso 0,5–1 mg). Náusea paliativa: 0,5–1 mg.',vo:'0,5–5 mg 8/8–12/12h.',r:SA,o:'QT, extrapiramidal; evitar em Parkinson.'},
{n:'Heparina não fracionada',c:'Anticoagulante',ev:w=>`Profilaxia 5.000 UI SC 8/8–12/12h. Plena: 80 UI/kg = ${c(80*w,0,'UI')} bolus + 18 UI/kg/h = ${c(18*w,0,'UI/h')} (100 UI/mL → ${c(0.18*w,1,'mL/h')}).`,r:SA,o:'Reversão: protamina. Plaquetas (HIT).'},
{n:'Hidralazina',c:'Vasodilatador',ev:'Pré-eclâmpsia: 5 mg EV a cada 20 min (máx. 30 mg).',vo:'25–50 mg 8/8h (IC: com nitrato).',r:SA},
{n:'Hidroclorotiazida',c:'Diurético tiazídico',vo:'12,5–25 mg 1x/dia.',r:[[30,999,'dose plena'],[0,30,'pouco eficaz isolada']],o:'Hiponatremia, hipocalemia, hiperuricemia.'},
{n:'Hidrocortisona',c:'Corticoide',ev:'Choque séptico: 50 mg 6/6h. Insuficiência adrenal: 100 mg bolus → 50 mg 6/6h. Anafilaxia/asma: 200 mg.',r:SA},
{n:'Ibuprofeno',c:'AINE',vo:'400–600 mg 6/6–8/8h (máx. 2,4 g/dia).',r:[[60,999,'dose plena'],[0,60,'evitar']]},
{n:'Insulina regular',c:'Insulina rápida',ev:w=>`CAD: 0,1 UI/kg/h = ${c(0.1*w,1,'UI/h')} (100 UI/100 mL). Hipercalemia: 10 UI + 25 g glicose.`,vo:'SC: 30 min antes das refeições conforme esquema.',r:[[50,999,'habitual'],[10,50,'reduzir ~25%'],[0,10,'reduzir ~50%']]},
{n:'Ipratrópio',c:'Broncodilatador anticolinérgico',vo:'Nebulização 500 mcg (40 gotas de 0,25 mg/mL) a cada 20 min × 3 na crise, depois 6/6h. Spray 20 mcg: 4–8 jatos.',r:SA},
{n:'Isossorbida, dinitrato',c:'Nitrato',vo:'5 mg SL na dor anginosa (até 3x a cada 5 min).',r:SA,o:'Contraindicado com sildenafil/tadalafila recente e IAM de VD.'},
{n:'Ivermectina',c:'Antiparasitário',vo:w=>`200 mcg/kg = ${c(0.2*w,1,'mg')} (cp 6 mg: ${c(Math.round(0.2*w/6*2)/2,1,'cp')}) dose única; repetir em 7–14 dias na escabiose. Em jejum.`,r:SA},
{n:'Lactulose',c:'Laxante osmótico',vo:'Constipação: 15–30 mL/dia. Encefalopatia: 20–30 mL 8/8–12/12h (2–3 evacuações pastosas/dia).',r:SA},
{n:'Levetiracetam',c:'Anticonvulsivante',ev:w=>`Estado de mal: 60 mg/kg = ${cm(60*w,4500,0,'mg')} em SF 100 mL em 10 min. Manutenção 500–1.500 mg 12/12h.`,vo:'500–1.500 mg 12/12h.',r:[[80,999,'500–1.500 mg 12/12h'],[50,80,'500–1.000 mg 12/12h'],[30,50,'250–750 mg 12/12h'],[0,30,'250–500 mg 12/12h (diálise: + 250–500 após)']],o:'Irritabilidade.'},
{n:'Levofloxacino',c:'Quinolona',ev:'750 mg EV 1x/dia.',vo:'750 mg 1x/dia (PAC 5 dias).',r:[[50,999,'750 mg 24/24h'],[20,50,'750 mg 48/48h'],[0,20,'750 mg → 500 mg 48/48h']]},
{n:'Levotiroxina',c:'Hormônio tireoidiano',vo:'1,6 mcg/kg/dia em jejum (idoso/coronariopata: 25–50 mcg e subir devagar).',r:SA},
{n:'Lidocaína',c:'Anestésico local e antiarrítmico',ev:w=>`PCR: 1–1,5 mg/kg = ${cr(w,1.5*w,0,'mg')}. Anestesia: máx. 4,5 mg/kg = ${cm(4.5*w,300,0,'mg')} (com vasoconstritor 7 mg/kg = ${cm(7*w,500,0,'mg')}).`,r:SA},
{n:'Linezolida',c:'Oxazolidinona',ev:'600 mg EV 12/12h.',vo:'600 mg 12/12h.',r:SA,o:'Mielossupressão > 2 semanas; síndrome serotoninérgica com ISRS.'},
{n:'Loratadina',c:'Anti-histamínico 2ª geração',vo:'10 mg 1x/dia.',r:[[30,999,'10 mg/dia'],[0,30,'10 mg em dias alternados']]},
{n:'Losartana',c:'BRA',vo:'50–100 mg/dia (IC: iniciar 25 mg).',r:SA,o:'Hipercalemia; não associar a IECA.'},
{n:'Manitol 20%',c:'Diurético osmótico',ev:w=>`0,5–1 g/kg = ${cr(2.5*w,5*w,0,'mL')} EV em 15–20 min.`,r:SA,o:'Gap osmolar > 20 contraindica nova dose.'},
{n:'Meropenem',c:'Carbapenêmico',ev:'1 g EV 8/8h (2 g 8/8h no SNC/Pseudomonas), infusão estendida de 3 h no grave.',r:[[50,999,'1 g 8/8h'],[26,50,'1 g 12/12h'],[10,26,'500 mg 12/12h'],[0,10,'500 mg 24/24h']],o:'Reduz muito o nível de valproato.'},
{n:'Metformina',c:'Biguanida',vo:'500 mg com jantar, subir até 1.000 mg 12/12h (XR 500–2.000 mg 1x/dia).',r:[[45,999,'dose plena'],[30,45,'máx. 1.000 mg/dia; não iniciar'],[0,30,'contraindicada']],o:'Suspender em contraste com LRA, choque, hipóxia.'},
{n:'Metilprednisolona',c:'Corticoide',ev:'Asma/DPOC: 40–80 mg/dia. Pulso: 500–1.000 mg/dia por 3 dias.',r:SA},
{n:'Metoclopramida',c:'Antiemético',ev:'10 mg EV lento (2 min) 8/8h.',vo:'10 mg 8/8h.',r:[[40,999,'dose plena'],[0,40,'5 mg 8/8h']],o:'Acatisia/extrapiramidal; evitar em Parkinson e < 1 ano.'},
{n:'Metoprolol',c:'Betabloqueador',ev:'5 mg EV em 2 min, a cada 5 min (máx. 15 mg).',vo:'Tartarato 25–100 mg 12/12h; succinato 25–200 mg 1x/dia.',r:SA},
{n:'Metronidazol',c:'Nitroimidazol',ev:'500 mg EV 8/8h.',vo:'500 mg 8/8h (C. difficile não é mais 1ª linha). Vaginose: 500 mg 12/12h por 7 dias.',r:SA,o:'Efeito antabuse; neuropatia em uso longo.'},
{n:'Midazolam',c:'Benzodiazepínico',ev:w=>`Crise: 10 mg IM (≥ 40 kg). Sedação: 0,02–0,05 mg/kg = ${cr(0.02*w,0.05*w,1,'mg')}. Infusão 150 mg/150 mL: 0,05 mg/kg/h = ${c(0.05*w,1,'mL/h')}.`,r:[[10,999,'habitual'],[0,10,'reduzir 50% (acúmulo de metabólito)']],o:'Notificação B.'},
{n:'Morfina',c:'Opioide',ev:w=>`0,05–0,1 mg/kg = ${cr(0.05*w,0.1*w,1,'mg')} EV, titular 2–3 mg a cada 5–10 min.`,vo:'Liberação imediata 5–10 mg 4/4h.',r:[[50,999,'habitual'],[10,50,'reduzir 25–50%, aumentar intervalo'],[0,10,'evitar (metabólitos ativos) — preferir fentanil']],o:'Notificação A. Prescrever laxante.'},
{n:'Naloxona',c:'Antídoto opioide',ev:'0,4 mg EV/IM/IN (usuário crônico: 0,04 mg, titular). Repetir a cada 2–3 min até 2–10 mg; infusão 2/3 da dose eficaz por hora.',r:SA},
{n:'Naproxeno',c:'AINE',vo:'500 mg 12/12h (gota: 500 mg 12/12h 5–7 dias).',r:[[60,999,'dose plena'],[0,60,'evitar']]},
{n:'Nifedipino retard',c:'Bloqueador de canal de cálcio',vo:'20 mg 12/12h (retard) ou 30–60 mg/dia (oros). Pré-eclâmpsia: 10 mg VO (liberação imediata) a cada 20–30 min.',r:SA,o:'Não usar sublingual em urgência hipertensiva.'},
{n:'Nitrofurantoína',c:'Nitrofurano',vo:'100 mg 6/6h por 5 dias (macrocristais 100 mg 12/12h).',r:[[30,999,'dose plena'],[0,30,'evitar']],o:'Só para cistite; não atinge rim.'},
{n:'Nitroglicerina',c:'Vasodilatador',ev:'50 mg + SG 5% 240 mL = 200 mcg/mL; 10–20 mcg/min (3–6 mL/h), subir 10–20 a cada 3–5 min até 200.',r:SA,o:'Equipo e frasco próprios (adsorve no PVC).'},
{n:'Nitroprussiato de sódio',c:'Vasodilatador',ev:w=>`50 mg + SG 5% 248 mL = 200 mcg/mL; 0,3–2 mcg/kg/min (0,5 = ${c(mlh(0.5,w,200),1,'mL/h')}).`,r:[[30,999,'habitual'],[0,30,'risco de tiocianato: curto prazo e dose baixa']],o:'Proteger da luz.'},
{n:'Noradrenalina',c:'Vasopressor',ev:w=>`16 mg (base) + SG 5% até 250 mL = 64 mcg/mL; 0,1 mcg/kg/min = ${c(mlh(0.1,w,64),1,'mL/h')}; faixa 0,05–1.`,r:SA,o:'Confira se a ampola está em base ou hemitartarato.'},
{n:'Octreotida',c:'Análogo de somatostatina',ev:'HDA varicosa: 50 mcg bolus + 50 mcg/h por 2–5 dias. Hipoglicemia por sulfonilureia: 50–100 mcg SC 8/8h.',r:SA},
{n:'Olanzapina',c:'Antipsicótico',ev:'Agitação: 10 mg IM (não associar benzodiazepínico parenteral na 1ª hora).',vo:'5–20 mg/dia. Náusea refratária: 2,5–5 mg.',r:SA},
{n:'Omeprazol',c:'IBP',ev:'HDA: 80 mg bolus → 40 mg 12/12h (ou 8 mg/h).',vo:'20–40 mg em jejum.',r:SA,o:'Uso prolongado: hipomagnesemia, C. difficile, fratura.'},
{n:'Ondansetrona',c:'Antiemético',ev:'4–8 mg EV em 15 min até 8/8h.',vo:'4–8 mg (ODT/sublingual) 8/8h.',r:SA,o:'QT; constipação.'},
{n:'Oseltamivir',c:'Antiviral',vo:'75 mg 12/12h por 5 dias.',r:[[60,999,'75 mg 12/12h'],[30,60,'30 mg 12/12h'],[10,30,'30 mg 24/24h'],[0,10,'30 mg dose única']]},
{n:'Oxacilina',c:'Penicilina',ev:'2 g EV 4/4h (grave) ou 1–2 g 6/6h.',r:SA},
{n:'Paracetamol',c:'Analgésico',vo:'500–1.000 mg 6/6h (máx. 4 g/dia; 2–3 g se hepatopata, etilista ou < 50 kg).',ev:'1 g EV 6/6h (< 50 kg: 15 mg/kg).',r:[[30,999,'6/6h'],[0,30,'intervalo mínimo 6/6h; máx. 3 g/dia']]},
{n:'Piperacilina-tazobactam',c:'Penicilina + inibidor',ev:'4,5 g EV 6/6h (infusão estendida de 4 h no grave).',r:[[40,999,'4,5 g 6/6h'],[20,40,'3,375 g 6/6h'],[0,20,'2,25 g 6/6h']],o:'Com vancomicina: mais LRA.'},
{n:'Polietilenoglicol 4000',c:'Laxante osmótico',vo:'1 sachê (10–17 g) em 200 mL de água 1x/dia.',r:SA},
{n:'Polimixina B',c:'Polimixina',ev:w=>`Ataque 2–2,5 mg/kg = ${cr(2*w,2.5*w,0,'mg')}; manutenção 1,25–1,5 mg/kg 12/12h (1 mg = 10.000 UI).`,r:'Sem ajuste renal (dose pelo peso total).',o:'Nefro e neurotoxicidade; usar associada.'},
{n:'Prednisona',c:'Corticoide',vo:'Asma/DPOC: 40–50 mg/dia por 5 dias. Gota: 30–40 mg/dia por 5 dias.',r:SA,o:'Uso > 3 semanas: desmame.'},
{n:'Pregabalina',c:'Dor neuropática',vo:'75 mg 12/12h, até 300 mg 12/12h.',r:[[60,999,'até 600 mg/dia'],[30,60,'até 300 mg/dia'],[15,30,'até 150 mg/dia'],[0,15,'até 75 mg/dia']]},
{n:'Prometazina',c:'Anti-histamínico 1ª geração',ev:'25–50 mg IM profundo (evitar EV — necrose).',vo:'25 mg até 8/8h.',r:SA,o:'Contraindicada < 2 anos.'},
{n:'Propofol',c:'Hipnótico',ev:w=>`Indução 1–2 mg/kg = ${cr(w,2*w,0,'mg')}. Sedação 1–4 mg/kg/h (10 mg/mL → 1 mg/kg/h = ${c(w/10,1,'mL/h')}).`,r:SA,o:'Hipotensão; triglicerídeos; síndrome da infusão.'},
{n:'Propranolol',c:'Betabloqueador',vo:'Profilaxia de varizes: 20 mg 12/12h (titular FC 55–60). Tireotoxicose: 20–40 mg 6/6h.',r:SA,o:'Evitar em asma.'},
{n:'Rivaroxabana',c:'Anticoagulante oral',vo:'FA: 20 mg 1x/dia com refeição. TEV: 15 mg 12/12h por 21 dias → 20 mg/dia.',r:[[50,999,'dose plena'],[15,50,'FA: 15 mg/dia; TEV: manter, com cautela'],[0,15,'evitar']]},
{n:'Rocurônio',c:'Bloqueador neuromuscular',ev:w=>`IOT: 1,2 mg/kg = ${c(1.2*w,0,'mg')}.`,r:SA,o:'Reversão: sugamadex 16 mg/kg imediato; 2–4 mg/kg rotina.'},
{n:'Salbutamol',c:'Broncodilatador',vo:'Spray 100 mcg: 4–10 jatos a cada 20 min na crise. Nebulização 2,5–5 mg (10–20 gotas de 5 mg/mL).',r:SA,o:'Taquicardia, hipocalemia.'},
{n:'Sulfametoxazol-trimetoprima',c:'Sulfonamida',vo:'800/160 mg 12/12h (ITU 3 dias cistite; pele 5–7 dias).',ev:w=>`Pneumocistose: 15–20 mg/kg/dia de TMP = ${cr(15*w,20*w,0,'mg/dia')} ÷ 6/6–8/8h.`,r:[[30,999,'dose plena'],[15,30,'50%'],[0,15,'evitar']],o:'Hipercalemia, aumento de creatinina, interação com varfarina.'},
{n:'Sulfato de magnésio 50%',c:'Eletrólito',ev:'Asma/torsades/hipoMg: 2 g (4 mL) em SF 100 mL em 20 min. Eclâmpsia: 4–6 g em 20 min + 1–2 g/h.',r:[[30,999,'habitual'],[0,30,'reduzir; monitorar Mg e reflexos']]},
{n:'Succinilcolina',c:'Bloqueador neuromuscular',ev:w=>`1,5 mg/kg = ${c(1.5*w,0,'mg')}.`,r:SA,o:'Contraindicada: hipercalemia, queimado/TRM/denervação > 72 h, rabdomiólise, hipertermia maligna.'},
{n:'Sugamadex',c:'Reversor',ev:w=>`Imediato: 16 mg/kg = ${c(16*w,0,'mg')}; bloqueio profundo 4 mg/kg; moderado 2 mg/kg.`,r:SA},
{n:'Tansulosina',c:'Alfa-bloqueador',vo:'0,4 mg 1x/dia (cálculo ureteral distal; HPB).',r:SA},
{n:'Tenecteplase',c:'Trombolítico',ev:w=>`IAM: bolus pelo peso (${w<60?'30':w<70?'35':w<80?'40':w<90?'45':'50'} mg para ${fmt(w)} kg; metade se ≥ 75 anos). AVCi: 0,25 mg/kg = ${cm(0.25*w,25,1,'mg')}.`,r:SA},
{n:'Terlipressina',c:'Vasoconstritor esplâncnico',ev:'HDA varicosa: 2 mg EV 4/4h (1 mg se < 50 kg) por 2–5 dias. SHR: 1 mg 4–6/6h ou infusão 2 mg/dia.',r:SA,o:'Isquemia; hiponatremia.'},
{n:'Tiamina',c:'Vitamina B1',ev:'Wernicke: 500 mg EV 8/8h 3 dias → 250 mg/dia. Prevenção: 100–300 mg/dia.',vo:'100–300 mg/dia.',r:SA},
{n:'Ticagrelor',c:'Antiplaquetário',vo:'Ataque 180 mg → 90 mg 12/12h (com AAS ≤ 100 mg).',r:SA,o:'Dispneia; suspender 3–5 dias antes de cirurgia.'},
{n:'Tramadol',c:'Opioide fraco',ev:'50–100 mg EV lento/IM 6/6h (máx. 400 mg/dia).',vo:'50–100 mg 6/6h.',r:[[30,999,'até 400 mg/dia'],[0,30,'12/12h, máx. 200 mg/dia']],o:'Convulsão, síndrome serotoninérgica; receita C1.'},
{n:'Valaciclovir',c:'Antiviral',vo:'Zóster: 1 g 8/8h 7 dias. Herpes genital: 1 g 12/12h (1º episódio 7–10 dias).',r:[[50,999,'dose plena'],[30,50,'1 g 12/12h'],[10,30,'1 g 24/24h'],[0,10,'500 mg 24/24h']]},
{n:'Vancomicina',c:'Glicopeptídeo',ev:w=>`Ataque 25 mg/kg = ${cm(25*w,3000,0,'mg')}; manutenção 15 mg/kg = ${c(15*w,0,'mg')} 12/12h, ajustar por nível/AUC. 1 g em SF 250 mL em ≥ 1 h.`,vo:'C. difficile: 125 mg VO 6/6h por 10 dias.',r:[[50,999,'12/12h (8/8h se ClCr > 90)'],[30,50,'24/24h'],[0,30,'dose e redosar por nível']],o:'Síndrome do homem vermelho (infundir devagar).'},
{n:'Varfarina',c:'Anticoagulante oral',vo:'Iniciar 5 mg/dia (idoso 2,5) e ajustar pelo INR (alvo 2–3; prótese mitral 2,5–3,5).',r:SA,o:'Muitas interações. INR > 9 sem sangramento: vitamina K 2,5–5 mg VO.'},
{n:'Vasopressina',c:'Vasopressor',ev:'0,03 UI/min (20 UI em 100 mL = 9 mL/h).',r:SA},
{n:'Vitamina K (fitomenadiona)',c:'Vitamina',ev:'10 mg EV lento em SF 50 mL (sangramento com varfarina).',vo:'INR alto sem sangramento: 1–5 mg VO.',r:SA}

,{n:'Ácido tranexâmico',c:'Antifibrinolítico',ev:'Trauma/HPP: 1 g EV em 10 min (até 3 h) + 1 g em 8 h. Epistaxe/sangramento: 1 g EV 8/8h. Tópico: 500 mg em gaze.',vo:'1–1,5 g 8/8h (menorragia).',r:[[50,999,'dose plena'],[25,50,'1 g 12/12h'],[0,25,'1 g 24/24h (EV 10 mg/kg 24/24h)']],o:'Evitar se trombose ativa; hematúria alta (coágulos).'}
,{n:'Protamina',c:'Reversor de heparina',ev:'1 mg para cada 100 UI de HNF recebidas nas últimas 2–3 h (máx. 50 mg), EV em 10 min. Enoxaparina < 8 h: 1 mg/mg.',r:SA,o:'Hipotensão e anafilaxia se rápida.'}
,{n:'Idarucizumabe',c:'Reversor de dabigatrana',ev:'5 g EV (2 frascos de 2,5 g) em bolus ou 2 infusões seguidas.',r:SA}
,{n:'Cefuroxima',c:'Cefalosporina 2ª',ev:'750 mg–1,5 g EV 8/8h.',vo:'500 mg 12/12h (sinusite, PAC, ITU, Lyme).',r:[[30,999,'dose plena'],[10,30,'EV 750 mg 12/12h; VO 250–500 mg 12/12h'],[0,10,'EV 750 mg 24/24h; VO 250 mg 24/24h']]}
,{n:'Ceftazidima',c:'Cefalosporina 3ª (antipseudomonas)',ev:'2 g EV 8/8h.',r:[[50,999,'2 g 8/8h'],[30,50,'2 g 12/12h'],[15,30,'2 g 24/24h'],[0,15,'1 g 24/24h']],o:'Sem boa cobertura de gram-positivos.'}
,{n:'Penicilina G cristalina',c:'Penicilina',ev:'Neurossífilis/meningite: 3–4 milhões UI EV 4/4h. Endocardite estreptocócica: 2–3 milhões UI 4/4h. GBS intraparto: 5 milhões → 2,5 milhões 4/4h.',r:[[50,999,'dose plena'],[10,50,'75% da dose'],[0,10,'25–50% da dose']]}
,{n:'Micafungina',c:'Equinocandina',ev:'Candidemia: 100 mg EV 1x/dia (esofágica 150 mg).',r:SA,o:'1ª escolha na candidemia do paciente grave.'}
,{n:'Daptomicina',c:'Lipopeptídeo',ev:w=>`Bacteremia/endocardite: 8–10 mg/kg = ${cr(8*w,10*w,0,'mg')} EV 1x/dia.`,r:[[30,999,'24/24h'],[0,30,'48/48h']],o:'Não serve para pneumonia (inativada pelo surfactante). CPK semanal.'}
,{n:'Teicoplanina',c:'Glicopeptídeo',ev:w=>`Ataque 6–12 mg/kg = ${cr(6*w,12*w,0,'mg')} 12/12h × 3 doses → 6–12 mg/kg 1x/dia.`,r:[[60,999,'dose plena'],[30,60,'manutenção a cada 48 h'],[0,30,'manutenção a cada 72 h']]}
,{n:'Quetiapina',c:'Antipsicótico atípico',vo:'Delirium/agitação: 12,5–25 mg 12/12h (até 100 mg/dia). Insônia não é indicação.',r:SA,o:'Hipotensão postural, sedação; preferível no Parkinson.'}
,{n:'Risperidona',c:'Antipsicótico atípico',vo:'Agitação: 1–2 mg VO (solução 1 mg/mL); idoso 0,25–0,5 mg.',r:[[30,999,'dose habitual'],[0,30,'iniciar 0,25–0,5 mg 12/12h']],o:'Extrapiramidal em dose alta.'}
,{n:'Sertralina',c:'Antidepressivo ISRS',vo:'25 mg/dia por 7 dias → 50 mg/dia (até 200 mg).',r:SA,o:'Segura na gestação, amamentação e cardiopatia. Receita C1.'}
,{n:'Clonidina',c:'Alfa-2 agonista',vo:'0,1–0,2 mg VO, repetir em 1 h se necessário (máx. 0,6 mg).',ev:'150 mcg/mL: 1 mL + 9 mL AD, EV lento (abstinência, HAS em sedação).',r:SA,o:'Rebote hipertensivo se suspensa abruptamente.'}
,{n:'Metildopa',c:'Anti-hipertensivo (gestação)',vo:'250 mg 8/8–12/12h, até 2 g/dia (máx. 3 g).',r:[[30,999,'8/8h'],[0,30,'12/12–24/24h']],o:'Sonolência; hepatite rara.'}
,{n:'Pantoprazol',c:'IBP',ev:'40 mg EV 1x/dia; HDA: 80 mg → 40 mg 12/12h.',vo:'40 mg em jejum.',r:SA}
,{n:'Insulina NPH',c:'Insulina intermediária',vo:'SC: 0,2–0,3 UI/kg/dia (basal) em 2 doses (2/3 manhã, 1/3 às 22h); basal-bolus total 0,4–0,5 UI/kg/dia.',r:[[50,999,'habitual'],[10,50,'reduzir ~25%'],[0,10,'reduzir ~50%']]}
,{n:'Insulina glargina',c:'Insulina basal',vo:'SC 1x/dia: 0,2 UI/kg (ou 80% da NPH total ao trocar).',r:[[50,999,'habitual'],[0,50,'reduzir 25–50%']]}
,{n:'Cetorolaco',c:'AINE',ev:'10–30 mg EV/IM 6/6–8/8h (≥ 65 anos ou < 50 kg: 15 mg); máx. 5 dias.',vo:'10 mg SL 6/6–8/8h.',r:[[60,999,'dose plena'],[0,60,'evitar']]}
,{n:'Tenoxicam',c:'AINE',ev:'20–40 mg EV/IM 1x/dia.',vo:'20 mg 1x/dia.',r:[[60,999,'dose plena'],[0,60,'evitar']]}
,{n:'Codeína',c:'Opioide fraco',vo:'30 mg (com paracetamol 500 mg) 6/6h.',r:[[30,999,'habitual'],[0,30,'evitar']],o:'Metabolizadores ultrarrápidos; contraindicada < 12 anos.'}
,{n:'Hidroxizina',c:'Anti-histamínico 1ª geração',vo:'25 mg 8/8h ou à noite (prurido).',r:[[50,999,'habitual'],[0,50,'50% da dose']],o:'Sedação; QT.'}
,{n:'Prednisolona',c:'Corticoide',vo:'Adulto: 40 mg/dia. Criança 1–2 mg/kg/dia (máx. 40–60 mg) — solução 3 mg/mL.',r:SA}
,{n:'Budesonida inalatória',c:'Corticoide inalatório',vo:'Spray 200 mcg: 1–2 jatos 12/12h. Nebulização 0,25–0,5 mg/mL: 1–2 mg/dia (crupe: 2 mg).',r:SA,o:'Lavar a boca após (candidíase).'}
,{n:'Montelucaste',c:'Antileucotrieno',vo:'Adulto 10 mg à noite; 6–14 anos 5 mg; 2–5 anos 4 mg.',r:SA,o:'Alerta para efeitos neuropsiquiátricos.'}
,{n:'Loperamida',c:'Antidiarreico',vo:'4 mg após a 1ª evacuação, depois 2 mg após cada evacuação (máx. 16 mg/dia).',r:SA,o:'Não usar se febre, sangue nas fezes ou C. difficile; contraindicada < 2 anos.'}
,{n:'Bisacodil',c:'Laxante estimulante',vo:'5–10 mg à noite.',r:SA}
,{n:'Nistatina',c:'Antifúngico',vo:'Oral: 100.000 UI/mL 5 mL bochechar e engolir 6/6h por 7–14 dias.',r:SA}
,{n:'Albendazol',c:'Antiparasitário',vo:'400 mg dose única (estrongiloidíase/teníase: 400 mg/dia 3 dias; neurocisticercose: 15 mg/kg/dia).',r:SA}
,{n:'Permetrina',c:'Escabicida/pediculicida',vo:'Loção 5%: aplicar do pescoço aos pés à noite, lavar após 8–12 h; repetir em 7 dias. Pediculose: 1% por 10 min.',r:SA}
,{n:'Propiltiouracil',c:'Antitireoidiano',vo:'Tempestade tireoidiana: 500–1.000 mg ataque → 250 mg 4/4h. Gestação 1º tri: 50–150 mg 8/8h.',r:SA,o:'Hepatotoxicidade; preferir metimazol fora do 1º trimestre.'}
,{n:'Metimazol',c:'Antitireoidiano',vo:'10–30 mg/dia (dose única).',r:SA,o:'Agranulocitose: suspender se febre/dor de garganta e pedir hemograma.'}
,{n:'Sulfato ferroso',c:'Ferro oral',vo:'40 mg de ferro elementar 1x/dia ou em dias alternados, longe de leite e antiácidos.',r:SA}
,{n:'Ácido fólico',c:'Vitamina',vo:'5 mg/dia (anemia megaloblástica, etilista, hemólise). Gestação: 0,4 mg/dia (5 mg se alto risco).',r:SA}
,{n:'Cianocobalamina (B12)',c:'Vitamina',ev:'1.000 mcg IM 1x/dia por 7 dias → semanal × 4 → mensal.',vo:'1.000–2.000 mcg/dia (deficiência leve).',r:SA}
,{n:'Hidroxocobalamina',c:'Antídoto (cianeto)',ev:'5 g EV em 15 min (repetir 5 g se grave).',r:SA,o:'Urina e pele avermelhadas; interfere em exames colorimétricos.'}
,{n:'Fosfato de potássio',c:'Eletrólito',ev:'Hipofosfatemia: 15–30 mmol em SF 250 mL em 4–6 h (grave &lt; 1: 30–45 mmol). Confira mmol de P e mEq de K da apresentação.',r:[[30,999,'habitual'],[0,30,'reduzir 50%; dosar P e K']]}
];
