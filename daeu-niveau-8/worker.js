// Site de cours DAEU niveau 8 : enregistrement des bilans (visages, questions) et réponses du professeur.
// Stockage : espace KV « BILANS ». Clé d'un étudiant : « u:<prénom normalisé>-<code à 4 chiffres> ».
// Secret attendu : CLE_PROF (wrangler secret put CLE_PROF), jamais écrit dans le dépôt.
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const norm = p => String(p || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30);
const cle = (prenom, code) => { const n = norm(prenom), c = String(code || ''); return n && /^\d{4}$/.test(c) ? 'u:' + n + '-' + c : null; };
const MAXI = 60000; // taille maximale d'un bilan, en caractères

// seules les clés du bilan sont gardées : visages (@thème), questions (?thème), corrections vues (thème.n),
// réponses que l'étudiant déclare justes (+thème.n) ou fausses (-thème.n)
function nettoie(prog) {
  const o = {}; let n = 0;
  for (const [k, v] of Object.entries(prog || {})) {
    if (++n > 1500) break;
    if (!/^[@?+-]?[a-z][a-z0-9-]{0,39}(\.\d{1,2})?$/.test(k)) continue;
    if (k[0] === '@') { if (/^[rfocv]$/.test(v)) o[k] = v; }
    else if (k[0] === '?') { if (typeof v === 'string' && v.trim()) o[k] = v.slice(0, 1500); }
    else if (Number.isFinite(v)) o[k] = Math.min(Math.max(Math.round(v), 0), 9999);
  }
  return o;
}
const egal = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

