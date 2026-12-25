/* ================= MEUS TEXTOS 2: editar, criar, campos, sexo, TFG, favoritos, textos novos ================= */
S.mt=S.mt||{};S.mc=S.mc||[];S.sx=S.sx||'f';
document.head.insertAdjacentHTML('beforeend',`<style>
input.blank{font:inherit;font-size:.86rem;border:0;border-bottom:1.5px dashed var(--acc,#2563eb);background:rgba(37,99,235,.07);color:inherit;padding:0 3px;margin:0 1px;border-radius:3px;min-width:3.5ch;max-width:100%}
input.blank:focus{outline:2px solid var(--acc,#2563eb);background:var(--card)}
.medit{width:100%;min-height:220px;font:inherit;font-size:.86rem;line-height:1.5;border:1px solid var(--line);border-radius:8px;padding:8px;background:var(--card);color:inherit;box-sizing:border-box}
.mtools{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.mtools .copy{margin-left:0}
.edtag{font-size:.7rem;font-weight:600;background:#fef3c7;color:#92400e;border-radius:6px;padding:1px 6px}
.mnew{border:1px dashed var(--line);border-radius:12px;padding:12px;margin:10px 0;background:var(--card)}
.mnew input,.mnew select{font:inherit;padding:7px 9px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:inherit;width:100%;box-sizing:border-box;margin:4px 0 8px}
.mnew label{font-size:.8rem;font-weight:600}
.sxsw{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden;margin-left:8px;vertical-align:middle}
.sxsw button{border:0;background:transparent;padding:6px 12px;cursor:pointer;font:inherit;font-size:.82rem;color:inherit;min-height:34px}
.mfil{width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:inherit;margin:10px 0 4px}
.sxsw button.on{background:var(--acc,#2563eb);color:#fff}
</style>`);

