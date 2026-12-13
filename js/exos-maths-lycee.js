// ================= MATHÉMATIQUES : LYCÉE (lot 2) =================
// Situations variées, de la 2nde à la Terminale. Même format que exos-maths.js.

const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };

// ---------- 2nde ----------
exo({ id: 'l2-fonction-enclos', matiere: 'maths', niveaux: ['2nde'], chapitre: 'Fonctions', titre: 'L’enclos contre le mur',
  gen() {
    const P = pick([20, 24, 32, 40, 48, 60]); const xm = P / 4; const Am = (P * P) / 8;
    const A = (x) => x * (P - 2 * x); const xs = [1, Math.round(xm / 2), Math.round(xm), Math.round(xm * 1.5)];
    return {
      contexte: `Un éleveur dispose de ${P} m de grillage pour fabriquer un enclos rectangulaire contre un mur (le mur forme un des côtés, sans grillage). On note x la largeur de l’enclos (les deux côtés perpendiculaires au mur), en mètres.`,
      question: 'Quelles dimensions donner à l’enclos pour que son aire soit la plus grande possible ?',
      etapes: [
        { q: 'Exprimer la longueur du côté parallèle au mur en fonction de x.', r: `${P} − 2x` },
        { q: 'Dans quel intervalle x peut-il varier ?', r: `x ∈ [0 ; ${P / 2}]` },
        { q: 'Exprimer l’aire A(x) et la développer.', r: `A(x) = x(${P} − 2x) = −2x² + ${P}x` },
        { q: 'Compléter un tableau de valeurs.', r: xs.map((x) => `A(${x}) = ${fr(A(x))}`).join(' ; ') },
        { q: `Vérifier que A(x) = −2(x − ${fr(xm)})² + ${fr(Am)}.`, r: `−2(x² − ${fr(2 * xm)}x + ${fr(xm * xm)}) + ${fr(Am)} = −2x² + ${P}x − ${fr(2 * xm * xm)} + ${fr(Am)} = −2x² + ${P}x ✓` },
        { q: 'En déduire le maximum.', r: `Comme −2(x − ${fr(xm)})² ≤ 0, A(x) ≤ ${fr(Am)}, avec égalité pour x = ${fr(xm)}.` },
        { q: 'Donner les dimensions.', r: `Largeur ${fr(xm)} m, longueur ${P} − 2 × ${fr(xm)} = ${fr(P / 2)} m.` },
      ],
      reponse: `Enclos de ${fr(xm)} m sur ${fr(P / 2)} m, aire maximale ${fr(Am)} m².`,
    };
  } });

exo({ id: 'l2-vecteurs-parallelogramme', matiere: 'maths', niveaux: ['2nde'], chapitre: 'Vecteurs et repère', titre: 'Le quatrième sommet',
  gen() {
    let A, B, C;
    do { A = [rnd(-5, 3), rnd(-4, 4)]; B = [rnd(-2, 6), rnd(-5, 2)]; C = [rnd(0, 7), rnd(0, 6)]; } while ((B[0] - A[0]) * (C[1] - A[1]) === (B[1] - A[1]) * (C[0] - A[0]));
    const D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]; const I = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    const AB2 = (B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2;
    const pt = (n, p) => `${n}(${fr(p[0])} ; ${fr(p[1])})`;
    return {
      contexte: `Dans un repère orthonormé, on donne ${pt('A', A)}, ${pt('B', B)} et ${pt('C', C)}.`,
      question: 'Déterminer les coordonnées du point D tel que ABCD soit un parallélogramme, puis celles de son centre I. Calculer AB.',
      etapes: [
        { q: 'Traduire « ABCD est un parallélogramme » avec des vecteurs.', r: 'Vecteur AB = vecteur DC' },
        { q: 'Calculer les coordonnées du vecteur AB.', r: `(${fr(B[0] - A[0])} ; ${fr(B[1] - A[1])})` },
        { q: 'On note D(x ; y). Écrire les coordonnées de DC et résoudre.', r: `DC(${C[0]} − x ; ${C[1]} − y) donc x = ${fr(D[0])} et y = ${fr(D[1])}` },
        { q: 'Le centre I est le milieu de [AC] : calculer ses coordonnées.', r: `I((${A[0]} + ${par(C[0])}) ÷ 2 ; (${A[1]} + ${par(C[1])}) ÷ 2) = ${pt('I', I)}` },
        { q: 'Vérifier que I est aussi le milieu de [BD].', r: `((${B[0]} + ${par(D[0])}) ÷ 2 ; (${B[1]} + ${par(D[1])}) ÷ 2) = (${fr(I[0])} ; ${fr(I[1])}) ✓` },
        { q: 'Calculer AB.', r: `AB = √(${par(B[0] - A[0])}² + ${par(B[1] - A[1])}²) = √${AB2} ≈ ${fr(Math.sqrt(AB2))}` },
      ],
      reponse: `${pt('D', D)}, ${pt('I', I)}, AB = √${AB2} ≈ ${fr(Math.sqrt(AB2))}.`,
    };
  } });

exo({ id: 'l2-stats-quartiles', matiere: 'maths', niveaux: ['2nde'], chapitre: 'Statistiques', titre: 'Les temps de trajet',
  gen() {
    const n = pick([11, 12, 13, 15]); const v = Array.from({ length: n }, () => rnd(5, 55)); const s = v.slice().sort((a, b) => a - b);
    const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
    const i1 = Math.ceil(n / 4); const i3 = Math.ceil((3 * n) / 4); const Q1 = s[i1 - 1]; const Q3 = s[i3 - 1];
    const moy = v.reduce((a, b) => a + b, 0) / n;
    return {
      contexte: `On a demandé à ${n} élèves leur temps de trajet domicile-lycée (en minutes) :<br>${v.join(' ; ')}`,
      question: 'Déterminer la moyenne, la médiane, les quartiles et l’écart interquartile. Interpréter Q3.',
      etapes: [
        { q: 'Ranger les valeurs dans l’ordre croissant.', r: s.join(' ; ') },
        { q: 'Calculer la moyenne.', r: `${v.reduce((a, b) => a + b, 0)} ÷ ${n} ≈ ${fr(moy, 1)} min` },
        { q: 'Déterminer la médiane.', r: n % 2 ? `${n} valeurs : la médiane est la ${(n + 1) / 2}e, soit ${med} min.` : `${n} valeurs : moyenne des ${n / 2}e et ${n / 2 + 1}e, soit ${fr(med)} min.` },
        { q: 'Déterminer Q1.', r: `${n} ÷ 4 = ${fr(n / 4)} → ${i1}e valeur : Q1 = ${Q1} min` },
        { q: 'Déterminer Q3.', r: `3 × ${n} ÷ 4 = ${fr((3 * n) / 4)} → ${i3}e valeur : Q3 = ${Q3} min` },
        { q: 'Écart interquartile ?', r: `${Q3} − ${Q1} = ${Q3 - Q1} min` },
        { q: 'Interpréter Q3.', r: `Au moins 75 % des élèves mettent ${Q3} min ou moins.` },
      ],
      reponse: `Moyenne ≈ ${fr(moy, 1)} ; médiane ${fr(med)} ; Q1 = ${Q1} ; Q3 = ${Q3} ; écart interquartile ${Q3 - Q1}.`,
    };
  } });

