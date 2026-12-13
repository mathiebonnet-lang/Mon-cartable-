// ================= MATHÉMATIQUES =================
// Chaque générateur renvoie : contexte, question (version ouverte), etapes [{q, r}] (version guidée), reponse

// ---------- 6e ----------
exo({ id: 'm-decimaux-courses', matiere: 'maths', niveaux: ['6e', '5e'], chapitre: 'Nombres décimaux', titre: 'Les courses',
  gen() {
    const p = prenom();
    const articles = shuffle([['baguettes', 1.1, 1.3], ['paquets de pâtes', 0.89, 1.49], ['bouteilles de lait', 0.95, 1.35], ['tablettes de chocolat', 1.75, 2.6], ['kilos de pommes', 1.9, 3.2], ['yaourts', 0.35, 0.6]]).slice(0, 3)
      .map(([nom, a, b]) => ({ nom, prix: Math.round((a + Math.random() * (b - a)) * 100) / 100, q: rnd(2, 6) }));
    const lignes = articles.map((a) => ({ ...a, tot: Math.round(a.prix * a.q * 100) / 100 }));
    const total = Math.round(lignes.reduce((s, l) => s + l.tot, 0) * 100) / 100;
    const billet = total < 20 ? 20 : total < 50 ? 50 : 100;
    const rendu = Math.round((billet - total) * 100) / 100;
    return {
      contexte: `${p} fait les courses. Voici sa liste :<ul>${lignes.map((l) => `<li>${l.q} ${l.nom} à ${eur(l.prix)} l'unité</li>`).join('')}</ul>${p} paie avec un billet de ${billet} €.`,
      question: `Combien la caissière doit-elle rendre à ${p} ?`,
      etapes: [
        ...lignes.map((l) => ({ q: `Calculer le prix des ${l.q} ${l.nom}.`, r: `${l.q} × ${fr(l.prix)} = ${eur(l.tot)}` })),
        { q: 'Calculer le montant total des courses.', r: lignes.map((l) => fr(l.tot)).join(' + ') + ' = ' + eur(total) },
        { q: 'Combien la caissière doit-elle rendre ?', r: `${billet} − ${fr(total)} = ${eur(rendu)}` },
      ],
      reponse: `On rend ${eur(rendu)} à ${p}.`,
    };
  } });

exo({ id: 'm-fraction-quantite', matiere: 'maths', niveaux: ['6e', '5e'], chapitre: 'Fractions', titre: "Fraction d'une quantité",
  gen() {
    const d1 = pick([3, 4, 5]); const n1 = rnd(1, d1 - 1);
    const d2 = pick([2, 3, 4]); const n2 = rnd(1, d2 - 1);
    const N = d1 * d2 * rnd(1, 3) * (pgcd(d1, d2) === 1 ? 1 : 2) * 2;
    const a = (N * n1) / d1; const reste = N - a; const b = (reste * n2) / d2; const c = reste - b;
    return {
      contexte: `Un collège organise une sortie pour ${N} élèves. ${fracTxt(n1, d1)} des élèves choisissent le musée. Parmi les autres, ${fracTxt(n2, d2)} choisissent le cinéma, et le reste va au parc.`,
      question: 'Combien d’élèves vont au parc ?',
      etapes: [
        { q: 'Combien d’élèves choisissent le musée ?', r: `${fracTxt(n1, d1)} × ${N} = ${N} ÷ ${d1} × ${n1} = ${a} élèves` },
        { q: 'Combien d’élèves ne vont pas au musée ?', r: `${N} − ${a} = ${reste} élèves` },
        { q: 'Combien d’élèves choisissent le cinéma ?', r: `${fracTxt(n2, d2)} × ${reste} = ${b} élèves` },
        { q: 'Combien d’élèves vont au parc ?', r: `${reste} − ${b} = ${c} élèves` },
        { q: 'Quelle fraction du nombre total d’élèves va au parc ? (simplifier)', r: `${fracTxt(c, N)} = ${frac(c, N)}` },
      ],
      reponse: `${c} élèves vont au parc, soit ${frac(c, N)} des élèves.`,
    };
  } });

exo({ id: 'm-perimetre-aire-jardin', matiere: 'maths', niveaux: ['6e', '5e'], chapitre: 'Périmètres et aires', titre: 'Le jardin à clôturer',
  gen() {
    const L = rnd(12, 30); const l = rnd(6, L - 3); const portail = pick([2, 3, 4]);
    const prixM = pick([4.5, 6, 7.5, 8, 12]); const sac = pick([25, 40, 50]); const prixSac = pick([15, 18, 22, 29]);
    const P = 2 * (L + l); const clot = P - portail; const cout = clot * prixM; const A = L * l; const nb = Math.ceil(A / sac);
    return {
      contexte: `Un jardin rectangulaire mesure ${L} m de long et ${l} m de large. On veut le clôturer en laissant un portail de ${portail} m. Le grillage coûte ${eur(prixM)} le mètre. On veut aussi semer du gazon sur tout le jardin : un sac permet de semer ${sac} m² et coûte ${eur(prixSac)}.`,
      question: 'Quel est le coût total des travaux (grillage + gazon) ?',
      etapes: [
        { q: 'Calculer le périmètre du jardin.', r: `P = 2 × (${L} + ${l}) = ${P} m` },
        { q: 'Quelle longueur de grillage faut-il acheter ?', r: `${P} − ${portail} = ${clot} m` },
        { q: 'Quel est le prix du grillage ?', r: `${clot} × ${fr(prixM)} = ${eur(cout)}` },
        { q: "Calculer l'aire du jardin.", r: `A = ${L} × ${l} = ${A} m²` },
        { q: 'Combien de sacs de gazon faut-il acheter ? (attention, on ne peut pas acheter un morceau de sac)', r: `${A} ÷ ${sac} ≈ ${fr(A / sac)} donc il faut ${nb} sacs.` },
        { q: 'Quel est le coût total ?', r: `${eur(cout)} + ${nb} × ${eur(prixSac)} = ${eur(cout + nb * prixSac)}` },
      ],
      reponse: `Le coût total est ${eur(cout + nb * prixSac)}.`,
    };
  } });

exo({ id: 'm-proportion-recette', matiere: 'maths', niveaux: ['6e', '5e', '4e'], chapitre: 'Proportionnalité', titre: 'La recette de crêpes',
  gen() {
    const p1 = pick([4, 6, 8]); const k = pick([1.5, 2, 2.5, 0.5, 3]); const p2 = p1 * k;
    const ing = [['farine', 'g', pick([200, 250, 300])], ['lait', 'cL', pick([40, 50, 60])], ['œufs', '', pick([2, 3, 4])], ['sucre', 'g', pick([30, 40, 50])]];
    const res = ing.map(([n, u, q]) => [n, u, q * k]);
    const tab = `<table class="tab"><tr><th>Ingrédient</th><th>Pour ${p1} personnes</th></tr>${ing.map(([n, u, q]) => `<tr><td>${n}</td><td>${q} ${u}</td></tr>`).join('')}</table>`;
    return {
      contexte: `Voici une recette de crêpes pour ${p1} personnes :${tab}On veut faire des crêpes pour ${fr(p2)} personnes.`,
      question: `Quelles quantités d'ingrédients faut-il pour ${fr(p2)} personnes ?`,
      etapes: [
        { q: `Par quel nombre faut-il multiplier ${p1} pour obtenir ${fr(p2)} ?`, r: `${fr(p2)} ÷ ${p1} = ${fr(k)}` },
        ...res.map(([n, u, q], i) => ({ q: `Quelle quantité de ${n} faut-il ?`, r: `${ing[i][2]} × ${fr(k)} = ${fr(q)} ${u}` })),
        { q: 'Combien faut-il de farine pour une seule personne ?', r: `${ing[0][2]} ÷ ${p1} = ${fr(ing[0][2] / p1)} g` },
      ],
      reponse: res.map(([n, u, q]) => `${fr(q)} ${u} de ${n}`).join(', ') + '.',
    };
  } });

exo({ id: 'm-cercle-disque', matiere: 'maths', niveaux: ['6e', '5e'], chapitre: 'Cercle et disque', titre: 'La table ronde',
  gen() {
    const d = pick([80, 90, 100, 110, 120, 140]); const r = d / 2; const debord = pick([10, 15, 20]);
    const R = r + debord; const P = 2 * Math.PI * r; const A = Math.PI * R * R;
    return {
      contexte: `Une table ronde a un diamètre de ${d} cm. On veut coller un ruban décoratif tout autour du plateau, et acheter une nappe ronde qui dépasse de ${debord} cm tout autour.`,
      question: 'Quelle longueur de ruban faut-il, et quelle est l’aire de la nappe ? (arrondir au cm près et au cm² près)',
      etapes: [
        { q: 'Quel est le rayon de la table ?', r: `${d} ÷ 2 = ${r} cm` },
        { q: 'Calculer la longueur du ruban (périmètre du plateau).', r: `2 × π × ${r} ≈ ${fr(P, 0)} cm` },
        { q: 'Quel est le rayon de la nappe ?', r: `${r} + ${debord} = ${R} cm` },
        { q: "Calculer l'aire de la nappe.", r: `π × ${R}² ≈ ${fr(A, 0)} cm²` },
        { q: 'Convertir cette aire en m².', r: `${fr(A, 0)} cm² ≈ ${fr(A / 10000, 2)} m²` },
      ],
      reponse: `Ruban ≈ ${fr(P, 0)} cm ; nappe ≈ ${fr(A, 0)} cm² (≈ ${fr(A / 10000, 2)} m²).`,
    };
  } });

// ---------- 5e ----------
exo({ id: 'm-priorites', matiere: 'maths', niveaux: ['5e', '4e'], chapitre: 'Priorités opératoires', titre: 'Calculs avec priorités',
  gen() {
    const a = rnd(2, 15), b = rnd(2, 9), c = rnd(2, 9);
    const d = rnd(2, 6), e = rnd(2, 9), f = rnd(1, 5);
    const g = rnd(2, 9), h = rnd(2, 6), k = rnd(2, 5);
    const A = a + b * c; const B = (a + b) * c; const C = d * (e + f) - b * f; const D = g * h * k - (g * h + k);
    const etapes = [
      { q: `Calculer A = ${a} + ${b} × ${c}`, r: `A = ${a} + ${b * c} = ${A} (la multiplication d'abord)` },
      { q: `Calculer B = (${a} + ${b}) × ${c}`, r: `B = ${a + b} × ${c} = ${B} (les parenthèses d'abord)` },
      { q: `Calculer C = ${d} × (${e} + ${f}) − ${b} × ${f}`, r: `C = ${d} × ${e + f} − ${b * f} = ${d * (e + f)} − ${b * f} = ${fr(C)}` },
      { q: `Calculer D = ${g} × ${h} × ${k} − (${g} × ${h} + ${k})`, r: `D = ${g * h * k} − (${g * h} + ${k}) = ${g * h * k} − ${g * h + k} = ${D}` },
    ];
    return {
      contexte: 'Effectuer les calculs suivants en détaillant les étapes.',
      question: `A = ${a} + ${b} × ${c} ; B = (${a} + ${b}) × ${c} ; C = ${d} × (${e} + ${f}) − ${b} × ${f} ; D = ${g} × ${h} × ${k} − (${g} × ${h} + ${k}).<br>Pourquoi A et B ne sont-ils pas égaux ?`,
      etapes: [...etapes, { q: 'Pourquoi A et B ne sont-ils pas égaux ?', r: 'Dans A on fait la multiplication en premier ; dans B, les parenthèses imposent de faire l’addition d’abord.' }],
      reponse: `A = ${A} ; B = ${B} ; C = ${fr(C)} ; D = ${D}.`,
    };
  } });

