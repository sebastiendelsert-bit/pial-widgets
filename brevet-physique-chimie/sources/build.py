"""Assemble le site : python3 build.py [--avec-exemple]
Lit notions.json et exercices/*.json (les fichiers commençant par _ sont ignorés sauf avec --avec-exemple),
écrit ../brevet-physique-chimie_exercices-par-notion.html (fichier unique, autonome)."""
import json, sys, glob, os
ici = os.path.dirname(os.path.abspath(__file__))
themes = json.load(open(os.path.join(ici, "notions.json"), encoding="utf-8"))
connues = {n[0] for t in themes for n in t["notions"]}
exos = []
for f in sorted(glob.glob(os.path.join(ici, "exercices", "*.json"))):
    if os.path.basename(f).startswith("_") and "--avec-exemple" not in sys.argv:
        continue
    e = json.load(open(f, encoding="utf-8"))
    inconnues = set(e["notions"]) - connues
    assert not inconnues, f"{f} : notions inconnues {inconnues}"
    exos.append(e)
assert len({e["id"] for e in exos}) == len(exos), "identifiants en double"
js = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
html = open(os.path.join(ici, "template.html"), encoding="utf-8").read()
html = html.replace("/*THEMES*/[]", js(themes)).replace("/*EXOS*/[]", js(exos))
sortie = os.path.join(ici, "..", "brevet-physique-chimie_exercices-par-notion.html")
if "--avec-exemple" in sys.argv:
    sortie = "/tmp/essai-brevet-pc.html"
open(sortie, "w", encoding="utf-8").write(html)
print(len(exos), "exercices ->", sortie, os.path.getsize(sortie) // 1024, "Ko")
