import sys,glob
t=open('template.html',encoding='utf-8').read()
t=t.replace('/*LIB*/',open('lib.js',encoding='utf-8').read())
t=t.replace('/*CHAPITRES*/','\n'.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('th[1-5].js'))))
open('../maths-daeu-niveau-8.html','w',encoding='utf-8').write(t)
print(len(t.encode()),'octets')