exo({ id: 'l2-proba-tableau', matiere: 'maths', niveaux: ['2nde'], chapitre: 'Probabilités', titre: 'La cantine du lycée',
  gen() {
    const fd = rnd(80, 180); const fe = rnd(30, 90); const gd = rnd(70, 170); const ge = rnd(30, 100);
    const N = fd + fe + gd + ge; const F = fd + fe; const D = fd + gd;
    return {
      contexte: `Dans un lycée, on répartit les élèves selon qu’ils sont demi-pensionnaires (D) ou externes, filles (F) ou garçons :<br>• filles demi-pensionnaires : ${fd} ; filles externes : ${fe} ;<br>• garçons demi-pensionnaires : ${gd} ; garçons externes : ${ge}.<br>On choisit un élève au hasard.`,
      question: 'Calculer P(F), P(D), P(F ∩ D) et P(F ∪ D).',
      etapes: [
        { q: 'Construire le tableau à double entrée avec les totaux.', r: `Filles : ${F} ; garçons : ${gd + ge} ; demi-pensionnaires : ${D} ; externes : ${fe + ge} ; total : ${N}` },
        { q: 'P(F) ?', r: `${F} ÷ ${N} ≈ ${fr(F / N, 3)}` },
        { q: 'P(D) ?', r: `${D} ÷ ${N} ≈ ${fr(D / N, 3)}` },
        { q: 'P(F ∩ D) ? Que représente cet événement ?', r: `Fille ET demi-pensionnaire : ${fd} ÷ ${N} ≈ ${fr(fd / N, 3)}` },
        { q: 'P(F ∪ D) ?', r: `P(F) + P(D) − P(F ∩ D) = (${F} + ${D} − ${fd}) ÷ ${N} = ${F + D - fd} ÷ ${N} ≈ ${fr((F + D - fd) / N, 3)}` },
      ],
      reponse: `P(F) ≈ ${fr(F / N, 3)} ; P(D) ≈ ${fr(D / N, 3)} ; P(F ∩ D) ≈ ${fr(fd / N, 3)} ; P(F ∪ D) ≈ ${fr((F + D - fd) / N, 3)}.`,
    };
  } });

exo({ id: 'l2-evolution-soldes', matiere: 'maths', niveaux: ['2nde', '1re'], chapitre: 'Évolutions en pourcentage', titre: 'Les soldes et le retour au prix',
  gen() {
    const prix = pick([49, 60, 79, 89, 120, 149]); const t = pick([20, 25, 30, 40, 50]); const t2 = pick([10, 15, 20]);
    const CM = 1 - t / 100; const p1 = prix * CM; const p2 = p1 * (1 - t2 / 100); const CMg = CM * (1 - t2 / 100);
    const rec = (1 / CM - 1) * 100;
    return {
      contexte: `Un manteau coûte ${eur(prix)}. Pendant les soldes, son prix baisse de ${t} %. En fin de soldes, il subit une deuxième démarque de ${t2} %.`,
      question: 'Quel est le prix final et le pourcentage de baisse global ? Après une seule baisse de ' + t + ' %, quel pourcentage de hausse faudrait-il pour revenir au prix initial ?',
      etapes: [
        { q: `Coefficient multiplicateur d’une baisse de ${t} % ?`, r: `1 − ${t}/100 = ${fr(CM)}` },
        { q: 'Prix après la première baisse ?', r: `${fr(prix)} × ${fr(CM)} = ${eur(p1)}` },
        { q: 'Prix après la deuxième baisse ?', r: `${fr(p1)} × ${fr(1 - t2 / 100)} = ${eur(p2)}` },
        { q: 'Coefficient global et taux global ?', r: `${fr(CM)} × ${fr(1 - t2 / 100)} = ${fr(CMg, 4)}, soit une baisse de ${fr((1 - CMg) * 100)} % (et non ${t + t2} %).` },
        { q: 'Coefficient de l’évolution réciproque de la première baisse ?', r: `1 ÷ ${fr(CM)} ≈ ${fr(1 / CM, 4)}` },
        { q: 'Taux de hausse correspondant ?', r: `≈ +${fr(rec, 1)} %` },
      ],
      reponse: `Prix final ${eur(p2)} (baisse globale de ${fr((1 - CMg) * 100)} %) ; il faudrait une hausse d’environ ${fr(rec, 1)} %.`,
    };
  } });

exo({ id: 'l2-inequation-signes', matiere: 'maths', niveaux: ['2nde'], chapitre: 'Inéquations', titre: 'Le tableau de signes',
  gen() {
    let r1, r2; do { r1 = rnd(-6, 5); r2 = rnd(-5, 6); } while (r1 >= r2);
    const a = pick([1, 2, -1, 3]); const c = pick([1, -1, -2, 2]);
    const f1 = aff(a, -a * r1); const f2 = aff(c, -c * r2);
    const ac = a * c; const sol = ac > 0 ? `]−∞ ; ${r1}] ∪ [${r2} ; +∞[` : `[${r1} ; ${r2}]`;
    const sg = (p) => (p > 0 ? '+' : '−');
    return {
      contexte: `On veut résoudre l’inéquation (${f1})(${f2}) ≥ 0.`,
      question: 'Résoudre cette inéquation à l’aide d’un tableau de signes.',
      etapes: [
        { q: `Quand ${f1} s’annule-t-il ? Quel est son signe ?`, r: `${f1} = 0 pour x = ${r1} ; coefficient de x ${a > 0 ? 'positif' : 'négatif'} : signe ${sg(-a)} avant ${r1}, ${sg(a)} après.` },
        { q: `Même question pour ${f2}.`, r: `${f2} = 0 pour x = ${r2} ; signe ${sg(-c)} avant ${r2}, ${sg(c)} après.` },
        { q: 'Signe du produit sur chaque intervalle (règle des signes).', r: `]−∞ ; ${r1}[ : ${sg(ac)} ; ]${r1} ; ${r2}[ : ${sg(-ac)} ; ]${r2} ; +∞[ : ${sg(ac)}` },
        { q: 'Conclure (attention : ≥ 0, on garde les valeurs qui annulent).', r: `S = ${sol}` },
      ],
      reponse: `S = ${sol}`,
    };
  } });