exo({ id: 'm-relatifs-temperatures', matiere: 'maths', niveaux: ['5e', '4e'], chapitre: 'Nombres relatifs', titre: 'Les températures',
  gen() {
    const ville = pick(['Moscou', 'Montréal', 'Oslo', 'Chamonix', 'Helsinki']);
    const t0 = rnd(-12, 3); const vars = [rnd(3, 9), -rnd(5, 14), rnd(2, 8), -rnd(1, 6)];
    const temps = [t0]; vars.forEach((v) => temps.push(temps[temps.length - 1] + v));
    const moments = ['6 h', '12 h', '18 h', 'minuit', '6 h le lendemain'];
    const max = Math.max(...temps), min = Math.min(...temps);
    const sv = (v) => (v > 0 ? `monte de ${v} °C` : `descend de ${-v} °C`);
    return {
      contexte: `À ${ville}, il fait ${fr(t0)} °C à 6 h. Ensuite, la température ${sv(vars[0])} jusqu'à 12 h, puis ${sv(vars[1])} jusqu'à 18 h, puis ${sv(vars[2])} jusqu'à minuit, et enfin ${sv(vars[3])} jusqu'à 6 h le lendemain.`,
      question: "Quelle température fait-il le lendemain à 6 h ? Quel a été l'écart entre la plus haute et la plus basse température ?",
      etapes: [
        ...vars.map((v, i) => ({ q: `Quelle température fait-il à ${moments[i + 1]} ?`, r: `${par(temps[i])} + ${par(v)} = ${fr(temps[i + 1])} °C` })),
        { q: 'Quelle a été la température la plus haute ? la plus basse ?', r: `La plus haute : ${fr(max)} °C ; la plus basse : ${fr(min)} °C` },
        { q: 'Calculer l’écart entre ces deux températures.', r: `${par(max)} − ${par(min)} = ${max - min} °C` },
      ],
      reponse: `Le lendemain à 6 h : ${fr(temps[4])} °C. Écart : ${max - min} °C.`,
    };
  } });

exo({ id: 'm-pourcentages-soldes', matiere: 'maths', niveaux: ['5e', '4e', '3e'], chapitre: 'Pourcentages', titre: 'Les soldes',
  gen() {
    const objets = shuffle([['un manteau', 80, 160], ['une paire de baskets', 60, 130], ['un vélo', 180, 400], ['une console', 250, 450], ['une veste', 50, 120]]);
    const [o, a, b] = objets[0]; const prix = rnd(a / 5, b / 5) * 5; const t = pick([10, 15, 20, 25, 30, 40]);
    const rem = (prix * t) / 100; const np = prix - rem;
    const [o2, a2, b2] = objets[1]; const prix2 = rnd(a2 / 5, b2 / 5) * 5; const np2 = prix2 * pick([0.7, 0.75, 0.8, 0.6]); const t2 = Math.round((1 - np2 / prix2) * 100);
    return {
      contexte: `Pendant les soldes, ${o} coûtant ${eur(prix)} est affiché avec une réduction de ${t} %. Dans un autre magasin, ${o2} passe de ${eur(prix2)} à ${eur(np2)}.`,
      question: `Quel est le nouveau prix de ${o} ? Quel est le pourcentage de réduction pour ${o2} ?`,
      etapes: [
        { q: `Calculer le montant de la réduction sur ${o}.`, r: `${prix} × ${t} ÷ 100 = ${eur(rem)}` },
        { q: `Quel est le nouveau prix de ${o} ?`, r: `${prix} − ${fr(rem)} = ${eur(np)}` },
        { q: `De combien d'euros le prix de ${o2} a-t-il baissé ?`, r: `${prix2} − ${fr(np2)} = ${eur(prix2 - np2)}` },
        { q: 'Quel pourcentage du prix de départ cela représente-t-il ?', r: `${fr(prix2 - np2)} ÷ ${prix2} × 100 = ${t2} %` },
      ],
      reponse: `Nouveau prix : ${eur(np)}. Réduction de ${t2} % pour ${o2}.`,
    };
  } });

exo({ id: 'm-angles-triangle', matiere: 'maths', niveaux: ['5e'], chapitre: 'Angles et triangles', titre: 'Triangle isocèle',
  gen() {
    const sommet = pick([20, 30, 36, 40, 50, 64, 70, 80, 100, 110, 120]); const base = (180 - sommet) / 2;
    const ang = rnd(25, 75); const ang2 = rnd(30, 150 - ang); const ang3 = 180 - ang - ang2;
    return {
      contexte: `ABC est un triangle isocèle en A tel que l'angle BAC mesure ${sommet}°. DEF est un triangle tel que l'angle EDF mesure ${ang}° et l'angle DEF mesure ${ang2}°.`,
      question: 'Calculer les angles ABC, ACB et DFE. Le triangle DEF est-il particulier ?',
      etapes: [
        { q: 'Quelle est la somme des angles d’un triangle ?', r: '180°' },
        { q: 'Que sait-on des angles à la base d’un triangle isocèle ?', r: 'Ils ont la même mesure : ABC = ACB.' },
        { q: 'Calculer ABC et ACB.', r: `(180 − ${sommet}) ÷ 2 = ${fr(base)}°` },
        { q: 'Calculer DFE.', r: `180 − ${ang} − ${ang2} = ${ang3}°` },
        { q: 'Le triangle DEF est-il particulier ?', r: ang3 === 90 || ang === 90 || ang2 === 90 ? 'Oui, il est rectangle.' : ang3 === ang || ang3 === ang2 || ang === ang2 ? 'Oui, il est isocèle (deux angles égaux).' : 'Non : aucun angle droit et trois angles différents.' },
      ],
      reponse: `ABC = ACB = ${fr(base)}° ; DFE = ${ang3}°.`,
    };
  } });

exo({ id: 'm-fractions-addition', matiere: 'maths', niveaux: ['5e', '4e'], chapitre: 'Fractions', titre: 'Le partage du gâteau',
  gen() {
    const d = pick([2, 3, 4, 5]); const k = pick([2, 3]); const D = d * k;
    const a = new Q(1, d); const b = new Q(rnd(1, D - k - 1), D);
    const s = a.add(b); const r = new Q(1).sub(s);
    if (r.val() <= 0) return this.gen();
    const p1 = prenom(); let p2; do { p2 = prenom(); } while (p2 === p1);
    return {
      contexte: `${p1} mange ${fracTxt(1, d)} d'un gâteau et ${p2} en mange ${fracTxt(b.n * (D / b.d), D)}.`,
      question: 'Quelle fraction du gâteau reste-t-il ?',
      etapes: [
        { q: `Écrire ${fracTxt(1, d)} avec le dénominateur ${D}.`, r: `${fracTxt(1, d)} = ${fracTxt(k, D)}` },
        { q: 'Quelle fraction du gâteau a été mangée en tout ?', r: `${fracTxt(k, D)} + ${fracTxt(b.n * (D / b.d), D)} = ${fracTxt(k + b.n * (D / b.d), D)}${s.d !== D ? ' = ' + s.html() : ''}` },
        { q: 'Quelle fraction du gâteau reste-t-il ?', r: `1 − ${s.html()} = ${r.html()}` },
        { q: `Si le gâteau pesait ${D * 60} g, quelle masse reste-t-il ?`, r: `${r.html()} × ${D * 60} = ${fr(r.val() * D * 60)} g` },
      ],
      reponse: `Il reste ${r.html()} du gâteau.`,
    };
  } });

// ---------- 4e ----------
exo({ id: 'm-pythagore-echelle', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Théorème de Pythagore', titre: "L'échelle contre le mur",
  gen() {
    const L = pick([3, 3.5, 4, 4.5, 5, 6]); const d = pick([0.8, 1, 1.2, 1.5]);
    const h = Math.sqrt(L * L - d * d); const hmin = pick([2.5, 3, 3.5, 4]); const ok = h >= hmin;
    return {
      contexte: `Une échelle de ${fr(L)} m est posée contre un mur vertical. Son pied est à ${fr(d)} m du mur. Le sol est horizontal. Un peintre doit atteindre une fenêtre située à ${fr(hmin)} m de hauteur.`,
      question: 'Le haut de l’échelle atteint-il la fenêtre ? Justifier.',
      etapes: [
        { q: 'Faire un schéma. Quelle est la nature du triangle formé par le mur, le sol et l’échelle ?', r: 'Le mur est perpendiculaire au sol : le triangle est rectangle (au pied du mur).' },
        { q: "Quel côté est l'hypoténuse ?", r: `L'échelle (${fr(L)} m), c'est le côté opposé à l'angle droit.` },
        { q: 'Écrire l’égalité de Pythagore.', r: `h² + ${fr(d)}² = ${fr(L)}²` },
        { q: 'Calculer h² puis h (arrondir au cm).', r: `h² = ${fr(L * L)} − ${fr(d * d)} = ${fr(L * L - d * d, 4)} donc h = √${fr(L * L - d * d, 4)} ≈ ${fr(h)} m` },
        { q: 'Conclure.', r: ok ? `${fr(h)} ≥ ${fr(hmin)} : oui, l'échelle atteint la fenêtre.` : `${fr(h)} < ${fr(hmin)} : non, l'échelle n'atteint pas la fenêtre.` },
      ],
      reponse: `h ≈ ${fr(h)} m : ${ok ? 'elle atteint' : "elle n'atteint pas"} la fenêtre.`,
    };
  } });

exo({ id: 'm-pythagore-reciproque', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Théorème de Pythagore', titre: 'Le triangle est-il rectangle ?',
  gen() {
    const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
    const [a0, b0, c0] = pick(triples); const k = pick([1, 1.5, 2, 0.5, 3]);
    let a = a0 * k, b = b0 * k, c = c0 * k; const rect = Math.random() < 0.55;
    if (!rect) c = c + pick([0.5, 1]);
    const c2 = c * c, s = a * a + b * b;
    return {
      contexte: `Un menuisier fabrique un cadre triangulaire RST avec RS = ${fr(a)} cm, ST = ${fr(b)} cm et RT = ${fr(c)} cm.`,
      question: 'Le triangle RST est-il rectangle ? Justifier.',
      etapes: [
        { q: 'Quel est le plus grand côté ?', r: `[RT], qui mesure ${fr(c)} cm.` },
        { q: 'Calculer RT².', r: `RT² = ${fr(c)}² = ${fr(c2)}` },
        { q: 'Calculer RS² + ST².', r: `RS² + ST² = ${fr(a * a)} + ${fr(b * b)} = ${fr(s)}` },
        { q: 'Conclure.', r: rect ? `RT² = RS² + ST², donc d'après la réciproque du théorème de Pythagore, RST est rectangle en S.` : `RT² ≠ RS² + ST², donc d'après le théorème de Pythagore (contraposée), RST n'est pas rectangle.` },
      ],
      reponse: rect ? 'Oui, RST est rectangle en S.' : 'Non, RST n’est pas rectangle.',
    };
  } });

