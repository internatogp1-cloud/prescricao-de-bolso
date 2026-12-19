# Gera site/index.html a partir de src/ (rodar na raiz do repositório)
import subprocess,os,re
os.chdir('src');subprocess.run(['python3','build.py'],check=True);os.chdir('..')
h=open('src/Prescricao de Bolso.html').read()
head='<link rel="manifest" href="manifest.json">\n<link rel="apple-touch-icon" href="icon-180.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Prescrição">\n'
h=h.replace('<meta name="theme-color" content="#0f4c5c">','<meta name="theme-color" content="#0f4c5c">\n'+head,1)
h=h.replace('</body>',"<script>if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});</script>\n</body>",1)
open('site/index.html','w').write(h)
sw=open('site/sw.js').read();m=re.search(r"rxbolso-v(\d+)",sw);sw=sw.replace(m.group(0),'rxbolso-v'+str(int(m.group(1))+1));open('site/sw.js','w').write(sw)
print('ok, cache',int(m.group(1))+1)