exo({ id: 'l2-litteral-cadre', matiere: 'maths', niveaux: ['2nde', '3e'], chapitre: 'Calcul littéral', titre: 'Le cadre photo',
  gen() {
    const b = pick([2, 3, 4, 5]); const x = rnd(10, 30); const A = 4 * b * x + 4 * b * b;
    return {
      contexte: `Une photo carrée de côté x cm est entourée d’un cadre de ${b} cm de large tout autour. Le cadre seul (sans la photo) a une aire de ${A} cm².`,
      question: 'Quel est le côté de la photo ?',
      etapes: [
        { q: 'Quel est le côté du grand carré (photo + cadre) ?', r: `x + ${2 * b}` },
        { q: 'Exprimer l’aire du cadre.', r: `(x + ${2 * b})² − x²` },
        { q: 'Développer et réduire.', r: `x² + ${4 * b}x + ${4 * b * b} − x² = ${4 * b}x + ${4 * b * b}` },
        { q: 'Factoriser autrement avec a² − b² pour vérifier.', r: `(x + ${2 * b} − x)(x + ${2 * b} + x) = ${2 * b}(2x + ${2 * b}) = ${4 * b}x + ${4 * b * b} ✓` },
        { q: 'Résoudre l’équation.', r: `${4 * b}x + ${4 * b * b} = ${A} donc x = (${A} − ${4 * b * b}) ÷ ${4 * b} = ${x}` },
      ],
      reponse: `La photo mesure ${x} cm de côté.`,
    };
  } });

// ---------- 1re ----------
exo({ id: 'l1-second-benefice', matiere: 'maths', niveaux: ['1re', '1re-STI2D'], chapitre: 'Second degré', titre: 'Le bénéfice de l’atelier',
  gen() {
    let r1, r2; do { r1 = rnd(1, 4); r2 = rnd(6, 12); } while ((r1 + r2) % 2);
    const a = pick([1, 2, 3]); const b = a * (r1 + r2); const c = a * r1 * r2; const xm = (r1 + r2) / 2; const Bm = a * (xm - r1) * (r2 - xm);
    const B = poly([-a, b, -c]);
    return {
      contexte: `Un atelier fabrique entre 0 et 15 centaines de lampes par mois. Le bénéfice, en milliers d’euros, pour x centaines de lampes est B(x) = ${B}.`,
      question: 'Pour quelles productions l’atelier est-il rentable ? Quelle production donne le bénéfice maximal ?',
      etapes: [
        { q: 'Calculer le discriminant.', r: `Δ = ${b}² − 4 × ${par(-a)} × ${par(-c)} = ${b * b - 4 * a * c}` },
        { q: 'Calculer les racines.', r: `x₁ = ${r1} et x₂ = ${r2}` },
        { q: 'Factoriser B(x).', r: `B(x) = ${a === 1 ? '−' : '−' + a}(x − ${r1})(x − ${r2})` },
        { q: 'Signe de B(x) (signe de a à l’extérieur des racines).', r: `B(x) > 0 sur ]${r1} ; ${r2}[` },
        { q: 'Abscisse du sommet ?', r: `α = −b ÷ (2a) = ${b} ÷ ${2 * a} = ${fr(xm)}` },
        { q: 'Bénéfice maximal ?', r: `B(${fr(xm)}) = ${fr(Bm)} milliers d’euros` },
      ],
      reponse: `Rentable entre ${r1 * 100} et ${r2 * 100} lampes ; maximum ${fr(Bm * 1000)} € pour ${fr(xm * 100)} lampes.`,
    };
  } });

exo({ id: 'l1-second-ballon', matiere: 'maths', niveaux: ['1re'], chapitre: 'Second degré', titre: 'Le tir au panier',
  gen() {
    const v = pick([8, 9, 10, 11, 12]); const h0 = pick([1.8, 2, 2.2]);
    const tm = v / 10; const hm = -5 * tm * tm + v * tm + h0; const D = v * v + 20 * h0; const tf = (v + Math.sqrt(D)) / 10;
    return {
      contexte: `Un ballon lancé vers le haut a pour hauteur (en m) h(t) = −5t² + ${v}t + ${fr(h0)}, où t est le temps en secondes.`,
      question: 'Quelle hauteur maximale atteint le ballon ? Au bout de combien de temps touche-t-il le sol ?',
      etapes: [
        { q: 'De quel type de fonction s’agit-il ? Que dire du sens de la parabole ?', r: 'Polynôme du second degré avec a = −5 &lt; 0 : parabole tournée vers le bas, il y a un maximum.' },
        { q: 'Instant du maximum ?', r: `t = −b ÷ (2a) = ${v} ÷ 10 = ${fr(tm)} s` },
        { q: 'Hauteur maximale ?', r: `h(${fr(tm)}) = ${fr(hm, 2)} m` },
        { q: 'Résoudre h(t) = 0 : discriminant ?', r: `Δ = ${v}² + 4 × 5 × ${fr(h0)} = ${fr(D)}` },
        { q: 'Racine positive ?', r: `t = (−${v} − √${fr(D)}) ÷ (−10) ≈ ${fr(tf, 2)} s` },
      ],
      reponse: `Hauteur maximale ≈ ${fr(hm, 2)} m ; le ballon touche le sol au bout d’environ ${fr(tf, 2)} s.`,
    };
  } });