exo({ id: 'm-equation-tarifs', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Équations', titre: 'Deux salles de sport',
  gen() {
    const x = rnd(4, 15); const a = rnd(8, 14); const c = rnd(3, a - 2); const d = rnd(20, 60); const b = d + (c - a) * x;
    if (b < 0) return this.gen();
    return {
      contexte: `La salle « Forme+ » propose ${b > 0 ? `une inscription à ${b} € puis ` : ''}${a} € la séance. La salle « Muscl’Up » demande ${d} € d’inscription puis ${c} € la séance.`,
      question: 'Pour combien de séances les deux salles coûtent-elles le même prix ? Quelle salle choisir si on veut faire 20 séances ?',
      etapes: [
        { q: 'On note x le nombre de séances. Exprimer le prix payé dans chaque salle.', r: `Forme+ : ${aff(a, b)} ; Muscl’Up : ${aff(c, d)}` },
        { q: 'Écrire l’équation traduisant que les deux prix sont égaux.', r: `${aff(a, b)} = ${aff(c, d)}` },
        { q: 'Résoudre cette équation.', r: `${a}x − ${c}x = ${d} − ${b} donc ${a - c}x = ${d - b} donc x = ${x}` },
        { q: 'Vérifier le résultat.', r: `Forme+ : ${a} × ${x} + ${b} = ${a * x + b} € ; Muscl’Up : ${c} × ${x} + ${d} = ${c * x + d} €` },
        { q: 'Quelle salle choisir pour 20 séances ?', r: `Forme+ : ${a * 20 + b} € ; Muscl’Up : ${c * 20 + d} € → ${a * 20 + b < c * 20 + d ? 'Forme+' : 'Muscl’Up'}` },
      ],
      reponse: `Même prix pour ${x} séances (${a * x + b} €). Pour 20 séances : ${a * 20 + b < c * 20 + d ? 'Forme+' : 'Muscl’Up'}.`,
    };
  } });

exo({ id: 'm-equations-serie', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Équations', titre: 'Série d’équations',
  gen() {
    const e1x = rnd(-9, 9), e1a = nz(2, 7), e1b = rnd(-15, 15); const e1c = e1a * e1x + e1b;
    const e2x = rnd(-6, 6), a = nz(3, 9), b = rnd(-10, 10), c = rnd(1, a - 1) * pick([1, -1]); const d = (a - c) * e2x + b;
    const e3x = rnd(-5, 5), k = rnd(2, 5), m = rnd(1, 6), n = rnd(-12, 12); const r3 = k * (e3x + m) - n;
    return {
      contexte: 'Résoudre les équations suivantes.',
      question: `(1) ${aff(e1a, e1b)} = ${fr(e1c)}<br>(2) ${aff(a, b)} = ${aff(c, d)}<br>(3) ${k}(x + ${m}) = ${aff(1, n === 0 ? 0 : -n).replace('x', 'x')} ${''}`.replace(/\(3\).*/, `(3) ${k}(x + ${m}) − ${par(n)} = ${fr(r3)}`),
      etapes: [
        { q: `Résoudre ${aff(e1a, e1b)} = ${fr(e1c)}`, r: `${e1a}x = ${fr(e1c)} − ${par(e1b)} = ${fr(e1c - e1b)} donc x = ${fr(e1x)}` },
        { q: `Résoudre ${aff(a, b)} = ${aff(c, d)}`, r: `${a}x − ${par(c)}x = ${fr(d)} − ${par(b)} donc ${a - c}x = ${fr(d - b)} donc x = ${fr(e2x)}` },
        { q: `Résoudre ${k}(x + ${m}) − ${par(n)} = ${fr(r3)}`, r: `${aff(k, k * m)} − ${par(n)} = ${fr(r3)} donc ${k}x = ${fr(r3)} + ${par(n)} − ${k * m} = ${fr(k * e3x)} donc x = ${fr(e3x)}` },
      ],
      reponse: `(1) x = ${fr(e1x)} ; (2) x = ${fr(e2x)} ; (3) x = ${fr(e3x)}.`,
    };
  } });

exo({ id: 'm-developper', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Calcul littéral', titre: 'Développer et réduire',
  gen() {
    const k = nz(-5, 5), a = nz(-4, 4), b = nz(-7, 7), c = nz(-5, 5), d = nz(-9, 9);
    // A = k(ax + b) - (cx + d)
    const A1 = k * a - c, A0 = k * b - d;
    // B = (ax + b)(cx + d)
    const B2 = a * c, B1 = a * d + b * c, B0 = b * d;
    const xv = rnd(-3, 3);
    return {
      contexte: `On considère A = ${k}(${aff(a, b)}) − (${aff(c, d)}) et B = (${aff(a, b)})(${aff(c, d)}).`.replace('A = 1(', 'A = (').replace('A = -1(', 'A = −('),
      question: `Développer et réduire A et B, puis calculer A et B pour x = ${xv}.`,
      etapes: [
        { q: 'Développer et réduire A.', r: `A = ${poly([k * a, k * b])}${terme(-c, 'x')}${terme(-d)} = ${poly([A1, A0])}` },
        { q: 'Développer B (double distributivité).', r: `B = ${poly([a * c, 0, 0])}${terme(a * d, 'x')}${terme(b * c, 'x')}${terme(b * d)}` },
        { q: 'Réduire B.', r: `B = ${poly([B2, B1, B0])}` },
        { q: `Calculer A pour x = ${xv}.`, r: `A = ${A1} × ${par(xv)} + ${par(A0)} = ${fr(A1 * xv + A0)}` },
        { q: `Calculer B pour x = ${xv}.`, r: `B = ${fr(B2 * xv * xv + B1 * xv + B0)}` },
      ],
      reponse: `A = ${poly([A1, A0])} ; B = ${poly([B2, B1, B0])}.`,
    };
  } });

exo({ id: 'm-puissances-sci', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Puissances', titre: 'Notation scientifique et astronomie',
  gen() {
    const astres = [['Mars', 2.28e8], ['Jupiter', 7.78e8], ['Saturne', 1.43e9], ['Vénus', 1.08e8], ['Neptune', 4.5e9]];
    const [nom, dkm] = pick(astres); const c = 300000; const t = dkm / c;
    const e = Math.floor(Math.log10(dkm)); const m = dkm / 10 ** e;
    const ecrit = fr(dkm, 0);
    return {
      contexte: `La distance moyenne entre le Soleil et ${nom} est d'environ ${ecrit} km. La lumière se déplace à 300 000 km/s.`,
      question: `Combien de temps la lumière du Soleil met-elle pour atteindre ${nom} ? Donner le résultat en secondes puis en minutes.`,
      etapes: [
        { q: `Écrire la distance Soleil–${nom} en notation scientifique.`, r: `${sci(m, e)} km` },
        { q: 'Écrire 300 000 en notation scientifique.', r: '3 × 10<sup>5</sup>' },
        { q: 'Rappeler la formule liant temps, distance et vitesse.', r: 't = d ÷ v' },
        { q: 'Calculer le temps en secondes.', r: `t = ${sci(m, e)} ÷ (3 × 10<sup>5</sup>) = ${fr(m / 3, 3)} × 10<sup>${e - 5}</sup> ≈ ${fr(t, 0)} s` },
        { q: 'Convertir en minutes.', r: `${fr(t, 0)} ÷ 60 ≈ ${fr(t / 60, 1)} min` },
      ],
      reponse: `≈ ${fr(t, 0)} s, soit environ ${fr(t / 60, 1)} min.`,
    };
  } });

exo({ id: 'm-vitesse-moyenne', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Proportionnalité', titre: 'Vitesse moyenne',
  gen() {
    const v = pick([60, 72, 80, 90, 96, 105, 110]); const minutes = pick([20, 30, 40, 45, 50, 75, 90, 100]);
    const d = (v * minutes) / 60; const v2 = pick([15, 18, 20]); const t2 = (d / v2) * 60;
    const p = prenom();
    return {
      contexte: `${p} part en voiture et roule pendant ${Math.floor(minutes / 60) ? Math.floor(minutes / 60) + ' h ' : ''}${minutes % 60 ? (minutes % 60) + ' min' : ''} à la vitesse moyenne de ${v} km/h.`,
      question: `Quelle distance ${p} a-t-il parcourue ? Combien de temps aurait-il mis à vélo, à ${v2} km/h ?`,
      etapes: [
        { q: 'Convertir la durée du trajet en heures (nombre décimal).', r: `${minutes} min = ${minutes} ÷ 60 h = ${fr(minutes / 60, 3)} h` },
        { q: 'Calculer la distance parcourue.', r: `d = v × t = ${v} × ${fr(minutes / 60, 3)} = ${fr(d)} km` },
        { q: `Calculer la durée à vélo à ${v2} km/h, en heures.`, r: `t = d ÷ v = ${fr(d)} ÷ ${v2} ≈ ${fr(d / v2, 3)} h` },
        { q: 'Convertir cette durée en heures et minutes.', r: `${Math.floor(t2 / 60)} h ${Math.round(t2 % 60)} min` },
      ],
      reponse: `Distance : ${fr(d)} km. À vélo : environ ${Math.floor(t2 / 60)} h ${Math.round(t2 % 60)} min.`,
    };
  } });

// ---------- 3e ----------
exo({ id: 'm-identites', matiere: 'maths', niveaux: ['3e', '2nde'], chapitre: 'Calcul littéral', titre: 'Identités remarquables',
  gen() {
    const a = rnd(1, 5), b = rnd(1, 9), c = rnd(1, 5), d = rnd(1, 9), e = rnd(2, 6), f = rnd(1, 9);
    return {
      contexte: 'Développer et réduire les expressions suivantes.',
      question: `A = (${aff(a, b)})² ; B = (${aff(c, -d)})² ; C = (${aff(e, f)})(${aff(e, -f)})`,
      etapes: [
        { q: 'Rappeler les trois identités remarquables.', r: '(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b²' },
        { q: `Développer A = (${aff(a, b)})²`, r: `A = (${poly([a, 0])})² + 2 × ${poly([a, 0])} × ${b} + ${b}² = ${poly([a * a, 2 * a * b, b * b])}` },
        { q: `Développer B = (${aff(c, -d)})²`, r: `B = (${poly([c, 0])})² − 2 × ${poly([c, 0])} × ${d} + ${d}² = ${poly([c * c, -2 * c * d, d * d])}` },
        { q: `Développer C = (${aff(e, f)})(${aff(e, -f)})`, r: `C = (${e}x)² − ${f}² = ${poly([e * e, 0, -f * f])}` },
        { q: 'Application : calculer 101² et 99 × 101 sans calculatrice.', r: '101² = (100 + 1)² = 10 000 + 200 + 1 = 10 201 ; 99 × 101 = 100² − 1² = 9 999' },
      ],
      reponse: `A = ${poly([a * a, 2 * a * b, b * b])} ; B = ${poly([c * c, -2 * c * d, d * d])} ; C = ${poly([e * e, 0, -f * f])}.`,
    };
  } });

