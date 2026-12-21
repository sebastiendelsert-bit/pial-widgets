import sys,glob
t=open('template.html',encoding='utf-8').read()
t=t.replace('/*LIB*/',open('lib.js',encoding='utf-8').read())
t=t.replace('/*CHAPITRES*/','\n'.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('th[1-8].js'))))
open('../maths-daeu-niveau-8.html','w',encoding='utf-8').write(t)
print(len(t.encode()),'octets')
import json,os
mods=[l.strip() for l in open('modifs.txt',encoding='utf-8') if l.strip() and not l.startswith('#')] if os.path.exists('modifs.txt') else []
r=t.replace('const RELECTURE=false;','const RELECTURE=true;').replace('/*MODIFS*/[]',json.dumps(mods)).replace('<title>Mathématiques DAEU — niveau 8</title>','<title>Relecture — Mathématiques DAEU niveau 8</title>')
assert r!=t
open('../maths-daeu-niveau-8_relecture.html','w',encoding='utf-8').write(r)
a=t.replace('const RELECTURE=false;const AVIS=false;','const RELECTURE=true;const AVIS=true;').replace('<title>Mathématiques DAEU — niveau 8</title>','<title>Relecture — Mathématiques DAEU niveau 8</title><meta name="robots" content="noindex,nofollow">')
assert a!=t and 'noindex' in a
open('../maths-daeu-niveau-8_avis.html','w',encoding='utf-8').write(a)