exo({ id: 'l1-suite-lac', matiere: 'maths', niveaux: ['1re', 'Tle'], chapitre: 'Suites', titre: 'Les poissons du lac',
  gen() {
    const q = pick([0.8, 0.9]); const a = pick([100, 150, 200]); const L = a / (1 - q); const u0 = Math.round(L * pick([0.3, 0.4, 0.5]));
    const u = (n) => L + (u0 - L) * q ** n; const seuil = Math.round(L * 0.9);
    let n = 0; while (u(n) < seuil) n++;
    const pq = Math.round((1 - q) * 100);
    return {
      contexte: `Un lac compte ${u0} poissons. Chaque année, ${pq} % des poissons disparaissent (pêche, prédateurs) et on en réintroduit ${a}. On note u<sub>n</sub> le nombre de poissons après n années ; u<sub>0</sub> = ${u0}.`,
      question: `Exprimer u<sub>n</sub> en fonction de n. À partir de combien d’années le lac comptera-t-il plus de ${fr(seuil)} poissons ?`,
      etapes: [
        { q: 'Justifier que u<sub>n+1</sub> = ' + fr(q) + 'u<sub>n</sub> + ' + a + '.', r: `Perdre ${pq} % revient à multiplier par ${fr(q)}, puis on ajoute ${a}.` },
        { q: 'Calculer u<sub>1</sub> et u<sub>2</sub>.', r: `u<sub>1</sub> = ${fr(u(1))} ; u<sub>2</sub> = ${fr(u(2))}` },
        { q: `On pose v<sub>n</sub> = u<sub>n</sub> − ${fr(L)}. Montrer que (v<sub>n</sub>) est géométrique.`, r: `v<sub>n+1</sub> = ${fr(q)}u<sub>n</sub> + ${a} − ${fr(L)} = ${fr(q)}(u<sub>n</sub> − ${fr(L)}) = ${fr(q)}v<sub>n</sub> : raison ${fr(q)}.` },
        { q: 'Exprimer v<sub>n</sub> puis u<sub>n</sub>.', r: `v<sub>0</sub> = ${fr(u0 - L)} donc u<sub>n</sub> = ${fr(L)} − ${fr(L - u0)} × ${fr(q)}<sup>n</sup>` },
        { q: `Trouver le premier n tel que u<sub>n</sub> > ${fr(seuil)} (calculatrice ou tableau).`, r: `u<sub>${n - 1}</sub> ≈ ${fr(u(n - 1), 1)} et u<sub>${n}</sub> ≈ ${fr(u(n), 1)} : n = ${n}` },
        { q: 'Vers quelle valeur le nombre de poissons se stabilise-t-il ?', r: `${fr(L)} poissons (car ${fr(q)}<sup>n</sup> tend vers 0).` },
      ],
      reponse: `u<sub>n</sub> = ${fr(L)} − ${fr(L - u0)} × ${fr(q)}<sup>n</sup> ; plus de ${fr(seuil)} poissons à partir de ${n} ans.`,
    };
  } });

exo({ id: 'l1-derivation-boite', matiere: 'maths', niveaux: ['1re', '1re-STI2D'], chapitre: 'Dérivation', titre: 'La boîte sans couvercle',
  gen() {
    const c = pick([12, 18, 24, 30, 36]); const xm = c / 6; const Vm = xm * (c - 2 * xm) ** 2;
    return {
      contexte: `Dans une plaque carrée de carton de ${c} cm de côté, on découpe un carré de côté x cm à chaque coin, puis on relève les bords pour former une boîte sans couvercle.`,
      question: 'Quelle valeur de x donne la boîte de plus grand volume ? Quel est ce volume ?',
      etapes: [
        { q: 'Dans quel intervalle x varie-t-il ?', r: `[0 ; ${c / 2}]` },
        { q: 'Exprimer le volume V(x).', r: `V(x) = x(${c} − 2x)²` },
        { q: 'Développer V(x).', r: `V(x) = 4x³ − ${4 * c}x² + ${c * c}x` },
        { q: 'Calculer V′(x).', r: `V′(x) = 12x² − ${8 * c}x + ${c * c}` },
        { q: 'Résoudre V′(x) = 0.', r: `Δ = ${(8 * c) ** 2 - 48 * c * c} ; x = ${fr(c / 6)} ou x = ${fr(c / 2)}` },
        { q: 'Dresser le tableau de variations sur [0 ; ' + c / 2 + '].', r: `V croissante sur [0 ; ${fr(xm)}], décroissante sur [${fr(xm)} ; ${c / 2}]` },
        { q: 'Volume maximal ?', r: `V(${fr(xm)}) = ${fr(xm)} × ${fr(c - 2 * xm)}² = ${fr(Vm)} cm³` },
      ],
      reponse: `x = ${fr(xm)} cm ; volume maximal ${fr(Vm)} cm³.`,
    };
  } });

exo({ id: 'l1-expo-etude', matiere: 'maths', niveaux: ['1re'], chapitre: 'Fonction exponentielle', titre: 'Étudier (x + a)eˣ',
  gen() {
    const a = pick([-3, -2, 0, 1, 2, 3]); const k = -a - 1;
    const f = a === 0 ? 'xe<sup>x</sup>' : `(${aff(1, a)})e<sup>x</sup>`;
    return {
      contexte: `On considère la fonction f définie sur ℝ par f(x) = ${f}.`,
      question: 'Étudier les variations de f et donner son minimum.',
      etapes: [
        { q: 'Rappeler la dérivée d’un produit u × v.', r: 'u′v + uv′' },
        { q: 'Calculer f′(x).', r: `f′(x) = 1 × e<sup>x</sup> + (${aff(1, a)})e<sup>x</sup> = (${aff(1, a + 1)})e<sup>x</sup>` },
        { q: 'Étudier le signe de f′(x).', r: `e<sup>x</sup> > 0, donc f′(x) a le signe de ${aff(1, a + 1)} : négatif avant ${k}, positif après.` },
        { q: 'Variations de f ?', r: `f décroissante sur ]−∞ ; ${k}], croissante sur [${k} ; +∞[` },
        { q: 'Minimum ?', r: `f(${k}) = (${par(k)}${terme(a)})e<sup>${k}</sup> = ${coefE(-1, k)} ≈ ${fr(-Math.exp(k), 3)}` },
      ],
      reponse: `Minimum en x = ${k} : f(${k}) = ${coefE(-1, k)} ≈ ${fr(-Math.exp(k), 3)}.`,
    };
  } });