/* ---------- textos novos (adulto) ---------- */
const MA_NEW=[
{id:'r-has',t:'Crise hipertensiva sem lesão de órgão-alvo',g:'Receitas — adulto',kw:'urgencia hipertensiva pseudocrise pressao alta',blocks:[
['Prontuário',`PACIENTE VEIO AO PRONTO SOCORRO COM PA ____ MMHG, AFERIDA EM ____. QUEIXA DE ____.
NEGA DOR TORÁCICA, DISPNEIA, DÉFICIT NEUROLÓGICO, ALTERAÇÃO VISUAL OU CONFUSÃO MENTAL.
HP: HAS EM USO DE ____ | ADESÃO: ____ | ALERGIAS MEDICAMENTOSAS: NEGA
» AO EXAME: BEG, CONSCIENTE, ORIENTADA, EUPNEICA EM AA, SEM DÉFICIT FOCAL. PA ____ MMHG / FC ____ BPM
#CONDUTA:
> REPOUSO EM AMBIENTE CALMO + SINTOMÁTICOS (DOR/ANSIEDADE)
> REAVALIAR PA EM 30–60 MIN. SEM SINAIS DE LESÃO DE ÓRGÃO-ALVO: NÃO REDUZIR A PA DE FORMA ABRUPTA
> AJUSTO ANTI-HIPERTENSIVO ORAL E ENCAMINHO À UBS EM ATÉ 7 DIAS PARA SEGUIMENTO`],
['No hospital',`1. DIPIRONA 1 G/2 ML - 1 AMPOLA + 8 ML AD, EV, AGORA (SE CEFALEIA/DOR)
2. CAPTOPRIL 25 MG - 1 CP, VO, AGORA (SE PA MANTIDA ≥ 180/110 APÓS REPOUSO E ANALGESIA; NÃO USAR SUBLINGUAL)
3. AFERIR PA EM 1 HORA`],
['Receita',`USO ORAL
1. LOSARTANA 50 MG ________ 30 CP
TOMAR 1 COMPRIMIDO, VIA ORAL, 1 VEZ AO DIA
(SE JÁ USA ANTI-HIPERTENSIVO: CONFERIR ADESÃO E DOSE ANTES DE TROCAR OU AUMENTAR)
# MEDIR A PRESSÃO EM DIAS E HORÁRIOS DIFERENTES E LEVAR AS ANOTAÇÕES À UBS
# REDUZIR SAL, EVITAR ÁLCOOL E ANTI-INFLAMATÓRIOS
# RETORNAR SE DOR NO PEITO, FALTA DE AR, FRAQUEZA EM UM LADO DO CORPO, FALA ENROLADA OU VISÃO BORRADA`]],
fix:['Sem sintoma de lesão de órgão-alvo não é emergência: o risco está em baixar a PA rápido demais.','Gestante com PA ≥ 140/90: seguir o tema "Gestante com queixa clínica" (pré-eclâmpsia).']},
{id:'r-colica',t:'Cólica renal',g:'Receitas — adulto',kw:'litiase calculo renal nefrolitiase ureter',blocks:[
['No hospital',`1. DIPIRONA 1 G/2 ML - 2 AMPOLAS + 8 ML AD, EV, AGORA
2. CETOPROFENO 100 MG - 1 FRASCO-AMPOLA + 100 ML SF 0,9%, EV, EM 20 MIN, AGORA (EVITAR SE TFG < 60, GESTANTE OU DOENÇA PÉPTICA)
3. ONDANSETRONA 8 MG - 1 AMPOLA + 8 ML AD, EV LENTO, SE NÁUSEA
4. SE DOR REFRATÁRIA: MORFINA 10 MG/ML - 0,3 ML (3 MG) + 9 ML AD, EV, PODENDO REPETIR EM 10 MIN
5. EAS + UREIA + CREATININA`],
['Receita',`USO ORAL
1. TANSULOSINA 0,4 MG ________ 30 CP
TOMAR 1 CÁPSULA, VIA ORAL, À NOITE, POR ATÉ 4 SEMANAS OU ATÉ ELIMINAR O CÁLCULO
2. NAPROXENO 500 MG ________ 10 CP
TOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12H, APÓS AS REFEIÇÕES, POR 5 DIAS
3. DIPIRONA 1 G ________ 1 CX
TOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6H SE DOR
# BEBER ÁGUA À VONTADE (URINA CLARA)
# RETORNAR SE FEBRE, CALAFRIOS, DOR QUE NÃO MELHORA COM OS REMÉDIOS, VÔMITOS QUE NÃO PARAM OU SE PARAR DE URINAR`]],
fix:['Febre + obstrução, rim único, LRA ou dor refratária: imagem e urologia no mesmo dia (desobstrução).','Tansulosina ajuda em cálculo distal de 5–10 mm.']},
{id:'r-zoster',t:'Herpes-zóster',g:'Receitas — adulto',kw:'cobreiro herpes zoster',blocks:[
['Receita',`USO ORAL
1. VALACICLOVIR 500 MG ________ 42 CP
TOMAR 2 COMPRIMIDOS (1 G), VIA ORAL, DE 8/8H POR 7 DIAS
   (ALTERNATIVA: ACICLOVIR 400 MG — TOMAR 2 CP (800 MG) 5 VEZES AO DIA POR 7 DIAS — 70 CP)
2. DIPIRONA 1 G ________ 1 CX
TOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6H SE DOR
3. PARACETAMOL 750 MG ________ 1 CX
TOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6H SE DOR, INTERCALANDO COM A DIPIRONA
# MANTER AS LESÕES LIMPAS E SECAS; NÃO FURAR AS BOLHAS; COMPRESSAS FRIAS
# EVITAR CONTATO COM GESTANTES, RECÉM-NASCIDOS E IMUNOSSUPRIMIDOS ATÉ AS LESÕES VIRAREM CROSTA
# RETORNAR SE LESÃO PERTO DO OLHO OU NA PONTA DO NARIZ, DOR OCULAR, FEBRE ALTA OU LESÕES ESPALHADAS PELO CORPO`]],
fix:['Antiviral até 72 h do início das lesões (depois, só se lesões novas, imunossupressão ou acometimento oftálmico).','Lesão na ponta do nariz (sinal de Hutchinson) ou olho: oftalmologia urgente.','Dor neuropática persistente: amitriptilina 12,5–25 mg à noite ou gabapentina 300 mg à noite.']},
{id:'r-celulite',t:'Celulite e erisipela',g:'Receitas — adulto',kw:'infeccao de pele erisipela celulite',blocks:[
['Receita — 1ª escolha',`USO ORAL
1. CEFALEXINA 500 MG ________ 28 CP
TOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6H POR 7 DIAS
2. DIPIRONA 1 G ________ 1 CX
TOMAR 1 COMPRIMIDO, VIA ORAL, DE 6/6H SE DOR OU FEBRE
# MANTER A PERNA ELEVADA SEMPRE QUE POSSÍVEL
# A VERMELHIDÃO FOI MARCADA COM CANETA: RETORNAR SE PASSAR DA MARCAÇÃO EM 48H
# TRATAR A FRIEIRA ENTRE OS DEDOS (PORTA DE ENTRADA)
# RETORNAR SE FEBRE PERSISTENTE, BOLHAS ESCURAS, DOR MUITO FORTE OU PIORA`],
['Alergia a penicilina',`USO ORAL
1. CLINDAMICINA 300 MG ________ 28 CP
TOMAR 1 CÁPSULA, VIA ORAL, DE 6/6H POR 7 DIAS`],
['Com abscesso / suspeita de MRSA',`USO ORAL
1. SULFAMETOXAZOL + TRIMETOPRIMA 800/160 MG ________ 20 CP
TOMAR 1 COMPRIMIDO, VIA ORAL, DE 12/12H POR 7–10 DIAS
(DRENAR O ABSCESSO; ASSOCIAR CEFALEXINA SE HOUVER CELULITE EM VOLTA)`]],
fix:['Demarcar a borda com caneta ajuda a ver progressão.','Internar se toxemia, dor desproporcional, crepitação, bolhas hemorrágicas (fasciite), face/órbita ou falha após 48–72 h.']},
{id:'r-ansiedade',t:'Crise de ansiedade',g:'Receitas — adulto',kw:'panico crise de panico ansiedade',blocks:[
['Prontuário',`PACIENTE VEIO AO PRONTO SOCORRO COM QUADRO DE ____ (PALPITAÇÃO / FALTA DE AR / FORMIGAMENTO / SENSAÇÃO DE MORTE) DE INÍCIO HÁ ____, APÓS ____.
NEGA DOR TORÁCICA TÍPICA, SÍNCOPE, USO DE DROGAS ILÍCITAS. NEGA IDEAÇÃO SUICIDA.
HP: COMORBIDADES: ____ | ALERGIAS MEDICAMENTOSAS: NEGA | MUC: ____
» AO EXAME: BEG, CONSCIENTE, ORIENTADA, ANSIOSA, EUPNEICA EM AA, SATO2 ____%, FC ____ BPM, PA ____ MMHG, HGT ____ MG/DL
» ECG: RITMO SINUSAL, SEM ALTERAÇÕES AGUDAS
#CONDUTA:
> ACOLHIMENTO, RESPIRAÇÃO GUIADA E AMBIENTE CALMO
> REAVALIAÇÃO COM MELHORA DOS SINTOMAS
> ALTA COM ORIENTAÇÕES + ENCAMINHO PARA UBS/CAPS PARA ACOMPANHAMENTO EM SAÚDE MENTAL`],
['No hospital (se não melhorar)',`1. DIAZEPAM 5 MG - 1 CP, VO, AGORA
   (OU CLONAZEPAM 0,5 MG - 1 CP SUBLINGUAL, AGORA)`],
['Orientações de alta',`# A CRISE DE ANSIEDADE É DESCONFORTÁVEL, MAS NÃO É PERIGOSA E PASSA EM MINUTOS
# NA CRISE: SENTAR, INSPIRAR EM 4 SEGUNDOS, SEGURAR 4, SOLTAR EM 6, REPETIR POR 2–3 MINUTOS
# EVITAR CAFÉ, ENERGÉTICOS E ÁLCOOL
# PROCURAR A UBS/CAPS PARA ACOMPANHAMENTO E PSICOTERAPIA
# RETORNAR SE DOR NO PEITO, DESMAIO OU PENSAMENTOS DE SE MACHUCAR (CVV: LIGUE 188)`]],
fix:['Antes de rotular como ansiedade: ECG, glicemia e SpO₂; pensar em SCA, TEP, arritmia, hipoglicemia, tireotoxicose e intoxicação.','Evitar sair com receita de benzodiazepínico: o tratamento de manutenção é ISRS + psicoterapia, com seguimento.']},
{id:'r-pele',t:'Escabiose e micoses (adulto)',g:'Receitas — adulto',kw:'sarna escabiose micose tinea frieira pitiriase versicolor pano branco candidiase',blocks:[
['Escabiose',w=>T(`USO ORAL
1. IVERMECTINA 6 MG ________ 1 CX
TOMAR §iv§ (200 MCG/KG), VIA ORAL, EM JEJUM, DOSE ÚNICA. REPETIR A MESMA DOSE EM 7 DIAS
USO TÓPICO
2. PERMETRINA 5% LOÇÃO ________ 1 FRASCO
APLICAR DO PESCOÇO AOS PÉS À NOITE (INCLUSIVE ENTRE OS DEDOS E SOB AS UNHAS), RETIRAR NO BANHO APÓS 8–12H. REPETIR EM 7 DIAS
3. DEXCLORFENIRAMINA 2 MG ________ 1 CX
TOMAR 1 COMPRIMIDO, VIA ORAL, À NOITE SE COCEIRA
# TRATAR TODOS DA CASA AO MESMO TEMPO, MESMO SEM COCEIRA
# LAVAR ROUPAS, TOALHAS E LENÇÓIS EM ÁGUA QUENTE OU GUARDAR EM SACO FECHADO POR 3 DIAS
# A COCEIRA PODE DURAR ATÉ 2–4 SEMANAS APÓS O TRATAMENTO`,{iv:`<span class="calc">${ivermec(w)}</span>`})],
['Micose de pele (tinea, frieira, virilha)',`USO TÓPICO
1. CETOCONAZOL 2% CREME ________ 1 BISNAGA
APLICAR NAS LESÕES E 2 CM AO REDOR, 2 VEZES AO DIA, ATÉ 2 SEMANAS APÓS SUMIREM (EM MÉDIA 3–4 SEMANAS)
# SECAR BEM ENTRE OS DEDOS E DOBRAS; EVITAR ROUPA ÚMIDA E APERTADA
# SE LESÕES EXTENSAS OU NO COURO CABELUDO: TRATAMENTO ORAL (TERBINAFINA 250 MG 1X/DIA POR 2–4 SEMANAS)`],
['Pano branco (pitiríase versicolor)',`USO TÓPICO
1. CETOCONAZOL 2% XAMPU ________ 1 FRASCO
APLICAR NO CORPO, DEIXAR AGIR 5 MINUTOS E ENXAGUAR, 1 VEZ AO DIA POR 7 DIAS; DEPOIS 1 VEZ POR MÊS PARA EVITAR RETORNO
# AS MANCHAS CLARAS PODEM DEMORAR MESES PARA VOLTAR À COR NORMAL, MESMO CURADAS`],
['Candidíase de dobras',`USO TÓPICO
1. NISTATINA + ÓXIDO DE ZINCO POMADA ________ 1 BISNAGA
APLICAR NAS DOBRAS 3 VEZES AO DIA POR 14 DIAS
(OU MICONAZOL 2% CREME 2 VEZES AO DIA)
# MANTER A ÁREA SECA; CONTROLAR A GLICEMIA SE DIABÉTICO`]],
fix:['Ivermectina: evitar em gestante e < 15 kg; a dose em amarelo usa o peso de adulto do topo.']},
{id:'r-atestado',t:'Atestado, declaração e orientações de alta',g:'Prontuário — adulto',kw:'atestado medico declaracao comparecimento alta orientacoes sinais de alarme',blocks:[
['Atestado médico',`ATESTADO MÉDICO

ATESTO, PARA OS DEVIDOS FINS, QUE O(A) SR(A). ____ FOI ATENDIDO(A) NESTA UNIDADE EM ____, ÀS ____ HORAS, NECESSITANDO DE AFASTAMENTO DE SUAS ATIVIDADES POR ____ DIA(S) A PARTIR DESTA DATA.
CID: ____ (INFORMADO COM AUTORIZAÇÃO DO PACIENTE)`],
['Declaração de comparecimento',`DECLARAÇÃO DE COMPARECIMENTO

DECLARO, PARA OS DEVIDOS FINS, QUE O(A) SR(A). ____ ESTEVE NESTA UNIDADE EM ____, DAS ____ ÀS ____ HORAS, PARA ATENDIMENTO MÉDICO.`],
['Acompanhante',`DECLARAÇÃO DE ACOMPANHANTE

DECLARO, PARA OS DEVIDOS FINS, QUE O(A) SR(A). ____ ESTEVE NESTA UNIDADE EM ____, DAS ____ ÀS ____ HORAS, ACOMPANHANDO O(A) PACIENTE ____ EM ATENDIMENTO MÉDICO.`],
['Alta — orientações gerais',`# TOMAR OS REMÉDIOS COMO ESTÁ NA RECEITA
# BEBER BASTANTE LÍQUIDO E SE ALIMENTAR BEM
# PROCURAR A UBS EM ____ DIAS PARA REAVALIAÇÃO
# RETORNAR AO PRONTO SOCORRO SE: FEBRE QUE NÃO BAIXA, FALTA DE AR, DOR FORTE QUE NÃO MELHORA, VÔMITOS QUE NÃO PARAM, DESMAIO, SONOLÊNCIA OU CONFUSÃO, OU QUALQUER PIORA`],
['Alta — trauma na cabeça',`# FICAR ACOMPANHADO(A) POR UM ADULTO NAS PRÓXIMAS 24 HORAS
# PODE DORMIR, MAS ACORDAR A CADA 2–3 HORAS NA PRIMEIRA NOITE PARA VER SE RESPONDE NORMAL
# NÃO TOMAR BEBIDA ALCOÓLICA NEM CALMANTES
# RETORNAR IMEDIATAMENTE SE: VÔMITOS REPETIDOS, DOR DE CABEÇA CADA VEZ MAIS FORTE, SONOLÊNCIA, CONFUSÃO, CONVULSÃO, FRAQUEZA OU FORMIGAMENTO EM UM LADO DO CORPO, FALA ENROLADA, SAÍDA DE LÍQUIDO OU SANGUE PELO NARIZ OU OUVIDO`],
['Alta — diarreia/vômitos',`# BEBER SORO CASEIRO OU SORO DE REIDRATAÇÃO ORAL EM PEQUENOS GOLES APÓS CADA EVACUAÇÃO OU VÔMITO
# MANTER A ALIMENTAÇÃO LEVE, EM POUCA QUANTIDADE E VÁRIAS VEZES AO DIA
# LAVAR AS MÃOS APÓS IR AO BANHEIRO E ANTES DE COMER
# RETORNAR SE SANGUE NAS FEZES, FEBRE ALTA, URINA ESCURA OU EM POUCA QUANTIDADE, TONTURA AO LEVANTAR OU SE NÃO CONSEGUIR BEBER LÍQUIDOS`],
['Alta — dor torácica de baixo risco',`# ECG E EXAMES NO PRONTO SOCORRO SEM SINAIS DE INFARTO NO MOMENTO
# PROCURAR A UBS EM ATÉ 7 DIAS PARA CONTINUAR A INVESTIGAÇÃO
# RETORNAR IMEDIATAMENTE SE DOR NO PEITO EM APERTO, QUE IRRADIA PARA BRAÇO OU MANDÍBULA, COM SUOR FRIO, FALTA DE AR OU DESMAIO`]]}
];
MA_NEW.forEach(t=>{t.a=1;MEUS.splice(MEUS.findIndex(x=>x.p),0,t)});

