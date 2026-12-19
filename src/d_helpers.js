// ===== Helpers de dose =====
function fmt(x,d=1){if(x===''||x===null||!isFinite(x))return '—';const p=Math.pow(10,d);return (Math.round(x*p)/p).toLocaleString('pt-BR',{maximumFractionDigits:d})}
// valor calculado
function c(x,d=1,u=''){return `<span class="calc">${fmt(x,d)}${u?' '+u:''}</span>`}
// valor calculado com teto
function cm(x,max,d=1,u=''){return x>max?`<span class="calc cap" title="dose máxima atingida">${fmt(max,d)}${u?' '+u:''} (máx.)</span>`:c(x,d,u)}
// faixa
function cr(a,b,d=1,u=''){return `<span class="calc">${fmt(a,d)}–${fmt(b,d)}${u?' '+u:''}</span>`}
// mL/h para dose por kg por minuto com concentração em mcg/mL
const mlh=(dose,w,conc)=>dose*w*60/conc;