exo({ id: 'l1-trigo-roue', matiere: 'maths', niveaux: ['1re'], chapitre: 'Trigonométrie (cercle)', titre: 'La grande roue',
  gen() {
    const ang = pick([['π/6', 30, '1/2', '√3/2'], ['π/4', 45, '√2/2', '√2/2'], ['π/3', 60, '√3/2', '1/2'], ['2π/3', 120, '√3/2', '−1/2'], ['3π/4', 135, '√2/2', '−√2/2'], ['5π/6', 150, '1/2', '−√3/2'], ['−π/6', -30, '−1/2', '√3/2'], ['−π/3', -60, '−√3/2', '1/2'], ['−π/4', -45, '−√2/2', '√2/2']]);
    const [nom, d, sinT, cosT] = ang; const R = pick([10, 12, 16, 20]); const H = R + pick([2, 3, 4]);
    const h = H + R * Math.sin(rad(d)); const x = R * Math.cos(rad(d));
    return {
      contexte: `Une grande roue a un rayon de ${R} m ; son centre est à ${H} m du sol. Une nacelle est repérée par l’angle θ = ${nom} rad, mesuré depuis le rayon horizontal de droite, dans le sens inverse des aiguilles d’une montre.`,
      question: 'À quelle hauteur se trouve la nacelle ? À quelle distance horizontale de l’axe de la roue ?',
      etapes: [
        { q: `Convertir ${nom} rad en degrés.`, r: `${nom} rad = ${d}°` },
        { q: `Donner cos(${nom}) et sin(${nom}) (valeurs exactes).`, r: `cos = ${cosT} ; sin = ${sinT}` },
        { q: 'Coordonnées de la nacelle dans un repère centré sur l’axe ?', r: `(R cos θ ; R sin θ) = (${fr(x, 2)} ; ${fr(R * Math.sin(rad(d)), 2)})` },
        { q: 'Hauteur de la nacelle ?', r: `${H} + ${R} × sin(${nom}) ≈ ${fr(h, 2)} m` },
        { q: 'Distance horizontale à l’axe ?', r: `|${R} × cos(${nom})| ≈ ${fr(Math.abs(x), 2)} m, ${x >= 0 ? 'à droite' : 'à gauche'} de l’axe` },
      ],
      reponse: `Hauteur ≈ ${fr(h, 2)} m ; distance horizontale ≈ ${fr(Math.abs(x), 2)} m.`,
    };
  } });

exo({ id: 'l1-alkashi', matiere: 'maths', niveaux: ['1re', '1re-STI2D'], chapitre: 'Produit scalaire', titre: 'Le terrain triangulaire',
  gen() {
    const b = rnd(30, 80); const c = rnd(30, 80); const [a, cosTxt] = pick([[60, '1/2'], [120, '−1/2'], [45, '√2/2'], [135, '−√2/2']]);
    const BC2 = b * b + c * c - 2 * b * c * Math.cos(rad(a)); const BC = Math.sqrt(BC2); const P = b + c + BC;
    return {
      contexte: `Un terrain a la forme d’un triangle ABC avec AB = ${c} m, AC = ${b} m et un angle en A de ${a}°. On veut le clôturer entièrement.`,
      question: 'Quelle longueur de clôture faut-il ?',
      etapes: [
        { q: 'Énoncer la formule d’Al-Kashi.', r: 'BC² = AB² + AC² − 2 × AB × AC × cos(Â)' },
        { q: `Valeur exacte de cos(${a}°) ?`, r: cosTxt },
        { q: 'Calculer BC².', r: `${c}² + ${b}² − 2 × ${c} × ${b} × cos(${a}°) ≈ ${fr(BC2, 1)}` },
        { q: 'Calculer BC.', r: `BC ≈ ${fr(BC, 1)} m` },
        { q: 'Longueur de clôture ?', r: `${c} + ${b} + ${fr(BC, 1)} ≈ ${fr(P, 1)} m` },
      ],
      reponse: `BC ≈ ${fr(BC, 1)} m ; clôture ≈ ${fr(P, 1)} m.`,
    };
  } });

exo({ id: 'l1-proba-machines', matiere: 'maths', niveaux: ['1re', 'Tle', '1re-STI2D'], chapitre: 'Probabilités conditionnelles', titre: 'Les deux machines',
  gen() {
    const pA = pick([0.6, 0.65, 0.7, 0.75]); const dA = pick([0.02, 0.03, 0.04]); const dB = pick([0.05, 0.06, 0.08]);
    const pD = pA * dA + (1 - pA) * dB; const pAD = (pA * dA) / pD;
    return {
      contexte: `Une usine fabrique des pièces sur deux machines : la machine A produit ${fr(pA * 100)} % des pièces, la machine B le reste. ${fr(dA * 100)} % des pièces de A sont défectueuses, contre ${fr(dB * 100)} % pour B. On prend une pièce au hasard.`,
      question: 'Quelle est la probabilité que la pièce soit défectueuse ? Sachant qu’elle est défectueuse, quelle est la probabilité qu’elle vienne de A ?',
      etapes: [
        { q: 'Construire l’arbre pondéré.', r: `P(A) = ${fr(pA)} ; P(B) = ${fr(1 - pA)} ; P<sub>A</sub>(D) = ${fr(dA)} ; P<sub>B</sub>(D) = ${fr(dB)}` },
        { q: 'Calculer P(A ∩ D).', r: `${fr(pA)} × ${fr(dA)} = ${fr(pA * dA, 4)}` },
        { q: 'Calculer P(B ∩ D).', r: `${fr(1 - pA)} × ${fr(dB)} = ${fr((1 - pA) * dB, 4)}` },
        { q: 'En déduire P(D) (probabilités totales).', r: `${fr(pA * dA, 4)} + ${fr((1 - pA) * dB, 4)} = ${fr(pD, 4)}` },
        { q: 'Calculer P<sub>D</sub>(A).', r: `P(A ∩ D) ÷ P(D) = ${fr(pA * dA, 4)} ÷ ${fr(pD, 4)} ≈ ${fr(pAD, 3)}` },
      ],
      reponse: `P(D) = ${fr(pD, 4)} ; P<sub>D</sub>(A) ≈ ${fr(pAD, 3)}.`,
    };
  } });

