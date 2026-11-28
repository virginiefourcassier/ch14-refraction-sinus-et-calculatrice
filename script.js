/* Apprends à utiliser la fonction sinus de ta calculatrice
   JavaScript natif, sans bibliothèque. Les données des tutoriels sont dans data.js. */
(function () {
  'use strict';

  var CALCS = window.CALCS;
  var STORAGE_KEY = 'sinusCalculatrice_v1';

  /* ---------- Angles autorisés pour la vérification autonome ----------
     Exclus : angles remarquables (30, 45, 60), angle utilisé en exemple (37),
     et angles dont le sinus tombe presque au milieu de deux millièmes
     (28, 66, 67, 71, 83, 84) : un arrondi serait alors ambigu. */
  var EXCLUS = [28, 30, 37, 45, 60, 66, 67, 71, 83, 84];
  function plage(min, max) {
    var t = [];
    for (var a = min; a <= max; a++) if (EXCLUS.indexOf(a) === -1) t.push(a);
    return t;
  }
  var POOL1 = plage(20, 50);
  var POOL2 = plage(51, 85);

  /* ---------- Calculs internes (invisibles pour l'élève) ---------- */
  // Math.sin travaille en radians : conversion obligatoire depuis les degrés.
  function sinDeg(a) { return Math.sin(a * Math.PI / 180); }
  function sinRad(a) { return Math.sin(a); }
  function sinGrad(a) { return Math.sin(a * Math.PI / 200); }
  function cosDeg(a) { return Math.cos(a * Math.PI / 180); }
  function arrondi3(x) { return Math.round(x * 1000) / 1000; }
  function tronque3(x) { return (x < 0 ? Math.ceil(x * 1000) : Math.floor(x * 1000)) / 1000; }
  function egal(a, b) { return Math.abs(a - b) < 1e-9; }

  /* Lecture de la réponse : point ou virgule, fraction a/b acceptée. */
  function lire(txt) {
    var s = String(txt || '').trim().replace(/\s+/g, '').replace(/,/g, '.').replace(/[−–]/g, '-');
    if (s === '') return { ok: false, vide: true };
    var m = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    if (m) {
      var den = parseFloat(m[2]);
      if (den === 0) return { ok: false };
      return { ok: true, v: parseFloat(m[1]) / den, fraction: true, decimales: 0 };
    }
    if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) {
      var dec = s.indexOf('.') >= 0 ? s.split('.')[1].length : 0;
      return { ok: true, v: parseFloat(s), fraction: false, decimales: dec };
    }
    return { ok: false };
  }

  /* ---------- État ---------- */
  function etatInitial() {
    return {
      view: 'intro', intro: 0, calc: null, step: 0, returnTo: null,
      check: { val: '', errs: 0, ok: false, fb: null },
      quiz: null, prev: []
    };
  }
  var S = etatInitial();

  var stockage = (function () {
    try {
      var k = '__test__';
      window.localStorage.setItem(k, '1');
      window.localStorage.removeItem(k);
      return window.localStorage;
    } catch (e) { return null; }
  })();

  function sauver() {
    if (!stockage) return;
    try { stockage.setItem(STORAGE_KEY, JSON.stringify(S)); } catch (e) { /* stockage indisponible */ }
  }
  function charger() {
    if (!stockage) return;
    try {
      var t = stockage.getItem(STORAGE_KEY);
      if (!t) return;
      var o = JSON.parse(t);
      if (o && typeof o === 'object' && o.view) {
        if (o.calc && !CALCS[o.calc]) return;
        S = Object.assign(etatInitial(), o);
      }
    } catch (e) { /* données illisibles : on repart de zéro */ }
  }
  function effacerStockage() {
    if (!stockage) return;
    try { stockage.removeItem(STORAGE_KEY); } catch (e) { }
  }

  /* ---------- Outils ---------- */
  function esc(t) {
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fmt(x) { return String(x).replace(',', '.'); }
  var main = document.getElementById('main');

  function tirer(pool, interdits) {
    var choix = pool.filter(function (a) { return interdits.indexOf(a) === -1; });
    if (!choix.length) choix = pool.slice();
    var r = 0;
    try {
      var buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      r = buf[0] / 4294967296;
    } catch (e) { r = Math.random(); }
    return choix[Math.floor(r * choix.length)];
  }

  function nouveauQuiz() {
    var prev = (S.quiz && S.quiz.angles) ? S.quiz.angles.slice() : (S.prev || []);
    var a1 = tirer(POOL1, prev);
    var a2 = tirer(POOL2, prev);
    S.prev = prev;
    S.quiz = { angles: [a1, a2], idx: 0, vals: ['', ''], errs: [0, 0], ok: [false, false], fb: [null, null], aide: false };
  }

  function stepsDe(stage) {
    var c = CALCS[S.calc];
    var t = [];
    c.steps.forEach(function (s, i) { if (s.stage === stage) t.push(i); });
    return t;
  }

  /* ---------- Navigation ---------- */
  function aller(view, opts) {
    S.view = view;
    if (opts) Object.keys(opts).forEach(function (k) { S[k] = opts[k]; });
    sauver();
    rendre(true);
  }

  function choisirCalc(id) {
    S.calc = id;
    S.step = 0;
    S.returnTo = null;
    S.check = { val: '', errs: 0, ok: false, fb: null };
    S.quiz = null;
    aller('tuto');
  }

  function changerCalc() {
    S.calc = null;
    S.returnTo = null;
    aller('home');
  }

  function toutRecommencer() {
    effacerStockage();
    var prev = S.quiz ? S.quiz.angles.slice() : [];
    S = etatInitial();
    S.prev = prev; // de nouveaux angles seront tirés
    aller('intro');
  }

  /* ---------- Rendu : éléments communs ---------- */
  function niveauProgression() {
    if (S.view === 'success') return 4;
    if (S.view === 'quiz') return 3;
    if (S.view === 'check') return 2;
    if (S.view === 'checkpoint') return 1.5;
    if (S.view === 'tuto' && S.calc) return CALCS[S.calc].steps[S.step].stage;
    return 0;
  }

  function progression() {
    var n = niveauProgression();
    var items = ['Je règle ma calculatrice.', "J'apprends à utiliser le sinus.", 'Je vérifie que je sais faire seul.'];
    var html = '<nav aria-label="Progression"><ol class="progress">';
    items.forEach(function (txt, i) {
      var k = i + 1;
      var fait = n > k;
      var cur = !fait && Math.ceil(n) === k;
      html += '<li' + (cur ? ' aria-current="step"' : '') + (fait ? ' class="done"' : '') + '>' +
        '<span class="num">' + (fait ? '✔ ' : '') + 'Étape ' + k + '</span><span class="ptxt"> : ' + txt + '</span>' +
        (cur ? '<span class="sr-only"> (étape en cours)</span>' : '') +
        (fait ? '<span class="sr-only"> (terminée)</span>' : '') + '</li>';
    });
    return html + '</ol></nav>';
  }

  function barreOutils() {
    var c = S.calc ? CALCS[S.calc] : null;
    return '<div class="toolbar">' +
      (c ? '<span class="btn-small chip-calc" style="border-style:dashed;cursor:default">Ma calculatrice : ' + esc(c.name) + '</span>' : '') +
      (c ? '<button type="button" class="btn-small" data-act="changer">🔄 Changer de calculatrice</button>' : '') +
      '<button type="button" class="btn-small" data-act="revoir-intro">📖 Revoir l\'introduction</button>' +
      '<button type="button" class="btn-small" data-act="recommencer">↺ Recommencer l\'activité</button>' +
      '</div>';
  }

  function pct(v, tot) { return (100 * v / tot).toFixed(3) + '%'; }

  function figure(src, w, h, boxes, alt, caption, ecran) {
    var html = '<figure class="fig' + (ecran ? ' fig-ecran' : '') + '"><div class="figwrap">' +
      '<img src="' + esc(src) + '" alt="' + esc(alt) + '"' + (w ? ' width="' + w + '" height="' + h + '"' : '') + '>';
    (boxes || []).forEach(function (b) {
      var x = b.b[0], y = b.b[1], bw = b.b[2], bh = b.b[3];
      html += '<span class="box' + (b.zone ? ' zone' : '') + '" style="left:' + pct(x, w) + ';top:' + pct(y, h) +
        ';width:' + pct(bw, w) + ';height:' + pct(bh, h) + '" aria-hidden="true"><span class="tag">' + esc(b.label) + '</span></span>';
    });
    html += '</div>';
    if (caption) html += '<figcaption>' + caption + '</figcaption>';
    html += '<button type="button" class="btn-small btn-zoom" data-act="zoom">🔍 Agrandir l\'image</button></figure>';
    return html;
  }

  /* Vue agrandie d'une zone de l'image (simple recadrage d'affichage : l'image n'est pas modifiée). */
  function figureRecadree(src, w, h, crop, boxes, alt, caption) {
    var cx = crop[0], cy = crop[1], cw = crop[2], chh = crop[3];
    var html = '<figure class="fig fig-zoom-ecran"><div class="figwrap crop" style="aspect-ratio:' + cw + ' / ' + chh + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(alt) + '" style="width:' + pct(w, cw) + ';left:-' + pct(cx, cw) + ';top:-' + pct(cy, chh) + '">';
    (boxes || []).forEach(function (b) {
      if (!b.zone) return;
      html += '<span class="box zone" style="left:' + pct(b.b[0] - cx, cw) + ';top:' + pct(b.b[1] - cy, chh) +
        ';width:' + pct(b.b[2], cw) + ';height:' + pct(b.b[3], chh) + '" aria-hidden="true"></span>';
    });
    html += '</div>';
    if (caption) html += '<figcaption>' + caption + '</figcaption>';
    html += '<button type="button" class="btn-small btn-zoom" data-act="zoom">🔍 Agrandir l\'image</button></figure>';
    return html;
  }

  /* ---------- Vues ---------- */
  function vueIntro() {
    var i = S.intro;
    var html = '<section class="intro" aria-labelledby="titre">';
    if (i === 0) {
      html += '<h1 id="titre" tabindex="-1">Une nouvelle fonction de ta calculatrice</h1>' +
        '<p class="texte">Pour étudier certains phénomènes lumineux, nous aurons besoin d\'une nouvelle fonction mathématique : la fonction sinus.</p>' +
        '<div class="gros-sin" aria-hidden="true">sin</div>' +
        '<p class="sr-only">sin : c\'est ainsi qu\'on écrit la fonction sinus.</p>' +
        '<div class="encart-vert"><strong>Objectif : savoir calculer le sinus d\'un angle à l\'aide de ta calculatrice.</strong></div>';
    } else if (i === 1) {
      html += '<h1 id="titre" tabindex="-1">Une fonction : un nombre en entrée, un résultat</h1>' +
        '<p class="texte">Tu connais déjà la racine carrée. À un nombre positif ou nul, la fonction racine carrée associe un nombre.</p>' +
        '<div class="schema" role="img" aria-label="Schéma : 25, flèche, racine carrée, flèche, 5.">' +
        '<div class="boite entree">25</div><div class="fleche" aria-hidden="true">→</div>' +
        '<div class="boite fonction">Racine carrée : √</div><div class="fleche" aria-hidden="true">→</div>' +
        '<div class="boite sortie">5</div></div>' +
        '<p class="texte">5 est l\'image de 25 par la fonction racine carrée.</p>' +
        '<div class="encart-vert"><span class="egalite" style="color:inherit;font-size:1.6em">√25 = 5</span><br><strong>La calculatrice donne directement le résultat.</strong></div>';
    } else {
      html += '<h1 id="titre" tabindex="-1">Découvre la fonction sinus</h1>' +
        '<p class="texte">À la mesure d\'un angle, la fonction sinus associe un nombre.</p>' +
        '<div class="schema" role="img" aria-label="Schéma : 30 degrés, flèche, sinus, flèche, 0.5.">' +
        '<div class="boite entree">30°</div><div class="fleche" aria-hidden="true">→</div>' +
        '<div class="boite fonction">Sinus : sin</div><div class="fleche" aria-hidden="true">→</div>' +
        '<div class="boite sortie">0.5</div></div>' +
        '<p class="egalite">sin(30°) = 0.5</p>' +
        '<p class="texte">On lit : le sinus de 30 degrés est égal à 0.5.</p>' +
        '<p class="texte">Le sinus d\'un angle est un nombre sans unité.</p>' +
        '<div class="encart-vert"><strong>Pour notre prochaine activité de physique, tu n\'as pas besoin de connaître les propriétés mathématiques de la fonction sinus. Tu dois simplement apprendre à utiliser cette fonction sur ta calculatrice.</strong></div>';
    }
    html += '<div class="nav">' +
      (i > 0 ? '<button type="button" class="btn" data-act="intro-prev">← Retour</button>' : '<span></span>') +
      (i < 2 ? '<button type="button" class="link-button" data-act="intro-skip">Je connais déjà la fonction sinus : passer l\'introduction</button>' : '') +
      (i < 2 ? '<button type="button" class="btn btn-primary" data-act="intro-next">Suivant →</button>'
        : '<button type="button" class="btn btn-primary" data-act="intro-skip">Je passe à la manipulation de ma calculatrice →</button>') +
      '</div><p class="note">Écran ' + (i + 1) + ' sur 3</p></section>';
    return html;
  }

  function vueHome() {
    var html = '<section aria-labelledby="titre">' +
      '<h1 id="titre" tabindex="-1">🧮 Apprends à utiliser la fonction sinus de ta calculatrice</h1>' +
      '<p>Pour étudier certains phénomènes lumineux, tu vas avoir besoin d\'utiliser une nouvelle fonction mathématique : la fonction sinus.</p>' +
      '<p>Tu n\'as pas besoin de connaître ses propriétés mathématiques. Il te suffit d\'apprendre à utiliser ta calculatrice.</p>' +
      '<div class="consigne">Quelle calculatrice utilises-tu ?</div><div class="cards">';
    ['ti', 'nw', 'casio'].forEach(function (id) {
      var c = CALCS[id];
      html += '<div class="card"><img src="' + esc(c.card) + '" alt="' + esc(c.cardAlt) + '">' +
        '<p class="marque">' + esc(c.brand) + '</p><p class="modele">' + esc(c.name) + '</p>' +
        '<button type="button" class="btn btn-primary" data-act="choisir" data-id="' + id + '" aria-label="C\'est ma calculatrice : ' + esc(c.name) + '">C\'est ma calculatrice</button></div>';
    });
    html += '</div><p class="aide">Ta calculatrice n\'est pas dans la liste (par exemple une Casio Graph 90+E) ? Demande de l\'aide à ton professeur.</p>' +
      '<div class="toolbar"><button type="button" class="btn-small" data-act="revoir-intro">📖 Revoir l\'introduction</button></div></section>';
    return html;
  }

  function vueTuto() {
    var c = CALCS[S.calc];
    var st = c.steps[S.step];
    var dansStage = stepsDe(st.stage);
    var pos = dansStage.indexOf(S.step) + 1;
    var titreStage = st.stage === 1 ? 'Je règle ma calculatrice en degrés' : "J'apprends à utiliser la fonction sinus";

    var html = progression() + barreOutils();
    if (S.returnTo === 'quiz') {
      html += '<p><button type="button" class="btn" data-act="retour-quiz">↩ Retour à ma question</button></p>';
    }
    html += '<section aria-labelledby="titre">' +
      '<p class="etape-label">Étape ' + st.stage + ' · ' + titreStage + ' — manipulation ' + pos + ' sur ' + dansStage.length + '</p>';
    if (st.stage === 1 && pos === 1) {
      html += '<p class="aide">Les angles que nous utiliserons en physique seront exprimés en degrés. Ta calculatrice doit donc être réglée dans le mode correspondant.</p>';
    }
    if (st.stage === 2 && pos === 1) {
      html += '<p class="aide">La fonction sinus associe un nombre à la mesure d\'un angle. Pour obtenir ce nombre, tu peux utiliser directement ta calculatrice. Exemple : <strong>calculer sin(30°)</strong>.</p>';
    }
    html += '<div class="tuto-grid"><div class="tuto-text">' +
      '<h2 id="titre" tabindex="-1">' + esc(st.title) + '</h2>' +
      '<div class="consigne">' + esc(st.instr) + '</div>';
    if (st.boxes && st.boxes.length) {
      var touches = st.boxes.filter(function (b) { return !b.zone; }).map(function (b) { return '<kbd>' + esc(b.label) + '</kbd>'; });
      if (touches.length) html += '<p>' + (touches.length > 1 ? 'Touches à utiliser : ' : 'Touche à utiliser : ') + touches.join(' ') + ' (encadrée' + (touches.length > 1 ? 's' : '') + ' sur l\'image)</p>';
    }
    if (st.why) html += '<p class="aide">' + esc(st.why) + '</p>';
    html += '<div class="attendu"><strong>Ce que tu dois voir sur ta calculatrice :</strong><br>' + esc(st.expect) + '</div>';
    if (st.note) html += '<p class="note">' + esc(st.note) + '</p>';

    var figs = '';
    if (c.single) {
      figs += figure(st.img, c.imgW, c.imgH, st.boxes, st.alt + ' Encadré : ' + st.boxes.map(function (b) { return b.label; }).join(', ') + '.',
        'Capture de l\'émulateur TI-SmartView CE. La dernière touche appuyée apparaît en rouge.');
      html += figureRecadree(st.img, c.imgW, c.imgH, c.screenCrop, st.boxes, 'Agrandissement de l\'écran. ' + st.alt, 'Écran agrandi');
    } else {
      figs += figure(c.photo, c.imgW, c.imgH, st.boxes,
        c.photoAlt + ' ; encadré : ' + st.boxes.map(function (b) { return b.label; }).join(', ') + '.', 'Clavier de ta calculatrice');
      if (st.screen) {
        html += figure(st.screen, null, null, null, st.alt, 'Écran attendu (capture de l\'émulateur officiel)', true);
      }
    }
    html += '</div><div class="tuto-figs">' + figs + '</div></div>';

    var dernier = S.step === dansStage[dansStage.length - 1];
    var labelSuivant = 'Suivant →';
    if (dernier && st.stage === 1) labelSuivant = 'J\'ai terminé le réglage →';
    if (dernier && st.stage === 2) labelSuivant = S.returnTo === 'quiz' ? '↩ Retour à ma question' : 'Je vérifie mon résultat →';
    html += '<div class="nav"><button type="button" class="btn" data-act="tuto-prev">← Retour</button>' +
      '<button type="button" class="btn btn-primary" data-act="tuto-next">' + labelSuivant + '</button></div></section>';
    return html;
  }

  function vueCheckpoint() {
    return progression() + barreOutils() +
      '<section aria-labelledby="titre"><h2 id="titre" tabindex="-1">Réglage terminé</h2>' +
      '<div class="encart-vert"><strong>Ta calculatrice est maintenant réglée en degrés. Nous allons vérifier ensemble que ce réglage est correct.</strong></div>' +
      '<p>La vérification se fera grâce à un calcul : si le résultat est bon, le réglage est bon.</p>' +
      '<div class="nav"><button type="button" class="btn" data-act="cp-prev">← Revoir le réglage</button>' +
      '<button type="button" class="btn btn-primary" data-act="cp-next">J\'apprends à utiliser le sinus →</button></div></section>';
  }

  function conseilDecimal() {
    if (S.calc === 'ti') return 'Sur ta TI, règle l\'affichage en DÉC (réglages mode, ligne RÉSULTATS).';
    if (S.calc === 'casio') return 'Sur ta Casio, appuie sur la touche S↔D pour obtenir l\'écriture décimale.';
    return 'Sur ta NumWorks, lis le nombre écrit en gris, à droite : c\'est l\'écriture décimale.';
  }

  function vueCheck() {
    var ch = S.check;
    var html = progression() + barreOutils() +
      '<section aria-labelledby="titre"><h2 id="titre" tabindex="-1">Je vérifie mon résultat</h2>' +
      '<p>Tu viens de calculer <strong>sin(30°)</strong> avec ta calculatrice.</p>' +
      '<div class="reponse"><label for="rep-check" class="question-label">Quel résultat obtiens-tu sur ta calculatrice ?</label></div>' +
      '<div class="reponse"><span aria-hidden="true">sin(30°) =</span>' +
      '<input id="rep-check" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="' + esc(ch.val) + '"' + (ch.ok ? ' readonly' : '') + '>' +
      (ch.ok ? '' : '<button type="button" class="btn btn-primary" data-act="valider-check">Valider</button>') + '</div>' +
      '<p class="note">Tu peux écrire avec un point ou une virgule.</p>' +
      '<div id="fb" class="feedback ' + (ch.fb ? ch.fb.cls : '') + '" role="status" aria-live="polite">' + (ch.fb ? ch.fb.html : '') + '</div>';
    html += '<div class="nav"><button type="button" class="btn" data-act="check-prev">← Revoir les manipulations</button>' +
      (ch.ok ? '<button type="button" class="btn btn-primary" data-act="vers-quiz">Je vérifie que je sais faire seul →</button>' : '') +
      '</div></section>';
    return html;
  }

  function validerCheck() {
    var inp = document.getElementById('rep-check');
    var ch = S.check;
    ch.val = inp.value;
    var r = lire(ch.val);
    var revoirReglage = '<button type="button" class="btn" data-act="revoir-reglage">Revoir le réglage de ma calculatrice</button>';
    var revoirSinus = '<button type="button" class="btn" data-act="revoir-sinus">Revoir les manipulations du calcul</button>';
    if (!r.ok) {
      ch.fb = { cls: 'fb-erreur', html: r.vide ? 'Écris le résultat affiché par ta calculatrice.' : 'Écris un nombre, par exemple 0.25 (avec un point ou une virgule).' };
    } else if (egal(r.v, 0.5)) {
      ch.ok = true;
      ch.fb = { cls: 'fb-ok', html: '✅ Calcul correct ! Tu as obtenu le sinus de 30° avec un réglage en degrés.' +
        (r.fraction ? '<br>Tu as écrit 1/2 : c\'est la valeur exacte. En physique, on utilise l\'écriture décimale 0.5. ' + esc(conseilDecimal()) : '') };
    } else if (Math.abs(r.v - sinRad(30)) < 0.0015 || Math.abs(r.v - (-0.99)) < 1e-9) {
      ch.errs++;
      ch.fb = { cls: 'fb-alerte', html: '⚠️ Vérifie que ta calculatrice est bien réglée en degrés et non en radians.<br>' + revoirReglage };
    } else if (Math.abs(r.v - sinGrad(30)) < 0.0015) {
      ch.errs++;
      ch.fb = { cls: 'fb-alerte', html: '⚠️ Ce résultat peut correspondre à une calculatrice réglée en grades. Vérifie que ta calculatrice est bien réglée en degrés.<br>' + revoirReglage };
    } else if (Math.abs(r.v - cosDeg(30)) < 0.0015) {
      ch.errs++;
      ch.fb = { cls: 'fb-erreur', html: 'Ce résultat peut correspondre à une autre fonction que sinus (par exemple cos). Vérifie que tu as bien utilisé <strong>sin</strong>.<br>' + revoirSinus };
    } else {
      ch.errs++;
      if (ch.errs === 1) {
        ch.fb = { cls: 'fb-erreur', html: 'Ce n\'est pas le résultat attendu. Vérifie la fonction utilisée (sin), la valeur tapée (30) et le réglage en degrés. Puis refais le calcul.' };
      } else if (ch.errs === 2) {
        ch.fb = { cls: 'fb-erreur', html: 'Efface l\'écran de ta calculatrice et refais le calcul en suivant les manipulations une par une.<br>' + revoirSinus };
      } else {
        ch.fb = { cls: 'fb-erreur', html: 'Revoyons ensemble les manipulations de ta calculatrice, puis refais le calcul.<br>' + revoirReglage + revoirSinus };
      }
    }
    sauver();
    rendre(false);
    var fb = document.getElementById('fb');
    if (fb && ch.ok) { var b = main.querySelector('[data-act="vers-quiz"]'); if (b) b.focus(); }
    else if (fb) { var i2 = document.getElementById('rep-check'); if (i2) i2.focus(); }
  }

  function vueQuiz() {
    var q = S.quiz;
    var i = q.idx;
    var a = q.angles[i];
    var html = progression() + barreOutils() +
      '<section aria-labelledby="titre"><h2 id="titre" tabindex="-1">Je vérifie que je sais faire seul</h2>' +
      '<p class="etape-label">Question ' + (i + 1) + ' sur 2</p>' +
      '<div class="consigne">À l\'aide de ta calculatrice, calcule le sinus de cet angle. Donne le résultat arrondi au millième.</div>' +
      '<div class="reponse"><label for="rep-quiz"><span class="angle-affiche">sin(' + a + '°)</span> ≈</label>' +
      '<input id="rep-quiz" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="' + esc(q.vals[i]) + '"' + (q.ok[i] ? ' readonly' : '') + '>' +
      (q.ok[i] ? '' : '<button type="button" class="btn btn-primary" data-act="valider-quiz">Valider</button>') + '</div>' +
      '<p class="note">Le symbole ≈ signifie « environ égal à » : le résultat est arrondi. Tu peux écrire avec un point ou une virgule.</p>' +
      '<div id="fb" class="feedback ' + (q.fb[i] ? q.fb[i].cls : '') + '" role="status" aria-live="polite">' + (q.fb[i] ? q.fb[i].html : '') + '</div>';
    if (!q.ok[i]) {
      html += '<details class="aide"' + (q.aide ? ' open' : '') + ' data-aide><summary>Comment arrondir au millième ?</summary>' +
        '<p>Le millième, c\'est le 3e chiffre après la virgule.</p>' +
        '<p>Exemple : la calculatrice affiche <strong>0.73462</strong>.</p>' +
        '<ol><li>Je garde 3 chiffres après la virgule : 0.734…</li>' +
        '<li>Je regarde le chiffre suivant : 6.</li>' +
        '<li>Il est supérieur ou égal à 5, donc j\'augmente le 3e chiffre de 1.</li></ol>' +
        '<p>Résultat : 0.73462 ≈ <strong>0.735</strong></p>' +
        '<p>Si le chiffre suivant est 0, 1, 2, 3 ou 4, je garde le 3e chiffre tel quel.</p></details>' +
        '<p><button type="button" class="link-button" data-act="revoir-sinus">J\'ai besoin de revoir la méthode</button></p>';
    }
    html += '<div class="nav">' +
      (i === 1 ? '<button type="button" class="btn" data-act="quiz-prev">← Question 1</button>' : '<span></span>') +
      (q.ok[i] ? (i === 0 ? '<button type="button" class="btn btn-primary" data-act="quiz-next">Question suivante →</button>'
        : '<button type="button" class="btn btn-primary" data-act="vers-success">Voir mon bilan →</button>') : '') +
      '</div></section>';
    return html;
  }

  function diagnostic(r, a) {
    var exact = sinDeg(a);
    var attendu = arrondi3(exact);
    if (egal(r.v, attendu)) return 'ok';
    if (!r.fraction && r.decimales > 3 && Math.abs(r.v - exact) < 0.0006) return 'trop';
    if (!r.fraction && egal(r.v, tronque3(exact))) return 'arrondi';
    if (Math.abs(r.v - sinRad(a)) < 0.0015) return 'rad';
    if (Math.abs(r.v - sinGrad(a)) < 0.0015) return 'grad';
    if (Math.abs(r.v - cosDeg(a)) < 0.0015) return 'cos';
    if (!r.fraction && r.decimales < 3 && Math.abs(r.v - exact) < 0.006) return 'peu';
    if (Math.abs(r.v - exact) < 0.0021) return 'arrondi';
    return 'saisie';
  }

  function validerQuiz() {
    var q = S.quiz, i = q.idx, a = q.angles[i];
    var inp = document.getElementById('rep-quiz');
    q.vals[i] = inp.value;
    var r = lire(q.vals[i]);
    var revoirReglage = '<button type="button" class="btn" data-act="revoir-reglage">Revoir le réglage de ma calculatrice</button>';
    var revoirSinus = '<button type="button" class="btn" data-act="revoir-sinus">Revoir les manipulations de ma calculatrice</button>';
    if (!r.ok) {
      q.fb[i] = { cls: 'fb-erreur', html: r.vide ? 'Écris le résultat arrondi au millième.' : 'Écris un nombre décimal, par exemple 0.123 (avec un point ou une virgule).' };
      sauver(); rendre(false); focusInput('rep-quiz'); return;
    }
    var d = diagnostic(r, a);
    if (d === 'ok') {
      q.ok[i] = true;
      q.fb[i] = { cls: 'fb-ok', html: '✅ Bravo, c\'est correct ! Tu as calculé seul le sinus de ' + a + '° et tu l\'as bien arrondi au millième.' };
      sauver(); rendre(false);
      var b = main.querySelector('[data-act="quiz-next"], [data-act="vers-success"]');
      if (b) b.focus();
      return;
    }
    q.errs[i]++;
    var n = q.errs[i];
    var msg, cls = 'fb-erreur';
    switch (d) {
      case 'trop':
        msg = 'Ton calcul semble juste, mais le résultat n\'est pas arrondi au millième. Garde seulement 3 chiffres après la virgule.';
        if (n >= 2) msg += ' Ouvre l\'aide « Comment arrondir au millième ? » ci-dessous.';
        break;
      case 'arrondi':
        msg = 'Tu es très proche. Vérifie ton arrondi : regarde le 4e chiffre après la virgule.';
        if (n >= 2) msg += ' S\'il est supérieur ou égal à 5, le 3e chiffre augmente de 1. Sinon, il ne change pas.';
        break;
      case 'peu':
        msg = 'Il manque des chiffres : le résultat doit avoir 3 chiffres après la virgule (arrondi au millième).';
        break;
      case 'rad':
        cls = 'fb-alerte';
        msg = '⚠️ Ce résultat peut correspondre à une calculatrice réglée en radians. Vérifie que ta calculatrice est bien réglée en degrés.<br>' + revoirReglage;
        break;
      case 'grad':
        cls = 'fb-alerte';
        msg = '⚠️ Ce résultat peut correspondre à une calculatrice réglée en grades. Vérifie que ta calculatrice est bien réglée en degrés.<br>' + revoirReglage;
        break;
      case 'cos':
        msg = 'Ce résultat peut correspondre à une autre fonction que sinus (par exemple cos). Vérifie que tu utilises bien <strong>sin</strong>.';
        if (n >= 2) msg += '<br>' + revoirSinus;
        break;
      default:
        if (n === 1) msg = 'Ce n\'est pas le résultat attendu. Vérifie l\'angle que tu as tapé (' + a + ') et refais le calcul.';
        else if (n === 2) msg = 'Vérifie que ta calculatrice est réglée en degrés et que tu as bien utilisé la fonction sin. Efface l\'écran avant de recommencer.';
        else msg = 'Revoyons les manipulations de ta calculatrice, puis refais le calcul sur le même angle.<br>' + revoirReglage + revoirSinus;
    }
    if (n >= 3 && d !== 'saisie' && d !== 'rad' && d !== 'grad' && msg.indexOf('data-act') === -1) msg += '<br>' + revoirSinus;
    q.fb[i] = { cls: cls, html: msg };
    sauver(); rendre(false); focusInput('rep-quiz');
  }

  function focusInput(id) {
    var el = document.getElementById(id);
    if (el) { el.focus(); try { el.select(); } catch (e) { } }
  }

  function vueSuccess() {
    return progression() + barreOutils() +
      '<section aria-labelledby="titre"><h2 id="titre" tabindex="-1">✅ Mission réussie !</h2>' +
      '<div class="encart-vert"><strong>Tu sais maintenant régler ta calculatrice en degrés et utiliser la fonction sinus pour calculer le sinus d\'un angle.</strong></div>' +
      '<div class="retenir"><h3>À retenir</h3><p>Pour calculer le sinus d\'un angle exprimé en degrés :</p><ol>' +
      '<li>Je vérifie que ma calculatrice est réglée en degrés.</li>' +
      '<li>J\'utilise la fonction sin.</li>' +
      '<li>Je saisis la valeur de l\'angle.</li>' +
      '<li>Je valide le calcul.</li></ol>' +
      '<p>Le sinus d\'un angle est un nombre sans unité.</p></div>' +
      '<p class="note">L\'application a vérifié les résultats que tu as saisis. Elle ne peut pas voir les touches utilisées sur ta calculatrice.</p>' +
      '<div class="nav" style="justify-content:flex-start">' +
      '<button type="button" class="btn" data-act="revoir-methode">Revoir la méthode</button>' +
      '<button type="button" class="btn btn-primary" data-act="entrainer">M\'entraîner avec de nouveaux angles</button>' +
      '<button type="button" class="btn" data-act="changer">Changer de calculatrice</button></div></section>';
  }

  function vueCredits() {
    return '<section aria-labelledby="titre" class="credits"><h2 id="titre" tabindex="-1">Sources et crédits</h2>' +
      '<h3>Notices officielles consultées</h3><ul>' +
      '<li>Texas Instruments — <a href="https://education.ti.com/-/media/6DB4D26EF23B47FF86C0A5EE342E63DF" target="_blank" rel="noopener">Guide de prise en main de la TI-83 Premium CE Édition Python (OS 5.7)</a></li>' +
      '<li>NumWorks — <a href="https://www.numworks.com/fr/graphique/manuel/book.pdf" target="_blank" rel="noopener">Manuel d\'utilisation de la calculatrice graphique</a></li>' +
      '<li>Casio — <a href="https://www.casio-education.fr/wp-content/uploads/2020/10/guide-reglages-de-la-calculatrice.pdf" target="_blank" rel="noopener">Guide « Prise en main et premiers réglages » (Graph 90+E, 35+E II, 25+E II)</a></li>' +
      '<li>Casio — <a href="https://www.casio-education.fr/wp-content/uploads/2023/06/menu_calcul_graph-35eii_graph90e.pdf" target="_blank" rel="noopener">Menu CALCUL – Graph 35+E II ; Graph 90+E</a></li></ul>' +
      '<h3>Captures d\'écran</h3><ul>' +
      '<li>TI-83 Premium CE : captures réalisées par Virginie Fourcassier avec l\'émulateur TI-SmartView CE (système 5.7.2.0017). © Texas Instruments.</li>' +
      '<li>NumWorks : captures du simulateur en ligne officiel (<a href="https://www.numworks.com/fr/simulateur/" target="_blank" rel="noopener">numworks.com</a>), novembre 2026. Generated by NumWorks. Diffusées sous licence <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</li>' +
      '<li>Casio Graph 35+E II : captures de l\'émulateur en ligne officiel Casio (<a href="https://classwiz-emulator.casio.com/WebApp/gc/graph35/index.html" target="_blank" rel="noopener">classwiz-emulator.casio.com</a>), novembre 2026. © Casio Computer Co., Ltd. Le fond transparent de l\'écran a été remplacé par la couleur de l\'écran de l\'émulateur.</li></ul>' +
      '<h3>Photographies des calculatrices</h3><ul>' +
      '<li>Photographies de face (TI-83 Premium CE Édition Python, NumWorks, Casio Graph 35+E II) : source non précisée, fournies par l\'enseignante. Droits appartenant à leurs auteurs ou aux fabricants.</li></ul>' +
      '<h3>Versions</h3><ul>' +
      '<li>Les menus peuvent varier légèrement selon la version du système de la calculatrice et la langue choisie (par exemple EXE-MAT en français, RUN-MAT en anglais sur la Casio).</li>' +
      '<li>Les annotations (encadrés) sont ajoutées par-dessus les images, sans modifier les images originales.</li></ul>' +
      '<div class="nav"><button type="button" class="btn btn-primary" data-act="credits-retour">← Revenir à l\'activité</button></div></section>';
  }

  /* ---------- Rendu principal ---------- */
  var vueAvantCredits = null;

  function rendre(changementEcran) {
    var html;
    switch (S.view) {
      case 'intro': html = vueIntro(); break;
      case 'home': html = vueHome(); break;
      case 'tuto': html = S.calc ? vueTuto() : vueHome(); break;
      case 'checkpoint': html = vueCheckpoint(); break;
      case 'check': html = vueCheck(); break;
      case 'quiz': if (!S.quiz) nouveauQuiz(); html = vueQuiz(); break;
      case 'success': html = vueSuccess(); break;
      case 'credits': html = vueCredits(); break;
      default: S.view = 'intro'; html = vueIntro();
    }
    main.innerHTML = html;
    if (changementEcran) {
      try { window.scrollTo(0, 0); } catch (e) { }
      var t = document.getElementById('titre');
      if (t) { try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); } }
    }
  }

  /* ---------- Gestion des clics ---------- */
  main.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var c = S.calc ? CALCS[S.calc] : null;
    switch (act) {
      case 'intro-next': S.intro = Math.min(2, S.intro + 1); aller('intro'); break;
      case 'intro-prev': S.intro = Math.max(0, S.intro - 1); aller('intro'); break;
      case 'intro-skip': aller(S.calc ? 'tuto' : 'home'); break;
      case 'revoir-intro': S.intro = 0; aller('intro'); break;
      case 'choisir': choisirCalc(el.getAttribute('data-id')); break;
      case 'changer': changerCalc(); break;
      case 'recommencer':
        if (el.getAttribute('data-confirm') === '1') toutRecommencer();
        else { el.setAttribute('data-confirm', '1'); el.textContent = '⚠️ Confirmer : tout recommencer ?'; }
        break;
      case 'tuto-next': {
        var st = c.steps[S.step];
        var liste = stepsDe(st.stage);
        var p = liste.indexOf(S.step);
        if (p < liste.length - 1) { S.step = liste[p + 1]; aller('tuto'); }
        else if (st.stage === 1) {
          if (S.returnTo === 'quiz') aller('quiz', { returnTo: null });
          else if (S.returnTo === 'check') aller('check', { returnTo: null });
          else aller('checkpoint');
        } else {
          if (S.returnTo === 'quiz') aller('quiz', { returnTo: null });
          else aller('check', { returnTo: null });
        }
        break;
      }
      case 'tuto-prev': {
        var st2 = c.steps[S.step];
        var liste2 = stepsDe(st2.stage);
        var p2 = liste2.indexOf(S.step);
        if (p2 > 0) { S.step = liste2[p2 - 1]; aller('tuto'); }
        else if (st2.stage === 2) aller('checkpoint');
        else aller('home');
        break;
      }
      case 'cp-prev': { var l1 = stepsDe(1); S.step = l1[l1.length - 1]; aller('tuto'); break; }
      case 'cp-next': S.step = stepsDe(2)[0]; aller('tuto'); break;
      case 'check-prev': S.step = stepsDe(2)[0]; aller('tuto'); break;
      case 'valider-check': validerCheck(); break;
      case 'revoir-reglage':
        S.returnTo = (S.view === 'quiz') ? 'quiz' : 'check';
        S.step = stepsDe(1)[0]; aller('tuto'); break;
      case 'revoir-sinus':
        S.returnTo = (S.view === 'quiz') ? 'quiz' : null;
        S.step = stepsDe(2)[0]; aller('tuto'); break;
      case 'retour-quiz': aller('quiz', { returnTo: null }); break;
      case 'vers-quiz': if (!S.quiz) nouveauQuiz(); aller('quiz'); break;
      case 'valider-quiz': validerQuiz(); break;
      case 'quiz-next': S.quiz.idx = 1; aller('quiz'); break;
      case 'quiz-prev': S.quiz.idx = 0; aller('quiz'); break;
      case 'vers-success':
        if (S.quiz && S.quiz.ok[0] && S.quiz.ok[1]) aller('success');
        else { S.quiz.idx = S.quiz.ok[0] ? 1 : 0; aller('quiz'); }
        break;
      case 'revoir-methode': S.step = 0; S.returnTo = null; aller('tuto'); break;
      case 'entrainer': nouveauQuiz(); aller('quiz'); break;
      case 'credits-retour': aller(vueAvantCredits || 'intro'); break;
      case 'zoom': ouvrirLightbox(el.closest('figure'), el); break;
    }
  });

  // Entrée = Valider
  main.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    if (ev.target.id === 'rep-check' && !S.check.ok) { ev.preventDefault(); validerCheck(); }
    if (ev.target.id === 'rep-quiz' && S.quiz && !S.quiz.ok[S.quiz.idx]) { ev.preventDefault(); validerQuiz(); }
  });
  // Conserver la saisie en cours (sans pénalité) et l'état de l'aide
  main.addEventListener('input', function (ev) {
    if (ev.target.id === 'rep-check') { S.check.val = ev.target.value; sauver(); }
    if (ev.target.id === 'rep-quiz' && S.quiz) { S.quiz.vals[S.quiz.idx] = ev.target.value; sauver(); }
  });
  main.addEventListener('toggle', function (ev) {
    if (ev.target.hasAttribute && ev.target.hasAttribute('data-aide') && S.quiz) { S.quiz.aide = ev.target.open; sauver(); }
  }, true);

  document.getElementById('btn-credits').addEventListener('click', function () {
    if (S.view !== 'credits') vueAvantCredits = S.view;
    aller('credits');
  });

  /* ---------- Agrandissement des images (dans la page) ---------- */
  var lb = document.getElementById('lightbox');
  var lbContent = document.getElementById('lightbox-content');
  var lbClose = document.getElementById('lightbox-close');
  var lbRetourFocus = null;
  function ouvrirLightbox(fig, bouton) {
    if (!fig) return;
    lbRetourFocus = bouton;
    lbContent.innerHTML = '';
    lbContent.appendChild(fig.cloneNode(true));
    lb.hidden = false;
    lbClose.focus();
  }
  function fermerLightbox() {
    lb.hidden = true;
    lbContent.innerHTML = '';
    if (lbRetourFocus && document.body.contains(lbRetourFocus)) lbRetourFocus.focus();
  }
  lbClose.addEventListener('click', fermerLightbox);
  lb.addEventListener('click', function (ev) { if (ev.target === lb) fermerLightbox(); });
  document.addEventListener('keydown', function (ev) {
    if (!lb.hidden) {
      if (ev.key === 'Escape') { ev.preventDefault(); fermerLightbox(); }
      if (ev.key === 'Tab') { ev.preventDefault(); lbClose.focus(); }
    }
  });

  /* ---------- Plein écran (API native) ---------- */
  var btnFs = document.getElementById('btn-fullscreen');
  var lienOnglet = document.getElementById('link-newtab');
  var msgFs = document.getElementById('fs-message');
  lienOnglet.href = window.location.href.split('#')[0];

  function fsActif() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function fsPossible() { return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled); }
  var dansIframe = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();

  function majBoutonFs() {
    btnFs.textContent = fsActif() ? '✕ Quitter le plein écran' : '⛶ Plein écran';
    btnFs.setAttribute('aria-pressed', fsActif() ? 'true' : 'false');
  }
  function proposerOnglet(message) {
    lienOnglet.hidden = false;
    if (message) { msgFs.textContent = message; msgFs.hidden = false; }
  }
  if (!fsPossible()) {
    btnFs.hidden = true;
    proposerOnglet(null);
  } else if (dansIframe) {
    lienOnglet.hidden = false; // solution de secours toujours disponible dans ÉLÉA
  }
  btnFs.addEventListener('click', function () {
    msgFs.hidden = true;
    if (fsActif()) {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      return;
    }
    var el = document.documentElement;
    var req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!req) { proposerOnglet('Le plein écran n\'est pas disponible ici. Utilise le bouton « Ouvrir dans un nouvel onglet ».'); return; }
    try {
      var p = req.call(el);
      if (p && p.catch) p.catch(function () { proposerOnglet('Le plein écran a été bloqué par le navigateur. Utilise le bouton « Ouvrir dans un nouvel onglet ».'); });
    } catch (e) {
      proposerOnglet('Le plein écran a été bloqué par le navigateur. Utilise le bouton « Ouvrir dans un nouvel onglet ».');
    }
  });
  document.addEventListener('fullscreenchange', majBoutonFs);
  document.addEventListener('webkitfullscreenchange', majBoutonFs);

  /* ---------- Démarrage ---------- */
  charger();
  if (S.view === 'credits') S.view = 'intro';
  rendre(false);

  // Exposé uniquement pour les tests automatiques
  window.__sinusTest = { lire: lire, diagnostic: diagnostic, POOL1: POOL1, POOL2: POOL2, arrondi3: arrondi3, sinDeg: sinDeg };
})();
