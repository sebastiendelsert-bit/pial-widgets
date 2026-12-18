"""Insère dans template.html la photo de fond de l'accueil et les motifs de fond par notion.
python3 fonds.py  (à relancer après modification d'un motif ou de la photo)"""
import base64, json, os, re
ici = os.path.dirname(os.path.abspath(__file__))
T = lambda x, y, s, t: f'<text x="{x}" y="{y}" font-family="Arial" font-size="{s}" fill="currentColor" stroke="none">{t}</text>'
# Dessins au trait, repère 120 x 120
M = {
 "etats": '<rect x="14" y="62" width="30" height="30" rx="3"/><path d="M14 72l10-10M24 92l20-20"/><path d="M68 58c-8 12-12 18-12 24a12 12 0 0 0 24 0c0-6-4-12-12-24z"/><path d="M92 40c6-6-6-10 0-16M102 40c6-6-6-10 0-16M82 40c6-6-6-10 0-16"/>',
 "masse-volumique": '<path d="M20 34h50M45 34v50M30 84h30"/><path d="M20 34l-10 22h20zM70 34l-10 22h20z"/><path d="M90 20v72a6 6 0 0 0 12 0V20M86 20h20M90 60h12M96 36h6M96 44h6M96 52h6"/>',
 "melanges": '<path d="M30 20v70a8 8 0 0 0 8 8h34a8 8 0 0 0 8-8V20M24 20h62"/><path d="M30 52h50M30 74h50" stroke-dasharray="4 4"/><circle cx="44" cy="64" r="2.5"/><circle cx="60" cy="86" r="2.5"/><circle cx="68" cy="62" r="2.5"/><path d="M96 14L62 70"/>',
 "atomes-molecules": '<circle cx="60" cy="46" r="15"/><circle cx="34" cy="74" r="10"/><circle cx="86" cy="74" r="10"/><path d="M49 56l-8 10M71 56l8 10"/>' + T(54, 51, 14, "O") + T(30, 78, 10, "H") + T(82, 78, 10, "H") + T(40, 108, 13, "H₂O"),
 "ions": '<circle cx="34" cy="40" r="18"/><path d="M26 40h16M34 32v16"/><circle cx="84" cy="40" r="18"/><path d="M76 40h16"/>' + T(22, 96, 13, "Cu²⁺") + T(72, 96, 13, "Cl⁻"),
 "transfo-chimique": '<path d="M22 24v22L8 80a6 6 0 0 0 6 8h28a6 6 0 0 0 6-8L34 46V24M18 24h20"/><path d="M54 58h18M66 52l6 6-6 6"/><path d="M86 24v22L72 80a6 6 0 0 0 6 8h28a6 6 0 0 0 6-8L98 46V24M82 24h20"/><path d="M14 70h28" stroke-dasharray="3 3"/><circle cx="88" cy="74" r="3"/><circle cx="98" cy="68" r="2"/>',
 "combustions": '<path d="M60 12c6 18 26 28 26 54a26 26 0 0 1-52 0c0-14 8-20 12-32 4 8 6 10 8 12 2-10 4-22 6-34z"/><path d="M60 62c8 10 12 14 12 22a12 12 0 0 1-24 0c0-8 6-12 12-22z"/>' + T(44, 114, 11, "O₂  CO₂"),
 "ph": '<rect x="10" y="50" width="100" height="16" rx="3"/><path d="M24 50v16M38 50v16M52 50v16M66 50v16M80 50v16M94 50v16"/>' + T(8, 84, 10, "0") + T(56, 84, 10, "7") + T(100, 84, 10, "14") + T(8, 40, 10, "acide") + T(80, 40, 10, "basique") + '<path d="M60 12c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z"/>',
 "acide-metal": '<path d="M44 12v74a16 16 0 0 0 32 0V12M38 12h44"/><path d="M44 50h32" stroke-dasharray="4 3"/><rect x="52" y="82" width="16" height="8"/><circle cx="56" cy="72" r="3"/><circle cx="66" cy="62" r="2.5"/><circle cx="58" cy="56" r="2"/>' + T(84, 60, 12, "H⁺"),
 "univers": '<circle cx="54" cy="60" r="20"/><ellipse cx="54" cy="60" rx="40" ry="10" transform="rotate(-20 54 60)"/><path d="M98 20v8M94 24h8M16 22v6M13 25h6M100 92v8M96 96h8"/><circle cx="104" cy="54" r="3"/>',
 "mouvement": '<path d="M10 96C30 20 80 20 104 80" stroke-dasharray="2 7" stroke-linecap="round"/><circle cx="104" cy="80" r="9"/><circle cx="30" cy="52" r="3"/><circle cx="58" cy="34" r="3"/><circle cx="84" cy="48" r="3"/>',
 "vitesse": '<path d="M16 84a44 44 0 1 1 88 0"/><path d="M60 84L86 52"/><circle cx="60" cy="84" r="4"/><path d="M22 84h8M90 84h8M60 46v8M33 57l6 6"/>' + T(40, 108, 12, "v = d / t"),
 "forces": '<rect x="42" y="44" width="36" height="32"/><path d="M78 60h32M102 54l8 6-8 6"/><path d="M42 60H14M22 54l-8 6 8 6"/><path d="M60 76v30M54 98l6 8 6-8"/><circle cx="60" cy="60" r="2.5"/>',
 "poids-masse": '<path d="M44 20h32M60 20v10"/><rect x="50" y="30" width="20" height="34" rx="3"/><path d="M54 38h12M54 46h12M54 54h12M60 64v8"/><path d="M48 72h24l6 24H42z"/><path d="M96 50v44M90 86l6 8 6-8"/>' + T(22, 112, 12, "P = m × g"),
 "gravitation": '<circle cx="34" cy="60" r="22"/><path d="M22 52c8 4 10 10 6 18M38 40c2 8 8 8 12 6"/><circle cx="98" cy="60" r="9"/><path d="M58 60h14M66 55l6 5-6 5M88 60H78M82 55l-4 5 4 5"/><ellipse cx="34" cy="60" rx="64" ry="38" stroke-dasharray="2 6"/>',
 "formes-energie": '<circle cx="28" cy="30" r="11"/><path d="M28 10v5M28 45v5M8 30h5M43 30h5M14 16l4 4M38 40l4 4M42 16l-4 4M14 44l4-4"/><path d="M84 54v52M78 106h12"/><path d="M84 54l-4-34 8 0zM84 54l30 16-4 7zM84 54L56 74l-4-7z"/>',
 "conversions": '<rect x="6" y="46" width="28" height="24" rx="3"/><rect x="46" y="46" width="28" height="24" rx="3"/><rect x="86" y="46" width="28" height="24" rx="3"/><path d="M34 58h12M41 54l5 4-5 4M74 58h12M81 54l5 4-5 4"/><path d="M60 70v22M55 86l5 6 5-6"/>' + T(40, 108, 10, "pertes"),
 "energie-cinetique": '<path d="M6 96C30 96 34 30 60 30s30 66 54 66"/><rect x="34" y="42" width="18" height="10" rx="2" transform="rotate(-38 43 47)"/><circle cx="38" cy="58" r="3"/><circle cx="50" cy="48" r="3"/>' + T(64, 22, 11, "Ep") + T(92, 88, 11, "Ec"),
 "circuits": '<path d="M20 30h80v60H20z"/><path d="M52 22v16M60 26v8" stroke-width="3"/><rect x="46" y="20" width="20" height="20" fill="none" stroke="none"/><circle cx="60" cy="90" r="10"/><path d="M53 83l14 14M67 83L53 97"/><path d="M100 52l8 10"/><circle cx="100" cy="52" r="2"/><circle cx="100" cy="68" r="2"/>',
 "ohm": '<path d="M8 50h22M90 50h22"/><rect x="30" y="40" width="60" height="20"/><path d="M40 28h40M74 23l6 5-6 5"/>' + T(56, 22, 11, "I") + T(30, 92, 16, "U = R × I"),
 "puissance": '<path d="M40 48a20 20 0 1 1 40 0c0 10-8 12-8 22H48c0-10-8-12-8-22z"/><path d="M48 76h24M50 82h20M54 88h12"/><path d="M60 8v8M24 48h-8M104 48h-8M32 22l6 6M88 22l-6 6"/>' + T(22, 108, 12, "E = P × t"),
 "lumiere": '<circle cx="22" cy="60" r="10"/><path d="M36 60h30M36 50l28-12M36 70l28 12" stroke-dasharray="6 4"/><path d="M70 30l34 60H70z"/><path d="M104 44l12-4M104 60h12M104 76l12 4"/>',
 "son": '<path d="M14 48h14l18-16v56L28 72H14z"/><path d="M56 48c6 6 6 18 0 24M66 40c10 10 10 30 0 40M76 32c14 14 14 42 0 56"/><path d="M10 104c8-12 16-12 24 0s16 12 24 0 16-12 24 0 16 12 24 0"/>',
 "signaux": '<path d="M60 44v62M44 106h32M60 60L44 106M60 60l16 46"/><circle cx="60" cy="38" r="5"/><path d="M44 26a22 22 0 0 0 0 26M76 26a22 22 0 0 1 0 26M34 16a36 36 0 0 0 0 44M86 16a36 36 0 0 1 0 44"/>' + T(6, 84, 10, "0101") + T(88, 84, 10, "1001"),
 "protocole": '<rect x="14" y="14" width="56" height="84" rx="4"/><path d="M24 34l5 5 9-10M44 34h18M24 54l5 5 9-10M44 54h18M24 74l5 5 9-10M44 74h18"/><path d="M90 40v20L78 90a5 5 0 0 0 5 7h26a5 5 0 0 0 5-7l-12-30V40M86 40h20"/>',
 "graphique": '<path d="M18 12v90h92M12 20l6-8 6 8M102 96l8 6-8 6"/><path d="M18 92c20-4 30-40 44-46s24-22 42-26"/><path d="M40 102v-4M62 102v-4M84 102v-4M18 78h4M18 56h4M18 34h4"/><path d="M62 46v56M18 46h44" stroke-dasharray="3 4"/>',
 "unites": '<rect x="8" y="64" width="104" height="22" rx="2"/><path d="M20 64v10M32 64v6M44 64v10M56 64v6M68 64v10M80 64v6M92 64v10M104 64v6"/>' + T(12, 44, 15, "km → m") + T(70, 110, 13, "× 10³"),
 "tache-complexe": '<path d="M42 40a18 18 0 1 1 26 16c-6 4-8 8-8 16"/><circle cx="60" cy="88" r="3"/><path d="M20 20l8 8M100 20l-8 8M14 60h10M96 60h10"/><path d="M30 104h60" stroke-dasharray="5 5"/>',
 "securite": '<path d="M60 14l50 86H10z"/><path d="M60 44v30"/><circle cx="60" cy="86" r="3"/>',
}
themes = json.load(open(os.path.join(ici, "notions.json"), encoding="utf-8"))
ids = [n[0] for t in themes for n in t["notions"]]
assert set(ids) == set(M), (set(ids) ^ set(M))
photo = "data:image/jpeg;base64," + base64.b64encode(open(os.path.join(ici, "fond-accueil.jpg"), "rb").read()).decode()
p = os.path.join(ici, "template.html")
s = open(p, encoding="utf-8").read()
bloc = "/*FONDS-DEBUT*/\nconst PHOTO=" + json.dumps(photo) + ";\nconst MOTIFS=" + json.dumps(M, ensure_ascii=False) + ";\n/*FONDS-FIN*/"
assert "/*FONDS-DEBUT*/" in s
s = re.sub(r"/\*FONDS-DEBUT\*/.*?/\*FONDS-FIN\*/", lambda m: bloc, s, flags=re.S)
open(p, "w", encoding="utf-8").write(s)
print("fonds insérés :", len(M), "motifs, photo", len(photo) // 1024, "Ko")
