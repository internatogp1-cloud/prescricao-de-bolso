/* ================= PADRÃO DE DILUIÇÃO: HGV × APP =================
 formato: [nome, preparo, concentração (unid/mL), unidade da dose, [faixa], dose inicial, unid. concentração, observação] */
const NOTHGV='não consta na folha do HGV: padrão do app';
const VASO_HGV=[
 ['Noradrenalina','4 ampolas de 4 mg/4 mL (16 mL) + 234 mL SG 5%',64,'mcg/kg/min',[0.05,1.5],0.1,'mcg','A folha arredonda para 60 mcg/mL; a conta exata é 16 mg ÷ 250 mL = 64 mcg/mL. Confira se a ampola é em base ou hemitartarato.'],
 ['Noradrenalina concentrada','8 ampolas (32 mL) + 218 mL SG 5%',128,'mcg/kg/min',[0.05,1.5],0.1,'mcg','Para restrição hídrica ou dose alta'],
 ['Adrenalina','6 ampolas de 1 mg (6 mL) + 94 mL SF 0,9%',60,'mcg/min',[1,20],2,'mcg','1 mcg/min = 1 mL/h'],
 ['Vasopressina','1 ampola de 20 UI (1 mL) + 99 mL SF 0,9%',0.2,'UI/min',[0.01,0.04],0.03,'UI','Dose fixa, não por kg: 0,03 UI/min = 9 mL/h'],
 ['Dobutamina','1 ampola de 250 mg/20 mL + 230 mL SF 0,9%',1000,'mcg/kg/min',[2.5,20],5,'mcg',''],
 ['Dobutamina concentrada','2 ampolas (40 mL) + 210 mL SF 0,9%',2000,'mcg/kg/min',[2.5,20],5,'mcg',''],
 ['Dopamina','5 ampolas de 50 mg/10 mL (50 mL) + 200 mL SF 0,9%',1000,'mcg/kg/min',[5,20],5,'mcg',''],
 ['Nitroglicerina','1 ampola de 50 mg/10 mL + 240 mL SF 0,9%',200,'mcg/min',[5,200],10,'mcg','A folha traz 0,5–10 mcg/kg/min; usei a faixa habitual em mcg/min (5–200), porque 10 mcg/kg/min daria 700 mcg/min em 70 kg.'],
 ['Nitroprussiato','1 ampola de 50 mg/2 mL + 248 mL SG 5%',200,'mcg/kg/min',[0.5,10],0.5,'mcg','Proteger da luz. Acima de 2 mcg/kg/min por mais de 24 h: risco de cianeto; 10 só por poucos minutos.'],
 ['Amiodarona (manutenção)','900 mg + SG 5% até 500 mL',1.8,'mg/min',[0.5,1],1,'mg',NOTHGV],
 ['Esmolol','2.500 mg em 250 mL',10000,'mcg/kg/min',[50,300],50,'mcg',NOTHGV],
 ['Milrinona','20 mg + SF 80 mL',200,'mcg/kg/min',[0.125,0.75],0.375,'mcg',NOTHGV]
];
const SEDO_HGV=[
 ['Fentanil','50 mL (5 ampolas de 10 mL) + 50 mL SF 0,9%',25,'mcg/kg/h',[0.5,3],1,'mcg','Usual 50–200 mcg/h (2–8 mL/h). Não passar de 10 mL/h sem discutir.'],
 ['Morfina','5 ampolas de 10 mg/1 mL + 95 mL SF 0,9%',0.5,'mg/h',[1,10],2.5,'mg','Ataque 0,1 mg/kg ou bolus de 5 mL. Não passar de 10 mL/h. Cuidado na insuficiência renal.'],
 ['Midazolam','50 mL (250 mg) + 50 mL SF 0,9%',2.5,'mg/kg/h',[0.03,0.3],0.05,'mg','Não passar de 15 mL/h sem discutir.'],
 ['Propofol 1%','100 mL puro (5 ampolas de 20 mL)',10,'mg/kg/h',[0.3,3],1,'mg','Ataque 1–2 mg/kg. Trocar o frasco a cada 6 h; evitar por mais de 24–48 h; evitar no hipotenso. Não passar de 30 mL/h.'],
 ['Cetamina','1 ampola de 50 mg/mL (10 mL) + 90 mL SF 0,9%',5,'mg/kg/h',[0.2,0.5],0.3,'mg','Há uso de até 2 mg/kg/h. Não passar de 20 mL/h sem discutir.'],
 ['Dexmedetomidina','2 ampolas de 200 mcg/2 mL (4 mL) + 96 mL SF 0,9%',4,'mcg/kg/h',[0.2,1.5],0.4,'mcg','Ataque opcional 1 mcg/kg em 10 min (evitar no instável). Pode dar bradicardia.'],
 ['Atracúrio','20 mL (200 mg) + 80 mL SF 0,9%',2,'mg/kg/h',[0.24,1.2],0.5,'mg','Trocar a solução a cada 6 h.'],
 ['Cisatracúrio','50 mL (100 mg) + 50 mL SF 0,9%',1,'mg/kg/h',[0.06,0.18],0.1,'mg','Trocar a solução a cada 6 h. Não passar de 18 mL/h.'],
 ['Rocurônio','1 frasco de 50 mg/5 mL + 45 mL SF 0,9%',1000,'mcg/kg/min',[4,12],6,'mcg','⚠️ A folha diz 2 mg/mL, mas 50 mg em 50 mL dá 1 mg/mL (a conta aqui usa 1 mg/mL). Para 2 mg/mL: 2 frascos (10 mL) + 40 mL. Ataque 1,2 mg/kg; trocar a cada 6 h.'],
 ['Insulina regular','100 UI (1 mL) + 99 mL SF 0,9%',1,'UI/kg/h',[0.05,0.14],0.1,'UI',NOTHGV]
];
const curVaso=()=>(S.std||'hgv')=='hgv'?VASO_HGV:VASO;
const curSedo=()=>(S.std||'hgv')=='hgv'?SEDO_HGV:SEDO;
function stdChips(){return `<div class="chips" style="margin:4px 0 10px"><span style="font-size:.85rem;color:var(--mut);align-self:center">Diluição padrão:</span><button class="chip ${(S.std||'hgv')=='hgv'?'on':''}" data-std="hgv">HGV (Teresina)</button><button class="chip ${S.std=='app'?'on':''}" data-std="app">Padrão do app</button></div>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-std]');if(!t)return;S.std=t.dataset.std;save();rerender();toast('Diluição padrão: '+(S.std=='hgv'?'HGV':'app'))});