exo({ id: 'l1-va-roue', matiere: 'maths', niveaux: ['1re'], chapitre: 'Variables aléatoires', titre: 'La roue de la fête foraine',
  gen() {
    const N = pick([8, 10, 12]); const k1 = 1; const k2 = rnd(2, 3); const k0 = N - k1 - k2;
    const mise = pick([2, 3, 5]); const g1 = mise * pick([4, 5, 6]); const g2 = mise * pick([1.5, 2]);
    const E = (k1 * (g1 - mise) + k2 * (g2 - mise) + k0 * -mise) / N; const Eg = (k1 * g1 + k2 * g2) / N;
    return {
      contexte: `À la fête foraine, une roue équilibrée a ${N} secteurs identiques. On mise ${mise} €. Si l’aiguille s’arrête sur le secteur rouge (1 secteur), on reçoit ${fr(g1)} € ; sur un secteur bleu (${k2} secteurs), on reçoit ${fr(g2)} € ; sinon on ne reçoit rien. On note X le gain net (ce qu’on reçoit moins la mise).`,
      question: 'Donner la loi de X et son espérance. Le jeu est-il favorable au joueur ? Quelle mise rendrait le jeu équitable ?',
      etapes: [
        { q: 'Quelles valeurs X peut-il prendre ?', r: `${fr(g1 - mise)} ; ${fr(g2 - mise)} ; ${-mise}` },
        { q: 'Donner la loi de X.', r: `P(X = ${fr(g1 - mise)}) = ${fracTxt(k1, N)} ; P(X = ${fr(g2 - mise)}) = ${fracTxt(k2, N)} ; P(X = ${-mise}) = ${fracTxt(k0, N)}` },
        { q: 'Calculer E(X).', r: `E(X) = ${fr(E, 3)} €` },
        { q: 'Interpréter.', r: E < 0 ? `En moyenne, le joueur perd ${fr(-E, 2)} € par partie : le jeu est défavorable.` : E > 0 ? `En moyenne, le joueur gagne ${fr(E, 2)} € : le jeu est favorable.` : 'Le jeu est équitable.' },
        { q: 'Quelle mise m rendrait le jeu équitable ?', r: `Il faut que la mise soit égale au gain moyen reçu : m = ${fr(Eg, 2)} €` },
      ],
      reponse: `E(X) ≈ ${fr(E, 2)} € ; mise équitable : ${fr(Eg, 2)} €.`,
    };
  } });

// ---------- Terminale ----------
exo({ id: 'lt-limites-rationnelle', matiere: 'maths', niveaux: ['Tle'], chapitre: 'Limites et continuité', titre: 'Asymptotes d’une fonction',
  gen() {
    let a, b, c; do { a = nz(-4, 4); b = rnd(-6, 6); c = nz(-4, 4); } while (a * c + b === 0);
    const num = aff(a, b); const k = a * c + b;
    const dr = k > 0 ? '+∞' : '−∞'; const ga = k > 0 ? '−∞' : '+∞';
    return {
      contexte: `Soit f définie sur ℝ \\ {${c}} par f(x) = (${num}) ÷ (${aff(1, -c)}).`,
      question: 'Étudier les limites de f aux bornes de son ensemble de définition et en déduire les asymptotes.',
      etapes: [
        { q: 'Limite en +∞ et −∞ (factoriser par x).', r: `f(x) = (${a}${b ? ' + ' + par(b) + '/x' : ''}) ÷ (1 − ${par(c)}/x) → ${a}` },
        { q: 'Quelle asymptote en déduire ?', r: `La droite y = ${a} est asymptote horizontale en ±∞.` },
        { q: `Limite du numérateur quand x → ${c} ?`, r: `${a} × ${par(c)}${terme(b)} = ${k}` },
        { q: `Signe du dénominateur à droite et à gauche de ${c} ?`, r: `${aff(1, -c)} > 0 si x > ${c} ; &lt; 0 si x &lt; ${c}` },
        { q: `Limites en ${c}.`, r: `lim (x → ${c}⁺) f(x) = ${dr} ; lim (x → ${c}⁻) f(x) = ${ga}` },
        { q: 'Asymptote verticale ?', r: `La droite x = ${c}.` },
      ],
      reponse: `Asymptotes : y = ${a} (horizontale) et x = ${c} (verticale) ; limites en ${c} : ${ga} à gauche, ${dr} à droite.`,
    };
  } });

exo({ id: 'lt-tvi', matiere: 'maths', niveaux: ['Tle'], chapitre: 'Limites et continuité', titre: 'Une équation sans formule',
  gen() {
    let a, b; do { a = rnd(1, 4); b = rnd(3, 30); } while ([1, 2, 3].some((m) => m ** 3 + a * m === b));
    const g = (x) => x ** 3 + a * x - b;
    let lo = 0, hi = 1; while (g(hi) < 0) { lo = hi; hi++; }
    const n = lo; let l = lo, h = hi; for (let i = 0; i < 40; i++) { const m = (l + h) / 2; if (g(m) < 0) l = m; else h = m; }
    const al = Math.floor(l * 100) / 100;
    return {
      contexte: `On considère l’équation x³ + ${a === 1 ? '' : a}x − ${b} = 0 et la fonction g(x) = x³ + ${a === 1 ? '' : a}x − ${b}.`,
      question: 'Montrer que l’équation a une unique solution α dans ℝ et en donner un encadrement à 10<sup>−2</sup> près.',
      etapes: [
        { q: 'Calculer g′(x) et étudier son signe.', r: `g′(x) = 3x² + ${a} > 0 : g est strictement croissante sur ℝ.` },
        { q: 'Limites de g en −∞ et +∞ ?', r: '−∞ et +∞' },
        { q: 'Conclure avec le théorème des valeurs intermédiaires.', r: 'g est continue, strictement croissante, et passe de −∞ à +∞ : l’équation g(x) = 0 a une unique solution α.' },
        { q: 'Encadrer α entre deux entiers.', r: `g(${n}) = ${g(n)} &lt; 0 et g(${n + 1}) = ${g(n + 1)} > 0, donc ${n} &lt; α &lt; ${n + 1}` },
        { q: 'Affiner à 10<sup>−2</sup> près (calculatrice).', r: `g(${fr(al)}) ≈ ${fr(g(al), 3)} &lt; 0 et g(${fr(al + 0.01)}) ≈ ${fr(g(al + 0.01), 3)} > 0, donc ${fr(al)} &lt; α &lt; ${fr(al + 0.01)}` },
      ],
      reponse: `Unique solution α, avec ${fr(al)} &lt; α &lt; ${fr(al + 0.01)}.`,
    };
  } });