async function api(req, env, chemin) {
  if (req.method !== 'POST') return json({ erreur: 'méthode' }, 405);
  if (!env.BILANS) return json({ erreur: 'stockage absent' }, 503);
  let b; try { const t = await req.text(); if (t.length > MAXI) return json({ erreur: 'trop long' }, 413); b = JSON.parse(t); } catch (e) { return json({ erreur: 'requête illisible' }, 400); }

  if (chemin === '/api/charger' || chemin === '/api/enregistrer') {
    const k = cle(b.prenom, b.code);
    if (!k) return json({ erreur: 'identifiant' }, 400);
    const anc = await env.BILANS.get(k, 'json');
    if (chemin === '/api/charger') {
      if (!anc) return json({ existe: false });
      return json({ existe: true, prenom: anc.prenom || '', prog: anc.prog || {}, rep: anc.rep || {}, maj: anc.maj || null });
    }
    const fiche = { prenom: (anc && anc.prenom) || String(b.prenom).trim().slice(0, 30), prog: nettoie(b.prog), th: {}, ns: {}, rep: (anc && anc.rep) || {}, cree: (anc && anc.cree) || new Date().toISOString(), maj: new Date().toISOString() };
    // titres des thèmes concernés, pour la page du professeur
    for (const [id, t] of Object.entries(b.th || {})) if (/^[a-z0-9-]{1,40}$/.test(id) && Object.keys(fiche.th).length < 60) { fiche.th[id] = String(t).slice(0, 90); const s = (b.ns || {})[id]; if (Number.isFinite(s)) fiche.ns[id] = Math.min(Math.max(Math.round(s), 0), 99); }
    if (anc && anc.th) for (const id of Object.keys(fiche.rep)) if (!fiche.th[id] && anc.th[id]) fiche.th[id] = anc.th[id];
    await env.BILANS.put(k, JSON.stringify(fiche));
    return json({ ok: true, maj: fiche.maj, rep: fiche.rep });
  }

  // relecture par un collègue : le jeton du lien (créé depuis la page du professeur) donne accès à ses seuls avis
  if (chemin === '/api/avis') {
    const k = 'r:' + String(b.jeton || ''); if (!/^r:[a-f0-9]{32}$/.test(k)) return json({ erreur: 'lien' }, 403);
    const f = await env.BILANS.get(k, 'json'); if (!f) return json({ erreur: 'lien' }, 403);
    if (b.action === 'charger') return json({ ok: true, nom: f.nom || '', notes: f.notes || {} });
    if (b.action === 'enregistrer') {
      const o = {}; let n = 0;
      for (const [c, v] of Object.entries(b.notes || {})) {
        if (++n > 300 || !/^[a-z0-9-]{1,40}\/\d{1,2}$/.test(c) || !v) continue;
        const x = { c: /^(ok|m9|ret|comp|mod)$/.test(v.c) ? v.c : '', t: String(v.t || '').slice(0, 1500), ti: String(v.ti || '').slice(0, 160), o: Number.isFinite(v.o) ? Math.round(v.o) : 0 };
        if (x.c || x.t.trim()) o[c] = x;
      }
      f.notes = o; f.maj = new Date().toISOString(); await env.BILANS.put(k, JSON.stringify(f));
      return json({ ok: true, maj: f.maj });
    }
    return json({ erreur: 'action' }, 400);
  }

  // veille : des nombres seulement (aucun prénom, aucun texte), pour une vérification automatique. Secret : CLE_VEILLE.
  if (chemin === '/api/veille') {
    if (!env.CLE_VEILLE || typeof b.cle !== 'string' || !egal(b.cle, env.CLE_VEILLE)) return json({ erreur: 'clé refusée' }, 403);
    let bilans = 0, questions = 0, attente = 0, dernier = '', cursor;
    do { const l = await env.BILANS.list({ prefix: 'u:', cursor }); for (const x of l.keys) { const f = await env.BILANS.get(x.name, 'json'); if (!f) continue; bilans++; if ((f.maj || '') > dernier) dernier = f.maj;
      for (const [k, v] of Object.entries(f.prog || {})) if (k[0] === '?' && v) { questions++; if (!(f.rep || {})[k.slice(1)]) attente++; } } cursor = l.list_complete ? null : l.cursor; } while (cursor);
    let avis = 0, dernierAvis = ''; const r = await env.BILANS.list({ prefix: 'r:' });
    for (const x of r.keys) { const f = await env.BILANS.get(x.name, 'json'); if (!f) continue; avis += Object.keys(f.notes || {}).length; if ((f.maj || '') > dernierAvis) dernierAvis = f.maj; }
    return json({ bilans, questions, questions_sans_reponse: attente, dernier_bilan: dernier || null, avis_collegues: avis, dernier_avis: dernierAvis || null });
  }

  if (chemin === '/api/prof') {
    if (!env.CLE_PROF || typeof b.cle !== 'string' || !egal(b.cle, env.CLE_PROF)) return json({ erreur: 'clé refusée' }, 403);
    if (b.action === 'liste') {
      const fiches = []; let cursor;
      do { const l = await env.BILANS.list({ prefix: 'u:', cursor }); for (const x of l.keys) { const f = await env.BILANS.get(x.name, 'json'); if (f) fiches.push({ id: x.name.slice(2), ...f }); } cursor = l.list_complete ? null : l.cursor; } while (cursor);
      fiches.sort((a, c) => (c.maj || '').localeCompare(a.maj || ''));
      return json({ fiches });
    }
    if (b.action === 'repondre') {
      const k = 'u:' + String(b.id || ''), f = /^u:[a-z0-9-]{1,30}-\d{4}$/.test(k) ? await env.BILANS.get(k, 'json') : null;
      if (!f || !/^[a-z0-9-]{1,40}$/.test(b.theme || '')) return json({ erreur: 'fiche introuvable' }, 404);
      f.rep = f.rep || {}; const t = String(b.texte || '').trim().slice(0, 3000);
      if (t) f.rep[b.theme] = { t, d: new Date().toISOString() }; else delete f.rep[b.theme];
      await env.BILANS.put(k, JSON.stringify(f));
      return json({ ok: true, rep: f.rep });
    }
    if (b.action === 'supprimer') {
      const k = 'u:' + String(b.id || ''); if (!/^u:[a-z0-9-]{1,30}-\d{4}$/.test(k)) return json({ erreur: 'fiche introuvable' }, 404);
      await env.BILANS.delete(k); return json({ ok: true });
    }
    if (b.action === 'relecteurs') {
      const l = await env.BILANS.list({ prefix: 'r:' }), rel = [];
      for (const x of l.keys) { const f = await env.BILANS.get(x.name, 'json'); if (f) rel.push({ jeton: x.name.slice(2), ...f }); }
      rel.sort((a, c) => (a.cree || '').localeCompare(c.cree || ''));
      return json({ rel });
    }
    if (b.action === 'creer-relecteur') {
      const nom = String(b.nom || '').trim().slice(0, 40); if (!nom) return json({ erreur: 'nom' }, 400);
      const jeton = crypto.randomUUID().replace(/-/g, '');
      await env.BILANS.put('r:' + jeton, JSON.stringify({ nom, notes: {}, cree: new Date().toISOString(), maj: null }));
      return json({ ok: true, jeton });
    }
    if (b.action === 'supprimer-relecteur') {
      const k = 'r:' + String(b.jeton || ''); if (!/^r:[a-f0-9]{32}$/.test(k)) return json({ erreur: 'lien' }, 404);
      await env.BILANS.delete(k); return json({ ok: true });
    }
    return json({ erreur: 'action' }, 400);
  }
  return json({ erreur: 'inconnu' }, 404);
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname.startsWith('/api/')) { try { return await api(req, env, u.pathname); } catch (e) { return json({ erreur: 'panne' }, 500); } }
    return env.ASSETS.fetch(req);
  }
};