/* ---------- textos criados pela usuária ---------- */
function mcTopic(o){return {id:o.id,t:o.t,g:o.g||'Meus modelos',blocks:[[o.t,o.txt]],custom:1,a:o.m=='a'?1:0,p:o.m=='p'?1:0}}
S.mc.forEach(o=>MEUS.push(mcTopic(o)));

/* ---------- sexo (adulto) ---------- */
const SXW=['ORIENTAD','EUPNEIC','CORAD','HIDRATAD','ANICTÉRIC','ACIANÓTIC','ANSIOS','ACORDAD','SONOLENT','TAQUIPNEIC','DISPNEIC','TAQUICÁRDIC','DESCORAD','DESIDRATAD','CONTACTUANT','COLABORATIV','ASSINTOMÁTIC','ASSINTOMATIC','ACAMAD','EMAGRECID','ICTÉRIC','CIANÓTIC','LÚCID','DESORIENTAD'];
function sxFix(s){if(S.sx=='f')return s.replace(new RegExp('\\b('+SXW.join('|')+')O\\b','g'),'$1A');return s.replace(new RegExp('\\b('+SXW.join('|')+')A\\b','g'),'$1O')}

/* ---------- campos em branco ---------- */
const BLANK=/_{2,}|_(?=%)|--(?= ?H\b)/g;
function blankify(html,adult){
 const d=document.createElement('div');d.innerHTML=html;
 const walk=n=>{[...n.childNodes].forEach(ch=>{if(ch.nodeType==3){let s=ch.nodeValue;if(adult)s=sxFix(s);
   const parts=[];let last=0,m;BLANK.lastIndex=0;
   while((m=BLANK.exec(s))){const after=s.slice(m.index+m[0].length).split('\n')[0];const leader=m[0].length>=7&&/\S/.test(after);if(leader)continue;
     parts.push(document.createTextNode(s.slice(last,m.index)));const i=document.createElement('input');i.className='blank';i.dataset.o=m[0];i.setAttribute('size',Math.max(4,Math.min(m[0].length,12)));i.setAttribute('placeholder','…');parts.push(i);last=m.index+m[0].length}
   if(parts.length){parts.push(document.createTextNode(s.slice(last)));ch.replaceWith(...parts)}else if(adult&&s!==ch.nodeValue)ch.nodeValue=s}
  else if(ch.nodeType==1)walk(ch)})};
 walk(d);return d.innerHTML;
}
function getTxt(pre){const c=pre.cloneNode(true);c.querySelectorAll('input.blank').forEach((i,k)=>{const live=pre.querySelectorAll('input.blank')[k];i.replaceWith(document.createTextNode(live&&live.value.trim()?live.value.trim():i.dataset.o))});return c.textContent}
document.addEventListener('input',e=>{if(e.target.matches('input.blank'))e.target.setAttribute('size',Math.max(4,Math.min(e.target.value.length+1,60)))});