exo({ id: 'm-factoriser-produit-nul', matiere: 'maths', niveaux: ['3e', '2nde'], chapitre: 'Équations produit nul', titre: 'Factoriser puis résoudre',
  gen() {
    const a = nz(-6, 6), b = rnd(2, 4), c = nz(-7, 7), d = nz(-5, 5);
    // E = (x + a)(bx + c) + (x + a)(x + d) = (x + a)((b+1)x + c + d)
    const B = b + 1, C = c + d;
    if (C === 0) return this.gen();
    const dev = [B, C + a * B, a * C];
    return {
      contexte: `On considère E = (${aff(1, a)})(${aff(b, c)}) + (${aff(1, a)})(${aff(1, d)}).`,
      question: 'Factoriser E puis résoudre l’équation E = 0.',
      etapes: [
        { q: 'Quel est le facteur commun ?', r: `(${aff(1, a)})` },
        { q: 'Factoriser E.', r: `E = (${aff(1, a)})[(${aff(b, c)}) + (${aff(1, d)})] = (${aff(1, a)})(${aff(B, C)})` },
        { q: 'Énoncer la propriété du produit nul.', r: 'Un produit est nul si et seulement si l’un au moins de ses facteurs est nul.' },
        { q: 'Résoudre E = 0.', r: `${aff(1, a)} = 0 ou ${aff(B, C)} = 0, donc x = ${fr(-a)} ou x = ${frac(-C, B)}` },
        { q: 'Contrôle : développer E.', r: `E = ${poly(dev)}` },
      ],
      reponse: `E = (${aff(1, a)})(${aff(B, C)}) ; solutions : ${fr(-a)} et ${frac(-C, B)}.`,
    };
  } });

exo({ id: 'm-thales', matiere: 'maths', niveaux: ['3e'], chapitre: 'Théorème de Thalès', titre: 'Triangle et droites parallèles',
  gen() {
    const k = pick([new Q(1, 2), new Q(1, 3), new Q(2, 3), new Q(3, 4), new Q(2, 5), new Q(3, 5)]);
    const AB = k.d * rnd(2, 4); const AM = k.val() * AB; const BC = pick([4.5, 6, 7.5, 9, 12]); const MN = BC * k.val();
    const AN = rnd(2, 8) * k.n; const AC = AN / k.val();
    return {
      contexte: `Dans le triangle ABC, M est un point de [AB] et N un point de [AC] tels que les droites (MN) et (BC) sont parallèles. On donne : AB = ${fr(AB)} m, AM = ${fr(AM)} m, BC = ${fr(BC)} m et AN = ${fr(AN)} m.`,
      question: 'Calculer MN et AC.',
      etapes: [
        { q: 'Quelles hypothèses permettent d’utiliser le théorème de Thalès ?', r: 'M ∈ [AB], N ∈ [AC] et (MN) // (BC).' },
        { q: 'Écrire les égalités de rapports.', r: 'AM/AB = AN/AC = MN/BC' },
        { q: 'Calculer MN.', r: `MN = BC × AM ÷ AB = ${fr(BC)} × ${fr(AM)} ÷ ${fr(AB)} = ${fr(MN)} m` },
        { q: 'Calculer AC.', r: `AC = AN × AB ÷ AM = ${fr(AN)} × ${fr(AB)} ÷ ${fr(AM)} = ${fr(AC)} m` },
        { q: 'En déduire NC.', r: `NC = AC − AN = ${fr(AC - AN)} m` },
      ],
      reponse: `MN = ${fr(MN)} m ; AC = ${fr(AC)} m.`,
    };
  } });

exo({ id: 'm-trigo', matiere: 'maths', niveaux: ['3e', '2nde'], chapitre: 'Trigonométrie', titre: 'Le toboggan',
  gen() {
    const L = pick([2.5, 3, 3.5, 4, 5]); const ang = pick([25, 30, 35, 40, 45]); const h = L * Math.sin(rad(ang)); const base = L * Math.cos(rad(ang));
    const h2 = pick([1.2, 1.5, 1.8]); const l2 = pick([3, 3.5, 4]); const a2 = degres(Math.atan(h2 / l2));
    return {
      contexte: `Un toboggan droit a une piste de ${fr(L)} m qui fait un angle de ${ang}° avec le sol horizontal. Une rampe d'accès s'élève de ${fr(h2)} m sur une distance horizontale de ${fr(l2)} m.`,
      question: "Quelle est la hauteur du haut du toboggan ? Quel angle la rampe fait-elle avec le sol (au degré près) ?",
      etapes: [
        { q: 'Faire un schéma : la piste, le sol et la hauteur forment un triangle rectangle. Quel côté est l’hypoténuse ?', r: `La piste, de ${fr(L)} m.` },
        { q: 'Quelle formule relie la hauteur (côté opposé à l’angle) et l’hypoténuse ?', r: 'sin(angle) = côté opposé ÷ hypoténuse' },
        { q: 'Calculer la hauteur (au cm près).', r: `h = ${fr(L)} × sin(${ang}°) ≈ ${fr(h)} m` },
        { q: 'Calculer la distance au sol entre le pied de la hauteur et le bas de la piste.', r: `${fr(L)} × cos(${ang}°) ≈ ${fr(base)} m` },
        { q: 'Pour la rampe, quelle formule utiliser ?', r: 'tan(angle) = côté opposé ÷ côté adjacent' },
        { q: "Calculer l'angle de la rampe.", r: `tan(α) = ${fr(h2)} ÷ ${fr(l2)} ≈ ${fr(h2 / l2, 3)} donc α ≈ ${fr(a2, 0)}°` },
      ],
      reponse: `Hauteur ≈ ${fr(h)} m ; angle de la rampe ≈ ${fr(a2, 0)}°.`,
    };
  } });

exo({ id: 'm-fonctions-affines', matiere: 'maths', niveaux: ['3e', '2nde'], chapitre: 'Fonctions affines', titre: 'Location de vélos',
  gen() {
    const a = pick([8, 10, 12, 15]); const c = pick([3, 4, 5, 6]); const x0 = rnd(3, 8); const b = (a - c) * x0;
    const y0 = a * x0;
    return {
      contexte: `Un loueur propose deux formules pour louer un vélo : formule A, ${a} € par jour ; formule B, un abonnement de ${b} € puis ${c} € par jour. On note f(x) le prix avec la formule A et g(x) avec la formule B, pour x jours.`,
      question: 'Exprimer f(x) et g(x). À partir de combien de jours la formule B est-elle plus intéressante ?',
      etapes: [
        { q: 'Exprimer f(x) et g(x).', r: `f(x) = ${a}x ; g(x) = ${aff(c, b)}` },
        { q: 'Quelle est la nature de chacune de ces fonctions ?', r: 'f est linéaire (droite passant par l’origine), g est affine.' },
        { q: 'Calculer f(3) et g(3).', r: `f(3) = ${3 * a} € ; g(3) = ${3 * c + b} €` },
        { q: `Déterminer l’antécédent de ${b + 10 * c} par g.`, r: `${aff(c, b)} = ${b + 10 * c} donc x = 10` },
        { q: 'Résoudre f(x) = g(x).', r: `${a}x = ${aff(c, b)} donc ${a - c}x = ${b} donc x = ${x0}` },
        { q: 'Conclure.', r: `Pour ${x0} jours les deux formules coûtent ${y0} € ; au-delà, la formule B est plus intéressante.` },
      ],
      reponse: `f(x) = ${a}x ; g(x) = ${aff(c, b)} ; B est plus intéressante au-delà de ${x0} jours.`,
    };
  } });

exo({ id: 'm-probas-urne', matiere: 'maths', niveaux: ['3e', '5e', '4e'], chapitre: 'Probabilités', titre: 'Le sac de billes',
  gen() {
    const r = rnd(2, 8), b = rnd(2, 8), v = rnd(1, 6); const n = r + b + v;
    // ajouter k billes rouges pour P(rouge) = 1/2 : (r+k)/(n+k)=1/2 → k = n - 2r
    const k = n - 2 * r;
    return {
      contexte: `Un sac contient ${r} billes rouges, ${b} billes bleues et ${v} billes vertes, indiscernables au toucher. On tire une bille au hasard.`,
      question: `Quelle est la probabilité de tirer une bille rouge ? une bille qui n'est pas bleue ? ${k > 0 ? 'Combien de billes rouges faut-il ajouter pour que la probabilité de tirer une rouge soit 1/2 ?' : ''}`,
      etapes: [
        { q: 'Combien y a-t-il de billes en tout ?', r: `${r} + ${b} + ${v} = ${n}` },
        { q: 'Calculer la probabilité de tirer une bille rouge.', r: `P(R) = ${fracTxt(r, n)}${pgcd(r, n) > 1 ? ' = ' + frac(r, n) : ''}` },
        { q: 'Calculer la probabilité de tirer une bille bleue.', r: `P(B) = ${frac(b, n)}` },
        { q: 'En déduire la probabilité de ne pas tirer une bille bleue.', r: `1 − ${frac(b, n)} = ${frac(n - b, n)}` },
        ...(k > 0 ? [{ q: 'Combien de billes rouges faut-il ajouter pour que P(R) = 1/2 ?', r: `Il faut autant de rouges que d'autres billes : ${b + v} rouges, donc ajouter ${k} billes rouges.` }] : []),
      ],
      reponse: `P(R) = ${frac(r, n)} ; P(non B) = ${frac(n - b, n)}${k > 0 ? ` ; ajouter ${k} billes rouges` : ''}.`,
    };
  } });

exo({ id: 'm-pgcd-sachets', matiere: 'maths', niveaux: ['3e'], chapitre: 'Arithmétique', titre: 'Les sachets de bonbons',
  gen() {
    const g = pick([6, 8, 12, 14, 15, 18, 21, 24]); let p, q;
    do { p = rnd(3, 11); q = rnd(3, 11); } while (pgcd(p, q) !== 1 || p === q);
    const A = g * p, B = g * q;
    const decomp = (n) => { const f = []; let m = n, d = 2; while (m > 1) { while (m % d === 0) { f.push(d); m /= d; } d++; } return f.join(' × '); };
    return {
      contexte: `Un confiseur dispose de ${A} caramels et ${B} chocolats. Il veut faire des sachets tous identiques (même nombre de caramels et même nombre de chocolats dans chaque sachet), en utilisant tous les bonbons.`,
      question: 'Quel est le nombre maximal de sachets qu’il peut faire ? Quelle est alors la composition de chaque sachet ?',
      etapes: [
        { q: `Décomposer ${A} en produit de facteurs premiers.`, r: `${A} = ${decomp(A)}` },
        { q: `Décomposer ${B} en produit de facteurs premiers.`, r: `${B} = ${decomp(B)}` },
        { q: 'Pourquoi le nombre de sachets doit-il être un diviseur commun de ces deux nombres ?', r: 'Chaque type de bonbon doit être réparti équitablement dans tous les sachets.' },
        { q: 'Déterminer le plus grand diviseur commun.', r: `PGCD(${A} ; ${B}) = ${g}` },
        { q: 'Quelle est la composition de chaque sachet ?', r: `${A} ÷ ${g} = ${p} caramels et ${B} ÷ ${g} = ${q} chocolats` },
      ],
      reponse: `${g} sachets contenant chacun ${p} caramels et ${q} chocolats.`,
    };
  } });

