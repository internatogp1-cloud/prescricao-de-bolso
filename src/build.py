s=open('app.js').read();t=open('app.html').read()
data=''.join(open(f).read()+'\n' for f in ['d_helpers.js','d_dil.js','d_enf.js','d_ps.js','d_ps2.js','d_ps3.js','d_enf_uti.js','d_hgv.js','d_uti2.js','d_ped.js','d_atb_fund.js','d_calc.js','d_med.js'])
open('Prescricao de Bolso.html','w').write(t.replace('/*DATA*/',data).replace('/*APP*/',s).replace('/*SALA*/',open('d_sala.js').read()+'\n'+open('d_ped2.js').read()+'\n'+open('d_meus.js').read()+'\n'+open('d_hosp.js').read()+'\n'+open('d_ecg.js').read()+'\n'+open('d_aih.js').read()+'\n'+open('d_extra.js').read()+'\n'+open('d_tools.js').read()))