/* ---------- checagem renal nas receitas de adulto ---------- */
const RENAL_ALIAS={'Nitrofurantoína':['nitrofurantoina','macrodantina'],'Sulfametoxazol-trimetoprima':['sulfametoxazol','bactrim'],'Amoxicilina-clavulanato':['clavulan'],'Diclofenaco':['diclofenaco','cataflam','voltaren'],'Naproxeno':['naproxeno','flanax'],'Ibuprofeno':['ibuprofeno','alivium'],'Cetoprofeno':['cetoprofeno','profenid'],'Tramadol':['tramadol','trol par','tramal'],'Codeína':['codeina','cod par','tylex'],'Metoclopramida':['metoclopramida','plasil'],'Fexofenadina':['fexofenadina','allegra'],'Loratadina':['loratadina','claritin']};
function renalCheck(txt){
 const x=norm(txt),cl=S.cl===''?null:+S.cl,hits=[];
 MEDS.forEach(m=>{if(!Array.isArray(m.r))return;
  const keys=RENAL_ALIAS[m.n]||[norm(m.n).split(/[\s\-(,]/)[0]];
  if(!keys.some(k=>k.length>=5&&x.includes(k)))return;
  if(m.n=='Amoxicilina'&&x.includes('clavulan'))return;
  if(hits.some(h=>h.m.n==m.n))return;
  const i=cl===null?-1:m.r.findIndex(b=>cl>=b[0]&&cl<b[1]);hits.push({m,i})});
 if(!hits.length)return '';
 if(cl===null)return `<div class="note" style="margin-top:0">Para checar ajuste renal de <b>${hits.map(h=>h.m.n).join(', ')}</b>, preencha a TFG no topo.</div>`;
 const adj=hits.filter(h=>h.i>0);
 if(!adj.length)return `<div class="note" style="margin-top:0">TFG ${cl}: sem ajuste renal para os remédios deste texto.</div>`;
 return `<div class="blk b-al"><h4>🧪 TFG ${cl} mL/min: ajustar</h4><ul>${adj.map(h=>`<li><b>${h.m.n}</b>: ${h.m.r[h.i][2]}</li>`).join('')}</ul></div>`;
}

/* ---------- corpo do tema ---------- */
function meusBody(tp){
 const w=tp.p?S.wp:S.w,adult=!tp.p;let h='';
 if(tp.p&&!tp.a&&(tp.blocks||[]).some(b=>typeof b[1]=='function'))h+=`<div class="note" style="margin-top:0">Valores em amarelo calculados para <b>${fmt(S.wp)} kg</b> (peso da criança). Conferir antes de usar.</div>`;
 if(adult){const all=(tp.blocks||[]).map((b,i)=>S.mt[tp.id+'#'+i]||(typeof b[1]=='function'?b[1](w).replace(/<[^>]+>/g,''):b[1])).join('\n');h+=renalCheck(all)}
 (tp.blocks||[]).forEach((b,i)=>{const key=tp.id+'#'+i,ed=S.mt[key]!==undefined;
  const body=ed?esc(S.mt[key]):typeof b[1]=='function'?b[1](w):esc(b[1]);
  h+=`<div class="blk b-rx" data-mk="${key}" data-mt="${tp.id}"><h4>📋 ${b[0]}${ed?' <span class="edtag">editado</span>':''}<button class="copy" data-ct>Copiar</button></h4><pre class="mytxt">${blankify(body,adult)}</pre>
  <div class="mtools"><button class="copy" data-medit>✎ Editar</button>${ed?'<button class="copy" data-mrest>↺ Voltar ao original</button>':''}${tp.custom?'<button class="copy" data-mdel>🗑 Apagar texto</button>':''}</div></div>`});
 if(tp.html)h+=tp.html(w);
 if(tp.fix)h+=`<div class="blk b-fx"><h4>📌 Observação</h4><ul>${tp.fix.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
 h+=topicFoot(tp,'meus');
 return h;
}
const meusRefill=(blk)=>{const tb=blk.closest('.tb'),tp=MEUS.find(x=>x.id==blk.dataset.mt);if(tb&&tp)tb.innerHTML=meusBody(tp)};
document.addEventListener('click',e=>{const t=e.target,blk=t.closest&&t.closest('[data-mk]');
 if(t.matches('[data-medit]')&&blk){const pre=blk.querySelector('pre'),cur=getTxt(pre);const fn=(MEUS.find(x=>x.id==blk.dataset.mt)||{}).blocks;const isFn=fn&&typeof fn[+blk.dataset.mk.split('#')[1]][1]=='function';
  pre.outerHTML=`<textarea class="medit">${esc(cur)}</textarea>${isFn&&S.mt[blk.dataset.mk]===undefined?'<div class="note">Os valores calculados pelo peso ficam fixos depois de salvar a sua versão.</div>':''}`;
  blk.querySelector('.mtools').innerHTML='<button class="copy" data-msave>Salvar</button><button class="copy" data-mcancel>Cancelar</button>';blk.querySelector('.medit').focus();return}
 if(t.matches('[data-msave]')&&blk){const v=blk.querySelector('.medit').value;const tp=MEUS.find(x=>x.id==blk.dataset.mt);const i=+blk.dataset.mk.split('#')[1];
  if(tp&&tp.custom){const o=S.mc.find(x=>x.id==tp.id);if(o){o.txt=v;tp.blocks[0][1]=v}}else S.mt[blk.dataset.mk]=v;save();toast('Texto salvo neste aparelho');meusRefill(blk);return}
 if(t.matches('[data-mcancel]')&&blk){meusRefill(blk);return}
 if(t.matches('[data-mrest]')&&blk){delete S.mt[blk.dataset.mk];save();toast('Voltou ao original');meusRefill(blk);return}
 if(t.matches('[data-mdel]')&&blk){if(!confirm('Apagar este texto?'))return;const id=blk.dataset.mt;S.mc=S.mc.filter(x=>x.id!=id);const j=MEUS.findIndex(x=>x.id==id);if(j>=0)MEUS.splice(j,1);S.favs=S.favs.filter(k=>k!='meus:'+id);save();toast('Texto apagado');if(typeof IDX!='undefined'&&typeof buildIdx=='function')buildIdx();rerender();return}
 if(t.matches('[data-msx]')){S.sx=t.dataset.msx;save();rerender();return}
 if(t.matches('[data-mnew]')){const f=document.getElementById('mnewF');if(f)f.hidden=!f.hidden;return}
 if(t.matches('[data-mnsave]')){const ti=document.getElementById('mnT').value.trim(),tx=document.getElementById('mnX').value;if(!ti||!tx.trim()){toast('Preencha título e texto');return}
  const o={id:'c'+Date.now().toString(36),t:ti,g:document.getElementById('mnG').value.trim()||'Meus modelos',txt:tx,m:meusMode};S.mc.push(o);MEUS.push(mcTopic(o));save();toast('Texto criado');if(typeof IDX!='undefined'&&typeof buildIdx=='function')buildIdx();rerender();return}
});


/* ---------- organização por sistema ---------- */
const MGRP={
 'Respiratório e ORL':['r-sinusite','r-pneumonia','r-gripe','r-cerume','p-ivas','p-laringite','p-asma','p-pneumonia','p-amigdalite','p-otite'],
 'Dor e neurologia':['r-cefaleia','r-lombalgia','r-idoso','r-tontura','r-bell'],
 'Gastro':['r-drge','r-geca','r-hemorroida','p-geca','p-constip','p-colica'],
 'Urinário e gineco':['r-cistite','r-colica','r-sut','p-itu'],
 'Pele e feridas':['r-queim','r-sutura','r-mordedura','r-celulite','r-zoster','r-pele','p-impetigo','p-escabiose','p-derm','p-mbp'],
 'Olho, boca e alergia':['r-conj','r-aftas','r-alergia','p-conj','p-alergia'],
 'Cardio, reumato e saúde mental':['r-has','r-gota','r-ansiedade'],
 'Infecções':['p-dengue'],
 'Doses e sintomáticos':['p-sint','p-outros']};
Object.entries(MGRP).forEach(([g,ids])=>ids.forEach(id=>{const t=MEUS.find(x=>x.id==id);if(t)t.g=g}));
const MORD_A=['Prontuário — adulto','Respiratório e ORL','Dor e neurologia','Gastro','Urinário e gineco','Pele e feridas','Olho, boca e alergia','Cardio, reumato e saúde mental'];
const MORD_P=['Prontuário — criança','Respiratório e ORL','Gastro','Urinário e gineco','Pele e feridas','Olho, boca e alergia','Infecções','Doses e sintomáticos','No hospital — criança'];
function meusSorted(it){const ord=meusMode=='a'?MORD_A:MORD_P;const pro=t=>/^Prontu/.test(t.g);
 return it.slice().sort((a,b)=>{const ia=ord.indexOf(a.g),ib=ord.indexOf(b.g);const A=ia<0?99:ia,B=ib<0?99:ib;if(A!=B)return A-B;if(pro(a))return 0;return a.t.localeCompare(b.t,'pt')})}
document.addEventListener('input',e=>{if(e.target.id!='mFil')return;const q=norm(e.target.value.trim());const v=document.getElementById('view')||document;
 v.querySelectorAll('details.topic[data-k^="meus:"]').forEach(d=>{const tp=MEUS.find(x=>'meus:'+x.id==d.dataset.k);const hay=norm(tp.t+' '+(tp.kw||'')+' '+(tp.blocks||[]).map(b=>b[0]).join(' '));d.hidden=!!q&&!q.split(/\s+/).every(w=>hay.includes(w))});
 v.querySelectorAll('h3.grp').forEach(h=>{let n=h.nextElementSibling,any=false;while(n&&n.tagName!='H3'){if(n.matches('details.topic')&&!n.hidden)any=true;n=n.nextElementSibling}h.hidden=!any})});
/* assinatura (antes ficava em Montar receita) */
{const ev=MEUS.find(x=>x.id=='p-evol');if(ev)ev.html=()=>`<div class="blk"><h4>✍️ Sua assinatura</h4><div class="inline-in">Nome <input id="sigN" value="${esc(S.medico||'')}" style="width:200px"> CRM <input id="sigC" value="${esc(S.crm||'')}" style="width:110px"></div><small>Fica salvo só neste aparelho e entra no bloco "Assinatura" acima.</small></div>`}
document.addEventListener('change',e=>{if(e.target.id=='sigN'||e.target.id=='sigC'){S.medico=document.getElementById('sigN').value;S.crm=document.getElementById('sigC').value;save();toast('Assinatura salva');const d=e.target.closest('.tb');const tp=MEUS.find(x=>x.id=='p-evol');if(d&&tp)d.innerHTML=meusBody(tp)}});
/* copiar bloco inteiro (texto) */
document.addEventListener('click',e=>{const t=e.target;if(!t.matches('[data-cb]'))return;const b=t.closest('.blk').cloneNode(true);b.querySelector('h4').remove();const txt=b.innerText.trim();(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('Copiado'),()=>{})});

/* ---------- tela ---------- */
V.meus=(id)=>{if(id){const t0=MEUS.find(x=>x.id==id);if(t0)meusMode=t0.p?'p':'a'}
 const it=MEUS.filter(t=>meusMode=='a'?t.a:t.p);
 const fav=it.filter(t=>S.favs.includes('meus:'+t.id)),rest=it.filter(t=>!S.favs.includes('meus:'+t.id));
 const gl=[...new Set(it.map(t=>t.g)),'Meus modelos'];
 return `<h2 class="sec">Meus textos</h2><p class="lead">Seus textos do dia a dia, com botão de copiar. Os campos <input class="blank" size="4" placeholder="…" disabled> você preenche antes de copiar; o ✎ edita e salva a sua versão neste aparelho. Toque na ☆ para subir um texto para o topo.</p>
 <div class="chips"><button class="chip ${meusMode=='a'?'on':''}" data-meus="a">Adulto · ${MEUS.filter(t=>t.a).length}</button><button class="chip ${meusMode=='p'?'on':''}" data-meus="p">Criança · ${MEUS.filter(t=>t.p).length}</button>${meusMode=='p'?`<span class="inline-in" style="margin-left:8px">Doses pelo peso 🧸 do topo: <b>${fmt(S.wp)} kg</b></span>`:`<span class="sxsw"><button data-msx="f" class="${S.sx=='f'?'on':''}">Paciente ♀</button><button data-msx="m" class="${S.sx=='m'?'on':''}">♂</button></span>`}<button class="chip" data-mnew>＋ Novo texto</button></div>
 <div class="mnew" id="mnewF" hidden><label>Título</label><input id="mnT" placeholder="Ex.: Dor abdominal inespecífica"><label>Grupo</label><input id="mnG" list="mnGl" value="Meus modelos"><datalist id="mnGl">${gl.map(g=>`<option value="${esc(g)}">`).join('')}</datalist><label>Texto (use ____ para os campos a preencher)</label><textarea id="mnX" class="medit"></textarea><div class="mtools"><button class="copy" data-mnsave>Salvar texto</button></div></div>`
 +`<input id="mFil" class="mfil" placeholder="🔎 Filtrar textos (ex.: otite, atestado, dor)" autocomplete="off">`+(fav.length?`<h3 class="grp">⭐ Favoritos</h3>`+fav.map(t=>topicHTML(t,'meus')).join(''):'')+groups(meusSorted(rest),'meus')};
V.receita=()=>{setTimeout(()=>{location.hash='#home'},0);return ''};