// ---------- 2nde ----------
exo({ id: 'm-vecteurs-parallelogramme', matiere: 'maths', niveaux: ['2nde'], chapitre: 'Vecteurs et repère', titre: 'Parallélogramme dans un repère',
  gen() {
    const A = [rnd(-5, 2), rnd(-4, 2)], B = [A[0] + rnd(3, 6), A[1] + rnd(-2, 3)], D = [A[0] + rnd(-2, 2), A[1] + rnd(3, 6)];
    const C = [B[0] + D[0] - A[0], B[1] + D[1] - A[1]];
    const P = (p) => `(${fr(p[0])} ; ${fr(p[1])})`;
    const AB = [B[0] - A[0], B[1] - A[1]]; const I = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    const dAB = Math.hypot(...AB);
    return {
      contexte: `Dans un repère orthonormé, on considère A${P(A)}, B${P(B)} et D${P(D)}.`,
      question: 'Déterminer les coordonnées du point C tel que ABCD soit un parallélogramme, puis celles de son centre. Calculer AB.',
      etapes: [
        { q: 'Calculer les coordonnées du vecteur AB.', r: `AB(${fr(AB[0])} ; ${fr(AB[1])})` },
        { q: 'ABCD est un parallélogramme ⟺ vecteur AB = vecteur DC. En déduire C.', r: `x<sub>C</sub> − ${par(D[0])} = ${fr(AB[0])} et y<sub>C</sub> − ${par(D[1])} = ${fr(AB[1])}, donc C${P(C)}` },
        { q: 'Le centre I est le milieu de [AC]. Calculer ses coordonnées.', r: `I(${fr(I[0])} ; ${fr(I[1])})` },
        { q: 'Vérifier que I est aussi le milieu de [BD].', r: `((${fr(B[0])} + ${par(D[0])})/2 ; (${fr(B[1])} + ${par(D[1])})/2) = (${fr(I[0])} ; ${fr(I[1])}) ✓` },
        { q: 'Calculer la longueur AB.', r: `AB = √(${fr(AB[0])}² + ${fr(AB[1])}²) = √${AB[0] ** 2 + AB[1] ** 2} ≈ ${fr(dAB)}` },
      ],
      reponse: `C${P(C)} ; I(${fr(I[0])} ; ${fr(I[1])}) ; AB = √${AB[0] ** 2 + AB[1] ** 2} ≈ ${fr(dAB)}.`,
    };
  } });

exo({ id: 'm-droites', matiere: 'maths', niveaux: ['2nde'], chapitre: 'Équations de droites', titre: 'Équation de droite',
  gen() {
    const m = nz(-3, 3); const p = rnd(-5, 5); const x1 = rnd(-4, 0), x2 = rnd(1, 5);
    const A = [x1, m * x1 + p], B = [x2, m * x2 + p]; const xc = rnd(-3, 3); const ok = Math.random() < 0.5; const C = [xc, m * xc + p + (ok ? 0 : nz(-2, 2))];
    return {
      contexte: `Dans un repère, on considère les points A(${fr(A[0])} ; ${fr(A[1])}), B(${fr(B[0])} ; ${fr(B[1])}) et C(${fr(C[0])} ; ${fr(C[1])}).`,
      question: 'Déterminer l’équation réduite de la droite (AB). Les points A, B et C sont-ils alignés ?',
      etapes: [
        { q: 'Calculer le coefficient directeur m de (AB).', r: `m = (${fr(B[1])} − ${par(A[1])}) ÷ (${fr(B[0])} − ${par(A[0])}) = ${fr(B[1] - A[1])} ÷ ${fr(B[0] - A[0])} = ${fr(m)}` },
        { q: "Calculer l'ordonnée à l'origine p.", r: `${fr(A[1])} = ${fr(m)} × ${par(A[0])} + p donc p = ${fr(p)}` },
        { q: 'Écrire l’équation réduite de (AB).', r: `y = ${aff(m, p)}` },
        { q: 'Le point C appartient-il à (AB) ?', r: `${fr(m)} × ${par(C[0])} + ${par(p)} = ${fr(m * C[0] + p)} ${ok ? '= y<sub>C</sub> : oui, A, B et C sont alignés.' : `≠ ${fr(C[1])} : non, ils ne sont pas alignés.`}` },
      ],
      reponse: `(AB) : y = ${aff(m, p)} ; ${ok ? 'A, B, C alignés' : 'A, B, C non alignés'}.`,
    };
  } });

exo({ id: 'm-systeme-cinema', matiere: 'maths', niveaux: ['2nde', '3e'], chapitre: 'Systèmes d’équations', titre: 'Les places de cinéma',
  gen() {
    const pa = pick([9, 10, 11, 12]); const pe = pick([5, 6, 7]); const x = rnd(20, 90); const y = rnd(20, 90);
    const N = x + y, S = pa * x + pe * y;
    return {
      contexte: `Un cinéma a vendu ${N} places dans la journée, pour une recette de ${S} €. Une place adulte coûte ${pa} € et une place enfant ${pe} €.`,
      question: 'Combien de places adultes et de places enfants ont été vendues ?',
      etapes: [
        { q: 'On note x le nombre de places adultes et y celui des places enfants. Écrire le système.', r: `x + y = ${N} et ${pa}x + ${pe}y = ${S}` },
        { q: 'Exprimer y en fonction de x à partir de la première équation.', r: `y = ${N} − x` },
        { q: 'Remplacer dans la deuxième équation et résoudre.', r: `${pa}x + ${pe}(${N} − x) = ${S} donc ${pa - pe}x = ${S - pe * N} donc x = ${x}` },
        { q: 'En déduire y.', r: `y = ${N} − ${x} = ${y}` },
        { q: 'Vérifier.', r: `${pa} × ${x} + ${pe} × ${y} = ${S} ✓` },
      ],
      reponse: `${x} places adultes et ${y} places enfants.`,
    };
  } });

exo({ id: 'm-statistiques', matiere: 'maths', niveaux: ['2nde', '3e', '4e'], chapitre: 'Statistiques', titre: 'Les notes du contrôle',
  gen() {
    const n = pick([9, 10, 11, 12]); const notes = Array.from({ length: n }, () => rnd(4, 19));
    const tri = notes.slice().sort((a, b) => a - b); const moy = notes.reduce((a, b) => a + b, 0) / n;
    const med = n % 2 ? tri[(n - 1) / 2] : (tri[n / 2 - 1] + tri[n / 2]) / 2;
    const q1 = tri[Math.ceil(n / 4) - 1], q3 = tri[Math.ceil((3 * n) / 4) - 1];
    const sup = notes.filter((x) => x >= 10).length;
    return {
      contexte: `Voici les notes d'un groupe d'élèves à un contrôle :<br><b>${notes.join(' ; ')}</b>`,
      question: 'Calculer la moyenne, la médiane, l’étendue et les quartiles de cette série. Quel pourcentage d’élèves a eu au moins 10 ?',
      etapes: [
        { q: 'Ranger les notes dans l’ordre croissant.', r: tri.join(' ; ') },
        { q: 'Calculer la moyenne (au dixième).', r: `(${notes.join(' + ')}) ÷ ${n} = ${notes.reduce((a, b) => a + b, 0)} ÷ ${n} ≈ ${fr(moy, 1)}` },
        { q: 'Déterminer la médiane.', r: n % 2 ? `Effectif impair : c'est la ${(n + 1) / 2}e valeur, soit ${fr(med)}` : `Effectif pair : moyenne des ${n / 2}e et ${n / 2 + 1}e valeurs, soit ${fr(med)}` },
        { q: 'Calculer l’étendue.', r: `${tri[n - 1]} − ${tri[0]} = ${tri[n - 1] - tri[0]}` },
        { q: 'Déterminer le premier et le troisième quartile.', r: `Q1 = ${q1} (${Math.ceil(n / 4)}e valeur) ; Q3 = ${q3} (${Math.ceil((3 * n) / 4)}e valeur)` },
        { q: 'Quel pourcentage d’élèves a eu au moins 10 ?', r: `${sup} ÷ ${n} × 100 ≈ ${fr((sup / n) * 100, 1)} %` },
      ],
      reponse: `Moyenne ≈ ${fr(moy, 1)} ; médiane ${fr(med)} ; étendue ${tri[n - 1] - tri[0]} ; Q1 = ${q1} ; Q3 = ${q3} ; ${fr((sup / n) * 100, 1)} % au moins 10.`,
    };
  } });

exo({ id: 'm-evolutions', matiere: 'maths', niveaux: ['2nde', '1re'], chapitre: 'Évolutions en pourcentage', titre: 'Hausse puis baisse',
  gen() {
    const t1 = pick([10, 20, 25, 30, 40, 50]); const t2 = pick([10, 15, 20, 25, 30]); const P0 = pick([80, 120, 150, 200, 250]);
    const c1 = 1 + t1 / 100, c2 = 1 - t2 / 100, cg = c1 * c2; const tg = (cg - 1) * 100; const tr = (1 / c1 - 1) * 100;
    return {
      contexte: `Le prix d'un article de ${P0} € augmente de ${t1} %, puis baisse de ${t2} %.`,
      question: 'Le prix final est-il revenu au prix initial ? Calculer le taux d’évolution global, puis le taux qu’il aurait fallu appliquer après la hausse pour revenir au prix initial.',
      etapes: [
        { q: 'Donner les coefficients multiplicateurs de chaque évolution.', r: `Hausse : ${fr(c1)} ; baisse : ${fr(c2)}` },
        { q: 'Calculer le prix après les deux évolutions.', r: `${P0} × ${fr(c1)} × ${fr(c2)} = ${eur(P0 * cg)}` },
        { q: 'Calculer le coefficient multiplicateur global.', r: `${fr(c1)} × ${fr(c2)} = ${fr(cg, 4)}` },
        { q: 'En déduire le taux d’évolution global.', r: `(${fr(cg, 4)} − 1) × 100 = ${fr(tg, 2)} %` },
        { q: 'Quel taux appliquer après la hausse pour revenir au prix initial ?', r: `Coefficient réciproque : 1 ÷ ${fr(c1)} ≈ ${fr(1 / c1, 4)}, soit un taux de ${fr(tr, 2)} %` },
      ],
      reponse: `Prix final ${eur(P0 * cg)} ; évolution globale ${fr(tg, 2)} % ; taux réciproque ${fr(tr, 2)} %.`,
    };
  } });

exo({ id: 'm-inequation', matiere: 'maths', niveaux: ['2nde', '3e'], chapitre: 'Inéquations', titre: 'Abonnement de streaming',
  gen() {
    const prixFilm = pick([3, 4, 5]); const abo = pick([7.99, 9.99, 11.99, 13.49]); const n = Math.floor(abo / prixFilm) + 1;
    return {
      contexte: `Une plateforme propose deux options : louer chaque film à ${prixFilm} €, ou payer un abonnement mensuel de ${eur(abo)} avec films illimités.`,
      question: 'À partir de combien de films par mois l’abonnement est-il plus avantageux ?',
      etapes: [
        { q: 'On note x le nombre de films loués dans le mois. Exprimer le coût sans abonnement.', r: `${prixFilm}x` },
        { q: 'Écrire l’inéquation traduisant que l’abonnement est plus avantageux.', r: `${prixFilm}x > ${fr(abo)}` },
        { q: 'Résoudre l’inéquation.', r: `x > ${fr(abo)} ÷ ${prixFilm} ≈ ${fr(abo / prixFilm, 3)}` },
        { q: 'Conclure (x est un nombre entier).', r: `À partir de ${n} films par mois.` },
      ],
      reponse: `À partir de ${n} films par mois.`,
    };
  } });