exo({ id: 'lt-ln-voiture', matiere: 'maths', niveaux: ['Tle', 'Tle-STI2D'], chapitre: 'Fonction logarithme', titre: 'La cote de la voiture',
  gen() {
    const P = pick([15000, 18000, 22000, 25000, 30000]); const t = pick([12, 15, 18, 20]); const s = pick([50, 40, 30]);
    const q = 1 - t / 100; const x = Math.log(s / 100) / Math.log(q); const n = Math.ceil(x);
    return {
      contexte: `Une voiture neuve coûte ${fr(P)} €. Sa valeur baisse de ${t} % chaque année. On note V<sub>n</sub> sa valeur après n années.`,
      question: `Au bout de combien d’années vaudra-t-elle moins de ${s} % de son prix neuf ?`,
      etapes: [
        { q: 'Exprimer V<sub>n</sub> en fonction de n.', r: `V<sub>n</sub> = ${fr(P)} × ${fr(q)}<sup>n</sup>` },
        { q: 'Écrire l’inéquation à résoudre.', r: `${fr(P)} × ${fr(q)}<sup>n</sup> &lt; ${fr((P * s) / 100)}, soit ${fr(q)}<sup>n</sup> &lt; ${fr(s / 100)}` },
        { q: 'Appliquer ln (fonction croissante).', r: `n × ln(${fr(q)}) &lt; ln(${fr(s / 100)})` },
        { q: `Attention au signe de ln(${fr(q)}) : résoudre.`, r: `ln(${fr(q)}) &lt; 0, donc on change le sens : n > ln(${fr(s / 100)}) ÷ ln(${fr(q)}) ≈ ${fr(x, 2)}` },
        { q: 'Conclure.', r: `Au bout de ${n} ans (V<sub>${n}</sub> ≈ ${eur(P * q ** n)}).` },
      ],
      reponse: `Au bout de ${n} ans.`,
    };
  } });

exo({ id: 'lt-ln-equation', matiere: 'maths', niveaux: ['Tle'], chapitre: 'Fonction logarithme', titre: 'Équation avec ln',
  gen() {
    const a = rnd(1, 6); const b = rnd(1, 6); const x = a + b; const k = pick([1, 2, 3]);
    return {
      contexte: `On veut résoudre : (1) ln(2x − ${a}) = ln(x + ${b}) ; (2) ln(x) ≤ ${k}.`,
      question: 'Résoudre ces deux problèmes.',
      etapes: [
        { q: '(1) Conditions d’existence ?', r: `2x − ${a} > 0 et x + ${b} > 0, soit x > ${fr(a / 2)}` },
        { q: '(1) Résoudre (ln est strictement croissante).', r: `2x − ${a} = x + ${b} donc x = ${x}` },
        { q: '(1) Vérifier la condition.', r: `${x} > ${fr(a / 2)} ✓ : S = {${x}}` },
        { q: '(2) Condition d’existence ?', r: 'x > 0' },
        { q: '(2) Résoudre (exp est croissante).', r: `x ≤ e<sup>${k}</sup> ≈ ${fr(Math.exp(k), 2)} : S = ]0 ; e<sup>${k}</sup>]` },
      ],
      reponse: `(1) S = {${x}} ; (2) S = ]0 ; e<sup>${k}</sup>].`,
    };
  } });

exo({ id: 'lt-integrale-debit', matiere: 'maths', niveaux: ['Tle', 'Tle-STI2D'], chapitre: 'Intégrales', titre: 'Le remplissage de la cuve',
  gen() {
    const p = pick([6, 12, 18]); const V = p ** 3 / 6; const m = p * p / 6;
    return {
      contexte: `Le débit d’un robinet (en L/min) pendant le remplissage d’une cuve est d(t) = −t² + ${p}t, pour t ∈ [0 ; ${p}] minutes.`,
      question: 'Quel volume d’eau a été versé ? Quel est le débit moyen ?',
      etapes: [
        { q: 'Que représente ∫ d(t) dt sur [0 ; ' + p + '] ?', r: 'Le volume total versé, en litres.' },
        { q: 'Déterminer une primitive D de d.', r: `D(t) = −t³/3 + ${p / 2}t²` },
        { q: 'Calculer l’intégrale.', r: `D(${p}) − D(0) = −${fr(p ** 3 / 3)} + ${fr((p / 2) * p * p)} = ${fr(V)} L` },
        { q: 'Débit moyen (valeur moyenne) ?', r: `${fr(V)} ÷ ${p} = ${fr(m)} L/min` },
        { q: 'Débit maximal ?', r: `En t = ${p / 2} : d(${p / 2}) = ${fr((p * p) / 4)} L/min` },
      ],
      reponse: `Volume ${fr(V)} L ; débit moyen ${fr(m)} L/min.`,
    };
  } });

exo({ id: 'lt-denombrement', matiere: 'maths', niveaux: ['Tle', 'Sup'], chapitre: 'Dénombrement', titre: 'Le bureau de l’association',
  gen() {
    const n = rnd(10, 20); const p = pick([3, 4]); const k = pick([3, 4]);
    const arr = n * (n - 1) * (n - 2);
    return {
      contexte: `Une association compte ${n} membres. Son cadenas a un code de ${k} chiffres.`,
      question: `1) Combien de codes possibles ? Avec des chiffres tous différents ? 2) Combien de façons d’élire un président, un trésorier et un secrétaire (3 personnes différentes) ? 3) Combien de façons de choisir un comité de ${p} membres ?`,
      etapes: [
        { q: 'Codes possibles (chiffres répétés autorisés) ?', r: `10<sup>${k}</sup> = ${fr(10 ** k)}` },
        { q: 'Codes à chiffres tous différents ?', r: `${Array.from({ length: k }, (_, i) => 10 - i).join(' × ')} = ${fr(Array.from({ length: k }, (_, i) => 10 - i).reduce((a, b) => a * b, 1))}` },
        { q: 'Bureau : l’ordre compte-t-il ? Calculer.', r: `Oui (rôles différents) : ${n} × ${n - 1} × ${n - 2} = ${fr(arr)}` },
        { q: 'Comité : l’ordre compte-t-il ? Calculer.', r: `Non : (${n} parmi ${p}) = ${fr(comb(n, p))}` },
      ],
      reponse: `${fr(10 ** k)} codes ; bureau : ${fr(arr)} ; comité : ${fr(comb(n, p))}.`,
    };
  } });

