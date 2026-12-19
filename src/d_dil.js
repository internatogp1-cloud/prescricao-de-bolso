/* ================= DILUIÇÕES DE URGÊNCIA =================
 cada modo: [como preparar, concentração final, unidade]  */
const DIL={
 cetamina:{n:'Cetamina',ap:'50 mg/mL (frasco 10 mL)',a:['2 mL + 8 mL de SF = 10 mL',10,'mg'],p:['1 mL + 9 mL de SF = 10 mL',5,'mg'],im:['sem diluir',50,'mg']},
 midazolam:{n:'Midazolam',ap:'5 mg/mL (ampola 3 mL = 15 mg; 10 mL = 50 mg)',a:['1 ampola de 15 mg (3 mL) + 12 mL de SF = 15 mL',1,'mg'],p:['1 ampola de 15 mg (3 mL) + 12 mL de SF = 15 mL',1,'mg'],im:['sem diluir (IM ou intranasal)',5,'mg']},
 fentanil:{n:'Fentanil',ap:'50 mcg/mL (ampola 2 mL ou 10 mL)',a:['sem diluir',50,'mcg'],p:['1 mL + 9 mL de SF = 10 mL',5,'mcg'],im:['sem diluir (intranasal)',50,'mcg']},
 morfina:{n:'Morfina',ap:'10 mg/mL (ampola 1 mL)',a:['1 mL + 9 mL de SF = 10 mL',1,'mg'],p:['1 mL + 9 mL de SF = 10 mL',1,'mg']},
 propofol:{n:'Propofol 1%',ap:'10 mg/mL',a:['sem diluir',10,'mg'],p:['sem diluir',10,'mg']},
 etomidato:{n:'Etomidato',ap:'2 mg/mL (ampola 10 mL = 20 mg)',a:['sem diluir',2,'mg'],p:['sem diluir',2,'mg']},
 rocuronio:{n:'Rocurônio',ap:'10 mg/mL (frasco 5 mL = 50 mg)',a:['sem diluir',10,'mg'],p:['sem diluir',10,'mg']},
 succinil:{n:'Succinilcolina',ap:'pó 100 mg',a:['reconstituir com 10 mL de água destilada',10,'mg'],p:['reconstituir com 10 mL de água destilada',10,'mg']},
 sugamadex:{n:'Sugamadex',ap:'100 mg/mL (ampola 2 mL)',a:['sem diluir',100,'mg'],p:['sem diluir',100,'mg']},
 atropina:{n:'Atropina',ap:'0,25 mg/mL (ampola 1 mL) — confira, existe 0,5 mg/mL',a:['sem diluir',0.25,'mg'],p:['sem diluir',0.25,'mg']},
 adrenalina:{n:'Adrenalina',ap:'1 mg/mL (ampola 1 mL)',a:['sem diluir, seguido de flush de 20 mL de SF',1,'mg'],p:['1 mL + 9 mL de SF = 10 mL (0,1 mg/mL)',0.1,'mg'],im:['sem diluir (IM)',1,'mg']},
 amiodarona:{n:'Amiodarona',ap:'50 mg/mL (ampola 3 mL = 150 mg)',a:['sem diluir no bolus da PCR; com pulso: 150 mg em 100 mL de SG 5% em 10 min',50,'mg'],p:['1 ampola (3 mL) + 27 mL de SG 5% = 30 mL',5,'mg']},
 adenosina:{n:'Adenosina',ap:'3 mg/mL (ampola 2 mL = 6 mg)',a:['sem diluir, bolus rápido + flush de 20 mL',3,'mg'],p:['1 ampola (2 mL) + 4 mL de SF = 6 mL',1,'mg']},
 lidocaina:{n:'Lidocaína 2% sem vasoconstritor',ap:'20 mg/mL',a:['sem diluir',20,'mg'],p:['sem diluir',20,'mg']},
 diazepam:{n:'Diazepam',ap:'5 mg/mL (ampola 2 mL = 10 mg)',a:['NÃO diluir (precipita); fazer lento',5,'mg'],p:['NÃO diluir (precipita); fazer lento',5,'mg']},
 fenitoina:{n:'Fenitoína',ap:'50 mg/mL (ampola 5 mL = 250 mg)',a:['diluir em 250 mL de SF (só SF); correr ≤ 50 mg/min',50,'mg',1],p:['diluir em SF até 5 mg/mL; correr ≤ 1 mg/kg/min',50,'mg',1]},
 levetiracetam:{n:'Levetiracetam',ap:'100 mg/mL (ampola 5 mL = 500 mg)',a:['diluir em 100 mL de SF; correr em 10–15 min',100,'mg',1],p:['diluir em SF (≤ 15 mg/mL); correr em 10–15 min',100,'mg',1]},
 fenobarbital:{n:'Fenobarbital',ap:'100 mg/mL (ampola 2 mL = 200 mg)',a:['diluir em 100 mL de SF; correr em 10–20 min',100,'mg',1],p:['diluir em SF até 10 mg/mL; correr em 20 min',100,'mg',1]},
 gluconato:{n:'Gluconato de cálcio 10%',ap:'100 mg/mL (ampola 10 mL)',a:['diluir em 100 mL de SG 5% ou SF; correr em 10 min',100,'mg',1],p:['diluir 1:1 em SF; correr em 10–20 min',100,'mg',1]},
 glicose:{n:'Glicose',ap:'50% (500 mg/mL)',a:['sem diluir, veia calibrosa',500,'mg'],p:['SG 10% = 10 mL de glicose 50% + 40 mL de água destilada',100,'mg']},
 bicarbonato:{n:'Bicarbonato de sódio 8,4%',ap:'1 mEq/mL',a:['sem diluir',1,'mEq'],p:['< 1 ano: diluir 1:1 em água destilada (0,5 mEq/mL)',1,'mEq']},
 naloxona:{n:'Naloxona',ap:'0,4 mg/mL (ampola 1 mL)',a:['sem diluir (dependente: 1 mL + 9 mL de SF = 0,04 mg/mL, titular)',0.4,'mg'],p:['sem diluir',0.4,'mg']},
 flumazenil:{n:'Flumazenil',ap:'0,1 mg/mL (ampola 5 mL)',a:['sem diluir',0.1,'mg'],p:['sem diluir',0.1,'mg']},
 dexmed:{n:'Dexmedetomidina',ap:'100 mcg/mL (ampola 2 mL)',a:['infusão: 2 mL + 48 mL de SF = 4 mcg/mL',4,'mcg'],p:['sem diluir (intranasal)',100,'mcg']},
 magnesio:{n:'Sulfato de magnésio 50%',ap:'500 mg/mL (ampola 10 mL = 5 g)',a:['dose em 100 mL de SF; correr em 20 min',500,'mg',1],p:['dose em 20–50 mL de SF; correr em 20 min',500,'mg',1]},
 insulina:{n:'Insulina regular',ap:'100 UI/mL',a:['sem diluir, com seringa de insulina',100,'UI'],p:['1 mL + 99 mL de SF = 1 UI/mL',1,'UI']},
 ondansetrona:{n:'Ondansetrona',ap:'2 mg/mL (ampola 2 ou 4 mL)',a:['sem diluir, lento',2,'mg'],p:['sem diluir, lento',2,'mg']},
 dexametasona:{n:'Dexametasona',ap:'4 mg/mL',a:['sem diluir',4,'mg'],p:['sem diluir',4,'mg']},
 hidrocortisona:{n:'Hidrocortisona',ap:'pó 100 ou 500 mg',a:['100 mg + 2 mL de água destilada = 50 mg/mL',50,'mg'],p:['100 mg + 2 mL de água destilada = 50 mg/mL',50,'mg']},
 haloperidol:{n:'Haloperidol',ap:'5 mg/mL (ampola 1 mL)',a:['sem diluir (IM)',5,'mg'],p:['sem diluir (IM)',5,'mg']},
 manitol:{n:'Manitol 20%',ap:'200 mg/mL (frasco 250 mL)',a:['sem diluir; correr em 15–20 min',200,'mg'],p:['sem diluir; correr em 20–30 min',200,'mg']}
};
// pp(chave, dose ou [min,max], modo 'a'|'p'|'im')
function pp(k,d,m='a'){
 const x=DIL[k];if(!x)return '';const s=x[m]||x.a;
 const vol=Array.isArray(d)?cr(d[0]/s[1],d[1]/s[1],2,'mL'):c(d/s[1],d/s[1]<1?2:1,'mL');
 return s[3]?`<div class="prep">💉 ${x.ap} · aspirar ${vol} da ampola → <b>${s[0]}</b></div>`:`<div class="prep">💉 ${x.ap} · <b>${s[0]}</b> (${fmt(s[1],3)} ${s[2]}/mL) → aspirar ${vol}</div>`;
}
function dilTable(m){
 return `<div class="tw"><table><tr><th>Droga</th><th>Apresentação</th><th>Como preparar (${m=='p'?'criança':'adulto'})</th><th>Concentração final</th></tr>${Object.values(DIL).map(x=>{const s=x[m]||x.a;return `<tr><td><b>${x.n}</b></td><td>${x.ap}</td><td>${s[0]}${x.im&&m!='im'?`<br><small>IM/intranasal: ${x.im[0]}</small>`:''}</td><td>${fmt(s[1],3)} ${s[2]}/mL</td></tr>`}).join('')}</table></div>`;
}