// ---------- 1re ----------
exo({ id: 'm-second-degre', matiere: 'maths', niveaux: ['1re'], chapitre: 'Second degré', titre: 'Étude d’un trinôme',
  gen() {
    const a = pick([1, 1, 2, -1, -2, 3]); let r1 = rnd(-6, 5), r2 = rnd(-5, 6); if (r1 === r2) r2++;
    if (r1 > r2) [r1, r2] = [r2, r1];
    const b = -a * (r1 + r2), c = a * r1 * r2; const D = b * b - 4 * a * c;
    const alpha = new Q(-b, 2 * a); const beta = new Q(-D, 4 * a);
    const signeExt = a > 0 ? 'positif' : 'négatif';
    return {
      contexte: `Soit f la fonction définie sur ℝ par f(x) = ${poly([a, b, c])}.`,
      question: 'Résoudre f(x) = 0, factoriser f(x), donner le tableau de signes de f et les coordonnées du sommet de la parabole.',
      etapes: [
        { q: 'Calculer le discriminant Δ.', r: `Δ = b² − 4ac = ${par(b)}² − 4 × ${par(a)} × ${par(c)} = ${D}` },
        { q: 'En déduire les solutions de f(x) = 0.', r: `Δ > 0 : x₁ = (−b − √Δ) ÷ 2a et x₂ = (−b + √Δ) ÷ 2a, soit ${r1} et ${r2}` },
        { q: 'Factoriser f(x).', r: `f(x) = ${a === 1 ? '' : a === -1 ? '−' : fr(a)}${facteur(r1)}${facteur(r2)}` },
        { q: 'Donner le signe de f(x).', r: `f(x) est du signe de a (${signeExt}) à l’extérieur des racines, donc sur ]−∞ ; ${r1}[ ∪ ]${r2} ; +∞[, et du signe contraire entre ${r1} et ${r2}.` },
        { q: 'Calculer les coordonnées du sommet S.', r: `α = −b ÷ 2a = ${alpha.html()} ; β = f(α) = ${beta.html()} ; S(${alpha.html()} ; ${beta.html()})` },
        { q: 'f admet-elle un maximum ou un minimum ?', r: a > 0 ? `Un minimum égal à ${beta.html()}, atteint en ${alpha.html()}.` : `Un maximum égal à ${beta.html()}, atteint en ${alpha.html()}.` },
      ],
      reponse: `Racines ${r1} et ${r2} ; f(x) = ${a === 1 ? '' : a === -1 ? '−' : fr(a)}${facteur(r1)}${facteur(r2)} ; S(${alpha.html()} ; ${beta.html()}).`,
    };
  } });

exo({ id: 'm-derivation-tangente', matiere: 'maths', niveaux: ['1re', 'Tle'], chapitre: 'Dérivation', titre: 'Tangente et variations',
  gen() {
    // f(x) = x³ + b x² + c x + d avec f' racines entières : f'(x)=3(x-p)(x-q) => b = -3(p+q)/2 ... choisir p+q pair
    let p = rnd(-4, 2), q = rnd(p + 1, 4); if ((p + q) % 2) q++;
    const b = (-3 * (p + q)) / 2, c = 3 * p * q, d = rnd(-5, 5);
    const f = (x) => x ** 3 + b * x * x + c * x + d; const fp = (x) => 3 * x * x + 2 * b * x + c;
    const x0 = rnd(-2, 2); const m = fp(x0), y0 = f(x0); const k = y0 - m * x0;
    return {
      contexte: `Soit f la fonction définie sur ℝ par f(x) = ${poly([1, b, c, d])}.`,
      question: `Étudier les variations de f. Déterminer l'équation de la tangente à la courbe de f au point d'abscisse ${x0}.`,
      etapes: [
        { q: 'Calculer f′(x).', r: `f′(x) = ${poly([3, 2 * b, c])}` },
        { q: 'Vérifier que f′(x) = 3(x − p)(x − q) pour des valeurs à préciser.', r: `f′(x) = 3(${aff(1, -p)})(${aff(1, -q)}), racines ${p} et ${q}` },
        { q: 'Étudier le signe de f′(x) et en déduire les variations de f.', r: `f′ > 0 sur ]−∞ ; ${p}[ et ]${q} ; +∞[, f′ < 0 sur ]${p} ; ${q}[. f est croissante, puis décroissante, puis croissante.` },
        { q: 'Calculer les extremums locaux.', r: `Maximum local f(${p}) = ${fr(f(p))} ; minimum local f(${q}) = ${fr(f(q))}` },
        { q: `Calculer f(${x0}) et f′(${x0}).`, r: `f(${x0}) = ${fr(y0)} ; f′(${x0}) = ${fr(m)}` },
        { q: 'Écrire l’équation de la tangente : y = f′(a)(x − a) + f(a).', r: `y = ${fr(m)}(x − ${par(x0)}) + ${par(y0)}, soit y = ${aff(m, k)}` },
      ],
      reponse: `Max local ${fr(f(p))} en ${p}, min local ${fr(f(q))} en ${q} ; tangente : y = ${aff(m, k)}.`,
    };
  } });

exo({ id: 'm-suite-arith', matiere: 'maths', niveaux: ['1re'], chapitre: 'Suites', titre: 'Le salaire qui augmente',
  gen() {
    const u0 = pick([1600, 1700, 1800, 1900, 2000]); const r = pick([30, 40, 50, 60, 75]); const n = pick([5, 8, 10]);
    const un = u0 + r * n; const S = ((n + 1) * (u0 + un)) / 2; const cible = u0 + r * rnd(12, 20) + 10; const nc = Math.ceil((cible - u0) / r);
    return {
      contexte: `Un employé commence avec un salaire mensuel de ${u0} €. Chaque année, son salaire mensuel augmente de ${r} €. On note u<sub>n</sub> le salaire mensuel après n années (u<sub>0</sub> = ${u0}).`,
      question: `Quel sera son salaire mensuel après ${n} ans ? À partir de quelle année dépassera-t-il ${cible} € ?`,
      etapes: [
        { q: 'Quelle est la nature de la suite (u<sub>n</sub>) ? Préciser sa raison.', r: `Arithmétique de raison ${r} et de premier terme ${u0}.` },
        { q: 'Exprimer u<sub>n</sub> en fonction de n.', r: `u<sub>n</sub> = ${u0} + ${r}n` },
        { q: `Calculer u<sub>${n}</sub>.`, r: `u<sub>${n}</sub> = ${u0} + ${r} × ${n} = ${un} €` },
        { q: `Résoudre u<sub>n</sub> > ${cible}.`, r: `${r}n > ${cible - u0} donc n > ${fr((cible - u0) / r, 2)}, donc n = ${nc}` },
        { q: `Calculer la somme u<sub>0</sub> + u<sub>1</sub> + … + u<sub>${n}</sub>.`, r: `(nombre de termes) × (premier + dernier) ÷ 2 = ${n + 1} × (${u0} + ${un}) ÷ 2 = ${fr(S)} €` },
      ],
      reponse: `u<sub>${n}</sub> = ${un} € ; dépasse ${cible} € à partir de n = ${nc}.`,
    };
  } });

exo({ id: 'm-suite-geo', matiere: 'maths', niveaux: ['1re', 'Tle'], chapitre: 'Suites', titre: 'Population de bactéries',
  gen() {
    const u0 = pick([500, 800, 1000, 1200, 2000]); const t = pick([5, 8, 10, 12, 15, 20]); const q = 1 + t / 100; const n = pick([5, 6, 10]);
    const un = u0 * q ** n; const seuil = u0 * pick([2, 3, 5]); let ns = 0; while (u0 * q ** ns <= seuil) ns++;
    const S = (u0 * (q ** (n + 1) - 1)) / (q - 1);
    return {
      contexte: `Une culture contient ${u0} bactéries. Leur nombre augmente de ${t} % chaque heure. On note u<sub>n</sub> le nombre de bactéries après n heures.`,
      question: `Combien y aura-t-il de bactéries après ${n} heures ? Au bout de combien d'heures le nombre dépassera-t-il ${seuil} ?`,
      etapes: [
        { q: 'Exprimer u<sub>n+1</sub> en fonction de u<sub>n</sub>.', r: `u<sub>n+1</sub> = ${fr(q)} u<sub>n</sub>` },
        { q: 'Quelle est la nature de la suite ?', r: `Géométrique de raison ${fr(q)} et de premier terme ${u0}.` },
        { q: 'Exprimer u<sub>n</sub> en fonction de n.', r: `u<sub>n</sub> = ${u0} × ${fr(q)}<sup>n</sup>` },
        { q: `Calculer u<sub>${n}</sub> (arrondir à l’unité).`, r: `u<sub>${n}</sub> = ${u0} × ${fr(q)}<sup>${n}</sup> ≈ ${fr(un, 0)}` },
        { q: `À l’aide de la calculatrice (tableau de valeurs), déterminer le plus petit n tel que u<sub>n</sub> > ${seuil}.`, r: `u<sub>${ns - 1}</sub> ≈ ${fr(u0 * q ** (ns - 1), 0)} et u<sub>${ns}</sub> ≈ ${fr(u0 * q ** ns, 0)}, donc n = ${ns}` },
        { q: `Calculer u<sub>0</sub> + u<sub>1</sub> + … + u<sub>${n}</sub>.`, r: `${u0} × (1 − ${fr(q)}<sup>${n + 1}</sup>) ÷ (1 − ${fr(q)}) ≈ ${fr(S, 0)}` },
      ],
      reponse: `u<sub>${n}</sub> ≈ ${fr(un, 0)} ; dépasse ${seuil} au bout de ${ns} heures.`,
    };
  } });

exo({ id: 'm-probas-cond', matiere: 'maths', niveaux: ['1re', 'Tle'], chapitre: 'Probabilités conditionnelles', titre: 'Le test de dépistage',
  gen() {
    const p = pick([1, 2, 5, 10]) / 100; const se = pick([95, 98, 99]) / 100; const fp = pick([2, 3, 5]) / 100;
    const pT = p * se + (1 - p) * fp; const pMT = (p * se) / pT;
    const pc = (x) => fr(x * 100, 2) + ' %';
    return {
      contexte: `Une maladie touche ${pc(p)} de la population. Un test de dépistage est positif chez ${pc(se)} des malades et chez ${pc(fp)} des personnes non malades. On choisit une personne au hasard. On note M : « la personne est malade » et T : « le test est positif ».`,
      question: 'Quelle est la probabilité que le test soit positif ? Si le test est positif, quelle est la probabilité que la personne soit réellement malade ? Commenter.',
      etapes: [
        { q: 'Construire un arbre pondéré.', r: `P(M) = ${fr(p, 4)} ; P<sub>M</sub>(T) = ${fr(se, 4)} ; P(M̄) = ${fr(1 - p, 4)} ; P<sub>M̄</sub>(T) = ${fr(fp, 4)}` },
        { q: 'Calculer P(M ∩ T).', r: `${fr(p, 4)} × ${fr(se, 4)} = ${fr(p * se, 5)}` },
        { q: 'Calculer P(T) (formule des probabilités totales).', r: `P(T) = ${fr(p * se, 5)} + ${fr(1 - p, 4)} × ${fr(fp, 4)} = ${fr(pT, 5)}` },
        { q: 'Calculer P<sub>T</sub>(M).', r: `P<sub>T</sub>(M) = P(M ∩ T) ÷ P(T) ≈ ${fr(pMT, 3)}` },
        { q: 'Commenter.', r: pMT < 0.5 ? `Seulement ${fr(pMT * 100, 1)} % des personnes testées positives sont malades : la maladie étant rare, il y a beaucoup de faux positifs.` : `${fr(pMT * 100, 1)} % des personnes testées positives sont malades : le test est assez fiable, mais pas parfait.` },
      ],
      reponse: `P(T) ≈ ${fr(pT, 4)} ; P<sub>T</sub>(M) ≈ ${fr(pMT, 3)}.`,
    };
  } });