exo({ id: 'lt-binomiale-graines', matiere: 'maths', niveaux: ['Tle', 'Tle-STI2D'], chapitre: 'Loi binomiale', titre: 'Les graines du jardinier',
  gen() {
    const n = pick([10, 12, 15, 20]); const p = pick([0.7, 0.75, 0.8, 0.85, 0.9]); const k = n - 2;
    const P = (j) => comb(n, j) * p ** j * (1 - p) ** (n - j);
    let Pge = 0; for (let j = k; j <= n; j++) Pge += P(j);
    return {
      contexte: `Un sachet de graines de tomates indique un taux de germination de ${fr(p * 100)} %. Un jardinier sème ${n} graines ; on admet qu’elles germent indépendamment les unes des autres. On note X le nombre de graines qui germent.`,
      question: `Quelle est la loi de X ? Quelle est la probabilité que toutes germent ? qu’au moins ${k} germent ? Combien de plants peut-il espérer ?`,
      etapes: [
        { q: 'Justifier que X suit une loi binomiale.', r: `${n} épreuves identiques et indépendantes à deux issues (germe avec p = ${fr(p)}, ne germe pas) : X ~ B(${n} ; ${fr(p)}).` },
        { q: 'P(X = ' + n + ') ?', r: `${fr(p)}<sup>${n}</sup> ≈ ${fr(P(n), 4)}` },
        { q: `P(X = ${k}) ?`, r: `(${n} parmi ${k}) × ${fr(p)}<sup>${k}</sup> × ${fr(1 - p)}² = ${comb(n, k)} × … ≈ ${fr(P(k), 4)}` },
        { q: `P(X ≥ ${k}) ?`, r: `P(X = ${k}) + P(X = ${k + 1}) + P(X = ${n}) ≈ ${fr(Pge, 4)}` },
        { q: 'Espérance de X ? Interpréter.', r: `E(X) = ${n} × ${fr(p)} = ${fr(n * p)} : en moyenne, ${fr(n * p)} graines germent.` },
      ],
      reponse: `X ~ B(${n} ; ${fr(p)}) ; P(X = ${n}) ≈ ${fr(P(n), 4)} ; P(X ≥ ${k}) ≈ ${fr(Pge, 4)} ; E(X) = ${fr(n * p)}.`,
    };
  } });

exo({ id: 'lt-espace-cube', matiere: 'maths', niveaux: ['Tle', 'Sup'], chapitre: 'Géométrie dans l’espace', titre: 'Le cube et le plan BDE',
  gen() {
    const [nom, P] = pick([['G', [1, 1, 1]], ['C', [1, 1, 0]], ['H', [0, 1, 1]], ['F', [1, 0, 1]]]);
    const d = Math.abs(P[0] + P[1] + P[2] - 1) / Math.sqrt(3); const num = Math.abs(P[0] + P[1] + P[2] - 1);
    return {
      contexte: 'ABCDEFGH est un cube d’arête 1. On se place dans le repère (A ; AB, AD, AE) : B(1 ; 0 ; 0), D(0 ; 1 ; 0), E(0 ; 0 ; 1), C(1 ; 1 ; 0), F(1 ; 0 ; 1), G(1 ; 1 ; 1), H(0 ; 1 ; 1).',
      question: `Montrer que le vecteur n(1 ; 1 ; 1) est normal au plan (BDE), donner une équation de ce plan, puis calculer la distance du point ${nom} à ce plan.`,
      etapes: [
        { q: 'Coordonnées des vecteurs BD et BE.', r: 'BD(−1 ; 1 ; 0) et BE(−1 ; 0 ; 1)' },
        { q: 'Calculer n · BD et n · BE.', r: '−1 + 1 + 0 = 0 et −1 + 0 + 1 = 0' },
        { q: 'Conclure.', r: 'n est orthogonal à deux vecteurs non colinéaires du plan : il est normal à (BDE).' },
        { q: 'Équation du plan (passe par B).', r: 'x + y + z + d = 0 avec 1 + d = 0 : x + y + z − 1 = 0' },
        { q: `Distance de ${nom}(${P.join(' ; ')}) au plan.`, r: `|${P.join(' + ')} − 1| ÷ √3 = ${num}/√3 ≈ ${fr(d, 3)}` },
      ],
      reponse: `Plan (BDE) : x + y + z − 1 = 0 ; distance de ${nom} : ${num}/√3 ≈ ${fr(d, 3)}.`,
    };
  } });

exo({ id: 'lt-suite-rebonds', matiere: 'maths', niveaux: ['Tle'], chapitre: 'Suites', titre: 'Les rebonds de la balle',
  gen() {
    const h0 = pick([1, 1.5, 2, 3]); const q = pick([0.5, 0.6, 0.75, 0.8]); const seuil = 0.01;
    let n = 0; while (h0 * q ** n >= seuil) n++;
    const Dlim = h0 + (2 * h0 * q) / (1 - q);
    return {
      contexte: `On lâche une balle d’une hauteur de ${fr(h0)} m. À chaque rebond, elle remonte aux ${fr(q * 100)} % de la hauteur précédente. On note h<sub>n</sub> la hauteur atteinte après le n-ième rebond (h<sub>0</sub> = ${fr(h0)}).`,
      question: 'Après combien de rebonds la hauteur devient-elle inférieure à 1 cm ? Quelle distance totale la balle parcourt-elle (si elle rebondit indéfiniment) ?',
      etapes: [
        { q: 'Nature de la suite (h<sub>n</sub>) ?', r: `Géométrique de raison ${fr(q)} : h<sub>n</sub> = ${fr(h0)} × ${fr(q)}<sup>n</sup>` },
        { q: 'Limite de h<sub>n</sub> ?', r: `0, car 0 &lt; ${fr(q)} &lt; 1` },
        { q: 'Résoudre h<sub>n</sub> &lt; 0,01 avec ln.', r: `n > ln(0,01 ÷ ${fr(h0)}) ÷ ln(${fr(q)}) ≈ ${fr(Math.log(seuil / h0) / Math.log(q), 2)} donc n = ${n}` },
        { q: 'Exprimer la distance : descente initiale + montées et descentes.', r: `D = ${fr(h0)} + 2 × (h<sub>1</sub> + h<sub>2</sub> + …)` },
        { q: 'Limite de la somme géométrique h<sub>1</sub> + … + h<sub>n</sub> ?', r: `${fr(h0 * q, 3)} ÷ (1 − ${fr(q)}) = ${fr((h0 * q) / (1 - q), 3)}` },
        { q: 'Distance totale ?', r: `${fr(h0)} + 2 × ${fr((h0 * q) / (1 - q), 3)} = ${fr(Dlim, 3)} m` },
      ],
      reponse: `Moins de 1 cm après ${n} rebonds ; distance totale ${fr(Dlim, 3)} m.`,
    };
  } });