exo({ id: 'm-produit-scalaire', matiere: 'maths', niveaux: ['1re'], chapitre: 'Produit scalaire', titre: 'Angle entre deux vecteurs',
  gen() {
    const u = [nz(-5, 5), nz(-5, 5)]; let v; do { v = [nz(-5, 5), nz(-5, 5)]; } while (u[0] * v[1] === u[1] * v[0]);
    const ps = u[0] * v[0] + u[1] * v[1]; const nu = Math.hypot(...u), nv = Math.hypot(...v); const ang = degres(Math.acos(ps / (nu * nv)));
    const w = [-u[1], u[0]];
    return {
      contexte: `Dans un repère orthonormé, on considère les vecteurs u(${u[0]} ; ${u[1]}) et v(${v[0]} ; ${v[1]}).`,
      question: 'Calculer le produit scalaire u·v, puis une mesure de l’angle entre u et v. Donner un vecteur non nul orthogonal à u.',
      etapes: [
        { q: 'Calculer u·v.', r: `u·v = ${par(u[0])} × ${par(v[0])} + ${par(u[1])} × ${par(v[1])} = ${ps}` },
        { q: 'Calculer les normes ‖u‖ et ‖v‖.', r: `‖u‖ = √${u[0] ** 2 + u[1] ** 2} ≈ ${fr(nu, 3)} ; ‖v‖ = √${v[0] ** 2 + v[1] ** 2} ≈ ${fr(nv, 3)}` },
        { q: 'En utilisant u·v = ‖u‖ × ‖v‖ × cos(θ), calculer cos(θ).', r: `cos(θ) = ${ps} ÷ (${fr(nu, 3)} × ${fr(nv, 3)}) ≈ ${fr(ps / (nu * nv), 4)}` },
        { q: 'En déduire θ (au degré près).', r: `θ ≈ ${fr(ang, 0)}°` },
        { q: 'Donner un vecteur w non nul orthogonal à u.', r: `w(${w[0]} ; ${w[1]}) car u·w = ${u[0] * w[0]} + ${u[1] * w[1]} = 0` },
      ],
      reponse: `u·v = ${ps} ; θ ≈ ${fr(ang, 0)}° ; w(${w[0]} ; ${w[1]}).`,
    };
  } });

// ---------- Terminale ----------
exo({ id: 'm-exp-etude', matiere: 'maths', niveaux: ['Tle'], chapitre: 'Fonction exponentielle', titre: 'Étude de (x + b)eˣ',
  gen() {
    const b = nz(-4, 3); const xm = -b - 1; const ym = -Math.exp(xm);
    return {
      contexte: `Soit f la fonction définie sur ℝ par f(x) = (${aff(1, b)})e<sup>x</sup>.`,
      question: 'Étudier les variations de f, déterminer son minimum et les limites en −∞ et +∞.',
      etapes: [
        { q: 'Calculer f′(x) (dérivée d’un produit).', r: `f′(x) = 1 × e<sup>x</sup> + (${aff(1, b)})e<sup>x</sup> = (${aff(1, b + 1)})e<sup>x</sup>` },
        { q: 'Étudier le signe de f′(x).', r: `e<sup>x</sup> > 0, donc f′(x) est du signe de ${aff(1, b + 1)} : négatif pour x < ${xm}, positif pour x > ${xm}.` },
        { q: 'Dresser le tableau de variations.', r: `f décroissante sur ]−∞ ; ${xm}], croissante sur [${xm} ; +∞[.` },
        { q: 'Calculer le minimum.', r: `f(${xm}) = −e<sup>${xm}</sup> ≈ ${fr(ym, 3)}` },
        { q: 'Déterminer la limite en +∞.', r: '(x + b) → +∞ et eˣ → +∞, donc f(x) → +∞' },
        { q: 'Déterminer la limite en −∞ (croissances comparées).', r: `f(x) = xe<sup>x</sup> + ${par(b)}e<sup>x</sup> ; xe<sup>x</sup> → 0 et e<sup>x</sup> → 0, donc f(x) → 0` },
        { q: 'Résoudre f(x) = 0.', r: `e<sup>x</sup> ≠ 0 donc x = ${-b}` },
      ],
      reponse: `Minimum −e<sup>${xm}</sup> ≈ ${fr(ym, 3)} en x = ${xm} ; limites : 0 en −∞, +∞ en +∞.`,
    };
  } });

exo({ id: 'm-ln-placement', matiere: 'maths', niveaux: ['Tle'], chapitre: 'Fonction logarithme', titre: 'Doubler son capital',
  gen() {
    const t = pick([1.5, 2, 2.5, 3, 4, 5]); const C0 = pick([1000, 2000, 5000]); const k = pick([2, 3]);
    const q = 1 + t / 100; const x = Math.log(k) / Math.log(q); const n = Math.ceil(x);
    return {
      contexte: `On place ${C0} € à intérêts composés au taux annuel de ${fr(t)} %. On note C<sub>n</sub> le capital après n années.`,
      question: `Au bout de combien d'années le capital aura-t-il été multiplié par ${k} ?`,
      etapes: [
        { q: 'Exprimer C<sub>n</sub> en fonction de n.', r: `C<sub>n</sub> = ${C0} × ${fr(q, 3)}<sup>n</sup>` },
        { q: `Traduire la condition par une inéquation.`, r: `${C0} × ${fr(q, 3)}<sup>n</sup> ≥ ${k * C0}, soit ${fr(q, 3)}<sup>n</sup> ≥ ${k}` },
        { q: 'Appliquer le logarithme népérien (fonction croissante).', r: `n × ln(${fr(q, 3)}) ≥ ln(${k})` },
        { q: 'Résoudre (attention au signe de ln q).', r: `ln(${fr(q, 3)}) > 0, donc n ≥ ln(${k}) ÷ ln(${fr(q, 3)}) ≈ ${fr(x, 2)}` },
        { q: 'Conclure.', r: `Au bout de ${n} ans.` },
      ],
      reponse: `n ≥ ${fr(x, 2)} : il faut ${n} ans.`,
    };
  } });

exo({ id: 'm-integrale-aire', matiere: 'maths', niveaux: ['Tle'], chapitre: 'Intégrales', titre: 'Aire sous une parabole',
  gen() {
    const a = nz(-2, 2), b = rnd(-3, 3); let lo = rnd(-1, 1), hi = lo + rnd(2, 3);
    let c = 0; for (let x = lo; x <= hi; x += 0.25) c = Math.max(c, -(a * x * x + b * x)); c = Math.ceil(c) + rnd(1, 3);
    const F = (x) => new Q(a * x ** 3, 3).add(new Q(b * x * x, 2)).add(c * x);
    const I = F(hi).sub(F(lo));
    return {
      contexte: `Soit f la fonction définie sur ℝ par f(x) = ${poly([a, b, c])}. On admet que f est positive sur [${lo} ; ${hi}].`,
      question: `Calculer l'aire (en unités d'aire) du domaine délimité par la courbe de f, l'axe des abscisses et les droites x = ${lo} et x = ${hi}. Puis la valeur moyenne de f sur cet intervalle.`,
      etapes: [
        { q: 'Déterminer une primitive F de f.', r: `F(x) = ${poly([new Q(a, 3), new Q(b, 2), c, 0])}` },
        { q: `Calculer F(${hi}) et F(${lo}).`, r: `F(${hi}) = ${F(hi).html()} ; F(${lo}) = ${F(lo).html()}` },
        { q: 'En déduire l’aire.', r: `A = F(${hi}) − F(${lo}) = ${I.html()} ≈ ${fr(I.val(), 3)} u.a.` },
        { q: 'Calculer la valeur moyenne de f sur l’intervalle.', r: `μ = A ÷ (${hi} − ${par(lo)}) = ${I.div(hi - lo).html()} ≈ ${fr(I.val() / (hi - lo), 3)}` },
      ],
      reponse: `Aire = ${I.html()} u.a. ; valeur moyenne ${I.div(hi - lo).html()}.`,
    };
  } });

exo({ id: 'm-binomiale', matiere: 'maths', niveaux: ['Tle'], chapitre: 'Loi binomiale', titre: 'QCM au hasard',
  gen() {
    const n = pick([5, 8, 10, 12]); const choix = pick([3, 4]); const p = 1 / choix; const k = rnd(2, Math.min(4, n - 1));
    const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i; return r; };
    const pk = C(n, k) * p ** k * (1 - p) ** (n - k); const p0 = (1 - p) ** n; const E = n * p;
    return {
      contexte: `Un QCM comporte ${n} questions indépendantes. Pour chaque question, il y a ${choix} réponses dont une seule est juste. Un élève répond au hasard. On note X le nombre de bonnes réponses.`,
      question: `Quelle est la loi de X ? Calculer P(X = ${k}), P(X ≥ 1) et l'espérance de X.`,
      etapes: [
        { q: 'Justifier que X suit une loi binomiale et préciser ses paramètres.', r: `On répète ${n} fois, de façon indépendante, une épreuve à deux issues (succès : bonne réponse, p = ${frac(1, choix)}). X suit la loi B(${n} ; ${frac(1, choix)}).` },
        { q: `Calculer P(X = ${k}).`, r: `C(${n} ; ${k}) × (${frac(1, choix)})<sup>${k}</sup> × (${frac(choix - 1, choix)})<sup>${n - k}</sup> = ${C(n, k)} × … ≈ ${fr(pk, 4)}` },
        { q: 'Calculer P(X = 0).', r: `(${frac(choix - 1, choix)})<sup>${n}</sup> ≈ ${fr(p0, 4)}` },
        { q: 'En déduire P(X ≥ 1).', r: `1 − P(X = 0) ≈ ${fr(1 - p0, 4)}` },
        { q: 'Calculer E(X) et interpréter.', r: `E(X) = n × p = ${fr(E, 2)} : en moyenne, l’élève obtient ${fr(E, 2)} bonnes réponses.` },
      ],
      reponse: `X ~ B(${n} ; ${frac(1, choix)}) ; P(X = ${k}) ≈ ${fr(pk, 4)} ; P(X ≥ 1) ≈ ${fr(1 - p0, 4)} ; E(X) = ${fr(E, 2)}.`,
    };
  } });

exo({ id: 'm-suite-recurrente', matiere: 'maths', niveaux: ['Tle', '1re'], chapitre: 'Suites', titre: 'Suite arithmético-géométrique',
  gen() {
    const a = pick([0.5, 0.8, 0.9, 0.6, 0.75]); const l = pick([100, 200, 400, 500, 1000]); const b = l * (1 - a); const u0 = pick([0, 50, 1500, 2000]);
    const v0 = u0 - l;
    return {
      contexte: `Un lac contient ${u0} poissons. Chaque année, ${fr((1 - a) * 100)} % des poissons disparaissent et on introduit ${fr(b)} nouveaux poissons. On note u<sub>n</sub> le nombre de poissons après n années : u<sub>0</sub> = ${u0} et u<sub>n+1</sub> = ${fr(a)}u<sub>n</sub> + ${fr(b)}.`,
      question: 'Exprimer u<sub>n</sub> en fonction de n et déterminer la limite de la suite. Interpréter.',
      etapes: [
        { q: `On pose v<sub>n</sub> = u<sub>n</sub> − ${l}. Montrer que (v<sub>n</sub>) est géométrique.`, r: `v<sub>n+1</sub> = u<sub>n+1</sub> − ${l} = ${fr(a)}u<sub>n</sub> + ${fr(b)} − ${l} = ${fr(a)}u<sub>n</sub> − ${fr(a * l)} = ${fr(a)}(u<sub>n</sub> − ${l}) = ${fr(a)}v<sub>n</sub>` },
        { q: 'Préciser sa raison et son premier terme.', r: `Raison ${fr(a)}, v<sub>0</sub> = ${u0} − ${l} = ${fr(v0)}` },
        { q: 'Exprimer v<sub>n</sub> puis u<sub>n</sub> en fonction de n.', r: `v<sub>n</sub> = ${fr(v0)} × ${fr(a)}<sup>n</sup> donc u<sub>n</sub> = ${l} ${v0 < 0 ? '−' : '+'} ${fr(Math.abs(v0))} × ${fr(a)}<sup>n</sup>` },
        { q: 'Déterminer la limite de (u<sub>n</sub>).', r: `0 < ${fr(a)} < 1 donc ${fr(a)}<sup>n</sup> → 0, donc u<sub>n</sub> → ${l}` },
        { q: 'Interpréter.', r: `À long terme, la population du lac se stabilise autour de ${l} poissons.` },
      ],
      reponse: `u<sub>n</sub> = ${l} ${v0 < 0 ? '−' : '+'} ${fr(Math.abs(v0))} × ${fr(a)}<sup>n</sup> → ${l}.`,
    };
  } });

// ---------- Supérieur ----------
exo({ id: 'm-equa-diff', matiere: 'maths', niveaux: ['Tle', 'Sup'], chapitre: 'Équations différentielles', titre: 'Refroidissement d’un café',
  gen() {
    const k = pick([0.05, 0.08, 0.1, 0.12]); const Ta = pick([18, 20, 22]); const T0 = pick([80, 85, 90]); const Tc = pick([40, 45, 50]);
    const t = Math.log((T0 - Ta) / (Tc - Ta)) / k;
    return {
      contexte: `Un café à ${T0} °C refroidit dans une pièce à ${Ta} °C. Sa température T(t) (t en minutes) vérifie : T′ = −${fr(k)}(T − ${Ta}), avec T(0) = ${T0}.`,
      question: `Déterminer T(t). Au bout de combien de temps le café sera-t-il à ${Tc} °C ?`,
      etapes: [
        { q: `Écrire l'équation sous la forme y′ = ay + b.`, r: `T′ = −${fr(k)}T + ${fr(k * Ta)}` },
        { q: 'Donner une solution constante.', r: `T = ${Ta} (on cherche T′ = 0)` },
        { q: 'En déduire la forme générale des solutions.', r: `T(t) = Ce<sup>−${fr(k)}t</sup> + ${Ta}, C ∈ ℝ` },
        { q: 'Utiliser la condition initiale.', r: `T(0) = C + ${Ta} = ${T0} donc C = ${T0 - Ta} : T(t) = ${T0 - Ta}e<sup>−${fr(k)}t</sup> + ${Ta}` },
        { q: `Résoudre T(t) = ${Tc}.`, r: `e<sup>−${fr(k)}t</sup> = ${frac(Tc - Ta, T0 - Ta)} donc t = ln(${frac(T0 - Ta, Tc - Ta)}) ÷ ${fr(k)} ≈ ${fr(t, 1)} min` },
        { q: 'Quelle est la limite de T(t) en +∞ ? Interpréter.', r: `${Ta} : le café finit à la température de la pièce.` },
      ],
      reponse: `T(t) = ${T0 - Ta}e<sup>−${fr(k)}t</sup> + ${Ta} ; ${Tc} °C au bout de ≈ ${fr(t, 1)} min.`,
    };
  } });

exo({ id: 'm-ipp', matiere: 'maths', niveaux: ['Sup', 'Tle'], chapitre: 'Intégration par parties', titre: 'Intégrale de (x + c)eˣ',
  gen() {
    const c = rnd(-2, 3); const k = rnd(1, 3);
    // ∫0^k (x+c)e^x dx = [(x+c-1)e^x]0^k = (k+c-1)e^k - (c-1)
    const val = (k + c - 1) * Math.exp(k) - (c - 1);
    const expr = `${k + c - 1 === 0 ? '' : (k + c - 1 === 1 ? '' : k + c - 1 === -1 ? '−' : fr(k + c - 1)) + 'e' + (k > 1 ? '<sup>' + k + '</sup>' : '')}${1 - c === 0 ? '' : (1 - c > 0 ? (k + c - 1 === 0 ? '' : ' + ') : ' − ') + Math.abs(1 - c)}` || '0';
    return {
      contexte: `On considère I = ∫<sub>0</sub><sup>${k}</sup> (${aff(1, c)})e<sup>x</sup> dx.`,
      question: 'Calculer I à l’aide d’une intégration par parties.',
      etapes: [
        { q: 'Rappeler la formule d’intégration par parties.', r: '∫ u v′ = [u v] − ∫ u′ v' },
        { q: 'Choisir u et v′.', r: `u(x) = ${aff(1, c)}, u′(x) = 1 ; v′(x) = e<sup>x</sup>, v(x) = e<sup>x</sup>` },
        { q: 'Appliquer la formule.', r: `I = [(${aff(1, c)})e<sup>x</sup>]<sub>0</sub><sup>${k}</sup> − ∫<sub>0</sub><sup>${k}</sup> e<sup>x</sup> dx` },
        { q: 'Calculer chaque terme.', r: `[(${aff(1, c)})e<sup>x</sup>]<sub>0</sub><sup>${k}</sup> = ${coefE(k + c, k)} − ${par(c)} ; ∫<sub>0</sub><sup>${k}</sup> e<sup>x</sup> dx = e<sup>${k}</sup> − 1` },
        { q: 'Conclure.', r: `I = ${expr} ≈ ${fr(val, 3)}` },
      ],
      reponse: `I = ${expr} ≈ ${fr(val, 3)}.`,
    };
  } });

exo({ id: 'm-matrices', matiere: 'maths', niveaux: ['Sup', 'Tle'], chapitre: 'Matrices', titre: 'Inverser une matrice 2×2',
  gen() {
    let a, b, c, d, det; do { a = nz(-5, 5); b = nz(-5, 5); c = nz(-5, 5); d = nz(-5, 5); det = a * d - b * c; } while (det === 0 || Math.abs(det) > 12);
    const x = rnd(-4, 4), y = rnd(-4, 4); const e = a * x + b * y, f = c * x + d * y;
    const M = (m) => `<table class="mat"><tr><td>${m[0]}</td><td>${m[1]}</td></tr><tr><td>${m[2]}</td><td>${m[3]}</td></tr></table>`;
    return {
      contexte: `On considère la matrice A = ${M([a, b, c, d].map(fr))} et le système : ${a}x + ${par(b)}y = ${e} ; ${c}x + ${par(d)}y = ${f}.`,
      question: 'Montrer que A est inversible, calculer A<sup>−1</sup> et en déduire la solution du système.',
      etapes: [
        { q: 'Calculer le déterminant de A.', r: `det(A) = ${par(a)} × ${par(d)} − ${par(b)} × ${par(c)} = ${det}` },
        { q: 'A est-elle inversible ?', r: `Oui, car det(A) = ${det} ≠ 0.` },
        { q: 'Calculer A<sup>−1</sup>.', r: `A<sup>−1</sup> = ${frac(1, det)} × ${M([d, -b, -c, a].map(fr))}` },
        { q: 'Écrire le système sous forme matricielle.', r: `AX = B avec X = (x ; y) et B = (${e} ; ${f})` },
        { q: 'En déduire X = A<sup>−1</sup>B.', r: `x = (${d} × ${par(e)} − ${par(b)} × ${par(f)}) ÷ ${par(det)} = ${x} ; y = (${par(-c)} × ${par(e)} + ${par(a)} × ${par(f)}) ÷ ${par(det)} = ${y}` },
      ],
      reponse: `det(A) = ${det} ; solution (x ; y) = (${x} ; ${y}).`,
    };
  } });

exo({ id: 'm-complexes', matiere: 'maths', niveaux: ['Sup', 'Tle'], chapitre: 'Nombres complexes', titre: 'Calculs avec les complexes',
  gen() {
    const a = nz(-5, 5), b = nz(-5, 5), c = nz(-4, 4), d = nz(-4, 4);
    const cx = (re, im) => { if (im === 0) return fr(re); const s = im < 0 ? ' − ' : ' + '; const ai = Math.abs(im); const imS = (ai === 1 ? '' : (ai % 1 ? fr(ai, 3) : fr(ai))) + 'i'; return re === 0 ? (im < 0 ? '−' : '') + imS : fr(re, 3) + s + imS; };
    const pr = a * c - b * d, pi = a * d + b * c; const n2 = c * c + d * d;
    const qr = new Q(a * c + b * d, n2), qi = new Q(b * c - a * d, n2);
    const qS = qi.n === 0 ? qr.html() : `${qr.n === 0 ? '' : qr.html()}${qi.n < 0 ? ' − ' : qr.n === 0 ? '' : ' + '}${new Q(Math.abs(qi.n), qi.d).html()} i`;
    return {
      contexte: `On considère z₁ = ${cx(a, b)} et z₂ = ${cx(c, d)}.`,
      question: 'Calculer z₁ + z₂, z₁ × z₂, |z₁| et z₁ ÷ z₂ (forme algébrique).',
      etapes: [
        { q: 'Calculer z₁ + z₂.', r: cx(a + c, b + d) },
        { q: 'Calculer z₁ × z₂ (rappel : i² = −1).', r: `(${cx(a, b)})(${cx(c, d)}) = ${a * c} ${a * d < 0 ? '−' : '+'} ${Math.abs(a * d)}i ${b * c < 0 ? '−' : '+'} ${Math.abs(b * c)}i ${-b * d < 0 ? '−' : '+'} ${Math.abs(b * d)} = ${cx(pr, pi)}` },
        { q: 'Calculer |z₁|.', r: `|z₁| = √(${par(a)}² + ${par(b)}²) = √${a * a + b * b} ≈ ${fr(Math.hypot(a, b), 3)}` },
        { q: 'Donner le conjugué de z₂.', r: `z̄₂ = ${cx(c, -d)}` },
        { q: 'Calculer z₁ ÷ z₂ en multipliant par le conjugué.', r: `z₁ × z̄₂ ÷ |z₂|² = (${cx(a * c + b * d, b * c - a * d)}) ÷ ${n2} = ${qS}` },
      ],
      reponse: `z₁ + z₂ = ${cx(a + c, b + d)} ; z₁z₂ = ${cx(pr, pi)} ; |z₁| = √${a * a + b * b} ; z₁/z₂ = ${qS}.`,
    };
  } });
