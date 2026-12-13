// ================= MATHÉMATIQUES : COLLÈGE (lot 1) =================
// Situations variées, du 6e à la 3e. Même format que exos-maths.js.

// ---------- 6e ----------
exo({ id: 'm6-decimaux-ranger', matiere: 'maths', niveaux: ['6e'], chapitre: 'Nombres décimaux', titre: 'Le saut en longueur',
  gen() {
    const noms = shuffle(['Léa', 'Hugo', 'Emma', 'Nathan', 'Chloé', 'Lucas', 'Inès', 'Tom']).slice(0, 5);
    const base = rnd(3, 4);
    const vals = new Set();
    while (vals.size < 5) vals.add(base + pick([0.05, 0.08, 0.1, 0.15, 0.4, 0.45, 0.5, 0.54, 0.6, 0.7, 0.07, 0.9, 0.09]));
    const sauts = [...vals].map((v, i) => ({ n: noms[i], v: Math.round(v * 100) / 100 }));
    const tri = sauts.slice().sort((a, b) => b.v - a.v);
    const ecart = Math.round((tri[0].v - tri[4].v) * 100) / 100;
    return {
      contexte: `Au cours d’EPS, cinq élèves font du saut en longueur. Résultats (en mètres) :<ul>${sauts.map((s) => `<li>${s.n} : ${fr(s.v)} m</li>`).join('')}</ul>`,
      question: 'Établir le classement, du plus long saut au plus court, puis calculer l’écart entre le premier et le dernier.',
      etapes: [
        { q: 'Comparer d’abord les parties entières. Que remarque-t-on ?', r: `Tous les sauts ont pour partie entière ${base} : il faut comparer les chiffres des dixièmes, puis des centièmes.` },
        { q: 'Écrire tous les nombres avec deux chiffres après la virgule.', r: sauts.map((s) => `${s.n} : ${s.v.toFixed(2).replace('.', ',')}`).join(' ; ') },
        { q: 'Ranger les sauts dans l’ordre décroissant.', r: tri.map((s) => fr(s.v)).join(' > ') },
        { q: 'Donner le classement.', r: tri.map((s, i) => `${i + 1}. ${s.n}`).join(' ; ') },
        { q: 'Calculer l’écart entre le premier et le dernier.', r: `${fr(tri[0].v)} − ${fr(tri[4].v)} = ${fr(ecart)} m` },
      ],
      reponse: `Classement : ${tri.map((s) => s.n).join(', ')}. Écart : ${fr(ecart)} m.`,
    };
  } });

exo({ id: 'm6-division-oeufs', matiere: 'maths', niveaux: ['6e'], chapitre: 'Division euclidienne', titre: 'Les boîtes d’œufs',
  gen() {
    const b = pick([6, 10, 12]); const q = rnd(18, 85); const r = rnd(1, b - 1); const N = b * q + r;
    const prix = pick([1.8, 2.1, 2.4, 2.9, 3.2]);
    return {
      contexte: `Un fermier a ramassé ${N} œufs cette semaine. Il les range dans des boîtes de ${b} œufs et vend chaque boîte pleine ${eur(prix)}.`,
      question: 'Combien de boîtes pleines peut-il remplir, combien d’œufs restent sans boîte, et combien gagnera-t-il en vendant toutes les boîtes pleines ?',
      etapes: [
        { q: `Poser la division euclidienne de ${N} par ${b}.`, r: `${N} = ${b} × ${q} + ${r}` },
        { q: 'Vérifier que le reste convient.', r: `Le reste ${r} est bien plus petit que le diviseur ${b}.` },
        { q: 'Combien de boîtes pleines ?', r: `${q} boîtes` },
        { q: 'Combien d’œufs restent ?', r: `${r} œufs` },
        { q: 'Combien gagne-t-il ?', r: `${q} × ${eur(prix)} = ${eur(q * prix)}` },
      ],
      reponse: `${q} boîtes pleines, ${r} œufs restants, recette ${eur(q * prix)}.`,
    };
  } });

exo({ id: 'm6-division-bus', matiere: 'maths', niveaux: ['6e', '5e'], chapitre: 'Division euclidienne', titre: 'Les minibus de la sortie',
  gen() {
    const places = pick([8, 9, 14, 16, 19]); const q = rnd(4, 11); const r = rnd(1, places - 1); const N = places * q + r;
    const prixBus = pick([90, 110, 125, 140]);
    return {
      contexte: `${N} élèves et accompagnateurs partent en sortie. On loue des minibus de ${places} places ; chaque minibus coûte ${prixBus} € la journée.`,
      question: 'Combien de minibus faut-il louer et quel est le prix à payer par personne (arrondi au centime) ?',
      etapes: [
        { q: `Effectuer la division euclidienne de ${N} par ${places}.`, r: `${N} = ${places} × ${q} + ${r}` },
        { q: `${q} minibus suffisent-ils ?`, r: `Non : ${r} personne${r > 1 ? 's resteraient' : ' resterait'} sans place.` },
        { q: 'Combien de minibus faut-il louer ?', r: `${q} + 1 = ${q + 1} minibus` },
        { q: 'Quel est le coût total ?', r: `${q + 1} × ${prixBus} = ${eur((q + 1) * prixBus)}` },
        { q: 'Quel est le prix par personne ?', r: `${fr((q + 1) * prixBus)} ÷ ${N} ≈ ${eur((q + 1) * prixBus / N)}` },
      ],
      reponse: `${q + 1} minibus, environ ${eur((q + 1) * prixBus / N)} par personne.`,
    };
  } });

exo({ id: 'm6-fraction-pizza', matiere: 'maths', niveaux: ['6e'], chapitre: 'Fractions', titre: 'Les parts de pizza',
  gen() {
    const p = prenom(); const d = pick([6, 8, 10, 12]); const a = rnd(1, Math.floor(d / 3)); const b = rnd(1, Math.floor(d / 3));
    const reste = d - a - b;
    return {
      contexte: `${p} coupe une pizza en ${d} parts égales. ${p} en mange ${a}, son frère en mange ${b}.`,
      question: 'Quelle fraction de la pizza reste-t-il ? Écrire le résultat sous forme simplifiée et le placer par rapport à 1/2.',
      etapes: [
        { q: 'Quelle fraction de la pizza représente une part ?', r: fracTxt(1, d) },
        { q: `Quelle fraction a mangé ${p} ?`, r: fracTxt(a, d) + (pgcd(a, d) > 1 ? ' = ' + frac(a, d) : '') },
        { q: 'Combien de parts ont été mangées en tout ?', r: `${a} + ${b} = ${a + b} parts` },
        { q: 'Combien de parts reste-t-il ? Quelle fraction ?', r: `${d} − ${a + b} = ${reste} parts, soit ${fracTxt(reste, d)}` },
        { q: 'Simplifier si possible.', r: fracTxt(reste, d) + ' = ' + frac(reste, d) },
        { q: 'Est-ce plus ou moins que la moitié ?', r: reste * 2 > d ? `Plus : ${reste} parts sur ${d}, c’est plus que ${d / 2}.` : reste * 2 === d ? 'C’est exactement la moitié.' : `Moins : ${reste} parts sur ${d}, c’est moins que ${d / 2}.` },
      ],
      reponse: `Il reste ${frac(reste, d)} de la pizza.`,
    };
  } });

exo({ id: 'm6-proportion-kilo', matiere: 'maths', niveaux: ['6e', '5e'], chapitre: 'Proportionnalité', titre: 'Au marché',
  gen() {
    const [fruit, pk] = pick([['cerises', 6.8], ['tomates', 2.6], ['pommes', 2.4], ['abricots', 4.2], ['fraises', 7.6]]);
    const m1 = pick([2, 3, 4]); const m2 = pick([0.5, 1.5, 2.5]); const budget = pick([10, 15, 20]);
    const p1 = Math.round(pk * m1 * 100) / 100;
    return {
      contexte: `Au marché, ${m1} kg de ${fruit} coûtent ${eur(p1)}. Le prix est proportionnel à la masse.`,
      question: `Combien coûtent ${fr(m2)} kg de ${fruit} ? Quelle masse peut-on acheter avec ${budget} € ?`,
      etapes: [
        { q: 'Calculer le prix d’un kilogramme.', r: `${eur(p1)} ÷ ${m1} = ${eur(pk)}` },
        { q: `Calculer le prix de ${fr(m2)} kg.`, r: `${fr(m2)} × ${fr(pk)} = ${eur(pk * m2)}` },
        { q: `Quelle masse pour ${budget} € ? (arrondir au dixième de kg)`, r: `${budget} ÷ ${fr(pk)} ≈ ${fr(budget / pk, 1)} kg` },
        { q: 'Compléter un tableau de proportionnalité masse / prix.', r: `${m1} kg → ${eur(p1)} ; 1 kg → ${eur(pk)} ; ${fr(m2)} kg → ${eur(pk * m2)}` },
      ],
      reponse: `${fr(m2)} kg coûtent ${eur(pk * m2)} ; avec ${budget} € on achète environ ${fr(budget / pk, 1)} kg.`,
    };
  } });

exo({ id: 'm6-echelle-carte', matiere: 'maths', niveaux: ['6e', '5e', '4e'], chapitre: 'Proportionnalité', titre: 'L’échelle de la carte',
  gen() {
    const ech = pick([25000, 50000, 100000, 200000]); const cm = rnd(3, 18) + pick([0, 0.5]);
    const reel = (cm * ech) / 100000; const km2 = pick([2, 5, 8, 12]); const cm2 = (km2 * 100000) / ech;
    return {
      contexte: `Sur une carte de randonnée à l’échelle 1/${fr(ech)}, le chemin entre le parking et le refuge mesure ${fr(cm)} cm.`,
      question: `Quelle est la longueur réelle du chemin, en km ? Quelle longueur sur la carte représente ${km2} km ?`,
      etapes: [
        { q: 'Que signifie l’échelle ?', r: `1 cm sur la carte représente ${fr(ech)} cm en réalité.` },
        { q: 'Calculer la longueur réelle en cm.', r: `${fr(cm)} × ${fr(ech)} = ${fr(cm * ech)} cm` },
        { q: 'Convertir en km (1 km = 100 000 cm).', r: `${fr(cm * ech)} ÷ 100 000 = ${fr(reel, 3)} km` },
        { q: `Convertir ${km2} km en cm.`, r: `${km2} km = ${fr(km2 * 100000)} cm` },
        { q: 'Quelle longueur sur la carte ?', r: `${fr(km2 * 100000)} ÷ ${fr(ech)} = ${fr(cm2)} cm` },
      ],
      reponse: `Chemin réel : ${fr(reel, 3)} km ; ${km2} km sont représentés par ${fr(cm2)} cm.`,
    };
  } });

exo({ id: 'm6-aire-peinture', matiere: 'maths', niveaux: ['6e', '5e'], chapitre: 'Périmètres et aires', titre: 'Repeindre la chambre',
  gen() {
    const L = rnd(30, 50) / 10; const l = rnd(25, 40) / 10; const h = 2.5;
    const porte = 0.8 * 2; const fen = pick([1.2, 1.5, 1.8]);
    const murs = Math.round((2 * (L + l) * h - porte - fen) * 100) / 100;
    const couches = 2; const rend = pick([10, 12]); const pot = pick([2.5, 5]); const prixPot = pot === 5 ? pick([39, 45]) : pick([22, 26]);
    const litres = (murs * couches) / rend; const nb = Math.ceil(litres / pot);
    return {
      contexte: `La chambre de ${prenom()} mesure ${fr(L)} m sur ${fr(l)} m, avec une hauteur de ${fr(h)} m. On repeint les quatre murs (deux couches), sauf la porte (0,8 m × 2 m) et la fenêtre (${fr(fen)} m²). Un litre de peinture couvre ${rend} m² ; la peinture est vendue en pots de ${fr(pot)} L à ${prixPot} €.`,
      question: 'Combien de pots faut-il acheter et combien cela coûte-t-il ?',
      etapes: [
        { q: 'Calculer le périmètre de la pièce.', r: `2 × (${fr(L)} + ${fr(l)}) = ${fr(2 * (L + l))} m` },
        { q: 'Calculer l’aire totale des quatre murs.', r: `${fr(2 * (L + l))} × ${fr(h)} = ${fr(2 * (L + l) * h)} m²` },
        { q: 'Retirer la porte et la fenêtre.', r: `${fr(2 * (L + l) * h)} − ${fr(porte)} − ${fr(fen)} = ${fr(murs)} m²` },
        { q: 'Quelle surface faut-il peindre en tout (2 couches) ?', r: `${fr(murs)} × 2 = ${fr(murs * 2)} m²` },
        { q: 'Combien de litres de peinture ?', r: `${fr(murs * 2)} ÷ ${rend} ≈ ${fr(litres)} L` },
        { q: 'Combien de pots ? Quel prix ?', r: `${fr(litres)} ÷ ${fr(pot)} ≈ ${fr(litres / pot)} donc ${nb} pots, soit ${nb * prixPot} €` },
      ],
      reponse: `${nb} pots, pour ${nb * prixPot} €.`,
    };
  } });

exo({ id: 'm6-volume-aquarium', matiere: 'maths', niveaux: ['6e', '5e'], chapitre: 'Volumes', titre: 'L’aquarium',
  gen() {
    const L = pick([40, 50, 60, 80, 100]); const l = pick([25, 30, 35, 40]); const h = pick([30, 35, 40, 50]);
    const V = L * l * h; const litres = V / 1000; const marge = pick([3, 5]); const Veau = L * l * (h - marge) / 1000;
    const seau = pick([8, 10, 12]);
    return {
      contexte: `Un aquarium a la forme d’un pavé droit de ${L} cm de long, ${l} cm de large et ${h} cm de haut. On le remplit d’eau jusqu’à ${marge} cm du bord, avec un seau de ${seau} L.`,
      question: 'Quel volume d’eau verse-t-on, en litres, et combien de seaux faut-il ?',
      etapes: [
        { q: 'Rappeler la formule du volume d’un pavé droit.', r: 'V = longueur × largeur × hauteur' },
        { q: 'Calculer le volume total de l’aquarium en cm³.', r: `${L} × ${l} × ${h} = ${fr(V)} cm³` },
        { q: 'Convertir en litres (1 L = 1 dm³ = 1 000 cm³).', r: `${fr(V)} cm³ = ${fr(litres)} L` },
        { q: 'Quelle est la hauteur d’eau ?', r: `${h} − ${marge} = ${h - marge} cm` },
        { q: 'Quel volume d’eau verse-t-on ?', r: `${L} × ${l} × ${h - marge} = ${fr(Veau * 1000)} cm³ = ${fr(Veau)} L` },
        { q: 'Combien de seaux ?', r: `${fr(Veau)} ÷ ${seau} ≈ ${fr(Veau / seau)} donc ${Math.ceil(Veau / seau)} seaux` },
      ],
      reponse: `${fr(Veau)} L d’eau, soit ${Math.ceil(Veau / seau)} seaux.`,
    };
  } });

exo({ id: 'm6-durees-train', matiere: 'maths', niveaux: ['6e', '5e'], chapitre: 'Durées', titre: 'L’horaire du train',
  gen() {
    const hd = rnd(6, 17); const md = pick([5, 12, 18, 27, 34, 42, 48, 53]);
    const dureeMin = rnd(75, 260); const retard = pick([0, 12, 17, 25]);
    const dep = hd * 60 + md; const arr = dep + dureeMin + retard;
    const hhmm = (t) => `${Math.floor(t / 60) % 24} h ${String(t % 60).padStart(2, '0')}`;
    const dh = Math.floor(dureeMin / 60); const dm = dureeMin % 60;
    return {
      contexte: `Un train part à ${hhmm(dep)}. Le trajet dure normalement ${dh} h ${String(dm).padStart(2, '0')} min.${retard ? ` Aujourd’hui, il a ${retard} min de retard à l’arrivée.` : ''}`,
      question: 'À quelle heure arrive-t-il ? Exprimer aussi la durée du trajet en minutes.',
      etapes: [
        { q: 'Convertir la durée du trajet en minutes.', r: `${dh} h ${dm} min = ${dh} × 60 + ${dm} = ${dureeMin} min` },
        { q: `Ajouter ${dh} h à l’heure de départ.`, r: hhmm(dep + dh * 60) },
        { q: `Ajouter ${dm} min.`, r: `${hhmm(dep + dureeMin)} (on rappelle que 60 min = 1 h)` },
        ...(retard ? [{ q: 'Ajouter le retard.', r: `${hhmm(dep + dureeMin)} + ${retard} min = ${hhmm(arr)}` }] : []),
      ],
      reponse: `Le train arrive à ${hhmm(arr)} ; le trajet dure normalement ${dureeMin} min.`,
    };
  } });

// ---------- 5e ----------
exo({ id: 'm5-relatifs-altitudes', matiere: 'maths', niveaux: ['5e'], chapitre: 'Nombres relatifs', titre: 'Altitudes et profondeurs',
  gen() {
    const mont = rnd(800, 2900); const plong = -rnd(8, 45); const t1 = rnd(-12, 4); const t2 = t1 + rnd(5, 18);
    return {
      contexte: `Un randonneur est au sommet d’une montagne à ${fr(mont)} m d’altitude. Le même jour, une plongeuse est à ${plong} m (sous le niveau de la mer). Au sommet il fait ${t1} °C ; dans la vallée il fait ${t2} °C.`,
      question: 'Quelle est la différence d’altitude entre le randonneur et la plongeuse ? Quel est l’écart de température entre le sommet et la vallée ?',
      etapes: [
        { q: 'Placer 0, l’altitude du randonneur et celle de la plongeuse sur un axe vertical.', r: `${plong} &lt; 0 &lt; ${fr(mont)}` },
        { q: 'Calculer la différence d’altitude.', r: `${fr(mont)} − (${plong}) = ${fr(mont)} + ${-plong} = ${fr(mont - plong)} m` },
        { q: 'Calculer l’écart de température.', r: `${t2} − ${par(t1)} = ${t2 - t1} °C` },
      ],
      reponse: `Différence d’altitude : ${fr(mont - plong)} m ; écart de température : ${t2 - t1} °C.`,
    };
  } });

exo({ id: 'm5-relatifs-compte', matiere: 'maths', niveaux: ['5e', '4e'], chapitre: 'Nombres relatifs', titre: 'Le compte en banque',
  gen() {
    const s0 = rnd(20, 200); const ops = [['achat d’un jeu', -rnd(30, 70)], ['argent de poche', rnd(20, 50)], ['abonnement', -rnd(8, 20)], ['vente sur internet', rnd(10, 60)], ['facture', -rnd(60, 150)]];
    const choix = shuffle(ops).slice(0, 4); let s = s0; const etapes = [];
    choix.forEach(([n, v]) => { const av = s; s += v; etapes.push({ q: `Après « ${n} » (${v > 0 ? '+' : ''}${v} €) ?`, r: `${fr(av)} + ${par(v)} = ${fr(s)} €` }); });
    return {
      contexte: `Le compte de ${prenom()} affiche ${s0} € en début de mois. Opérations du mois :<ul>${choix.map(([n, v]) => `<li>${n} : ${v > 0 ? '+' : ''}${v} €</li>`).join('')}</ul>`,
      question: 'Quel est le solde à la fin du mois ? Le compte est-il à découvert ?',
      etapes: [...etapes, { q: 'Le compte est-il à découvert ?', r: s < 0 ? `Oui, le solde est négatif (${fr(s)} €).` : `Non, le solde est positif (${fr(s)} €).` }],
      reponse: `Solde final : ${fr(s)} €.`,
    };
  } });

exo({ id: 'm5-fractions-comparer', matiere: 'maths', niveaux: ['5e'], chapitre: 'Fractions', titre: 'Qui a lu le plus ?',
  gen() {
    const p1 = prenom(); let p2; do { p2 = prenom(); } while (p2 === p1);
    const d1 = pick([3, 4, 5, 6]); const k = pick([2, 3]); const d2 = d1 * k;
    let n1, n2; do { n1 = rnd(1, d1 - 1); n2 = rnd(1, d2 - 1); } while (n1 * k === n2);
    const pages = d2 * rnd(8, 20);
    const gagnant = n1 * k > n2 ? p1 : p2;
    return {
      contexte: `${p1} et ${p2} lisent le même roman de ${pages} pages. ${p1} en a lu ${fracTxt(n1, d1)}, ${p2} en a lu ${fracTxt(n2, d2)}.`,
      question: 'Qui a lu le plus de pages ? Combien de pages chacun a-t-il lues ?',
      etapes: [
        { q: 'Mettre les deux fractions au même dénominateur.', r: `${fracTxt(n1, d1)} = ${fracTxt(n1 * k, d2)} ; ${fracTxt(n2, d2)} reste ${fracTxt(n2, d2)}` },
        { q: 'Comparer.', r: `${n1 * k > n2 ? fracTxt(n1 * k, d2) + ' > ' + fracTxt(n2, d2) : fracTxt(n2, d2) + ' > ' + fracTxt(n1 * k, d2)} donc ${gagnant} a lu le plus.` },
        { q: `Combien de pages a lu ${p1} ?`, r: `${pages} ÷ ${d1} × ${n1} = ${(pages / d1) * n1} pages` },
        { q: `Combien de pages a lu ${p2} ?`, r: `${pages} ÷ ${d2} × ${n2} = ${(pages / d2) * n2} pages` },
      ],
      reponse: `${gagnant} a lu le plus : ${p1} ${(pages / d1) * n1} pages, ${p2} ${(pages / d2) * n2} pages.`,
    };
  } });

exo({ id: 'm5-litteral-perimetre', matiere: 'maths', niveaux: ['5e'], chapitre: 'Calcul littéral', titre: 'Le périmètre en fonction de x',
  gen() {
    const a = rnd(2, 9); const b = rnd(1, 6); const x0 = rnd(2, 8); const x1 = rnd(3, 9);
    const P = (x) => 2 * (x + a) + 2 * (2 * x);
    return {
      contexte: `Un rectangle a pour longueur x + ${a} et pour largeur 2x (en cm). Un carré a pour côté x + ${b}.`,
      question: `Exprimer le périmètre du rectangle en fonction de x et le simplifier. Calculer ce périmètre pour x = ${x0}. Le rectangle et le carré ont-ils le même périmètre pour x = ${x1} ?`,
      etapes: [
        { q: 'Écrire le périmètre du rectangle.', r: `P = 2 × (x + ${a}) + 2 × 2x` },
        { q: 'Développer et réduire.', r: `P = 2x + ${2 * a} + 4x = 6x + ${2 * a}` },
        { q: `Calculer P pour x = ${x0}.`, r: `6 × ${x0} + ${2 * a} = ${P(x0)} cm` },
        { q: 'Écrire le périmètre du carré.', r: `4 × (x + ${b}) = 4x + ${4 * b}` },
        { q: `Comparer pour x = ${x1}.`, r: `Rectangle : ${P(x1)} cm ; carré : ${4 * (x1 + b)} cm. ${P(x1) === 4 * (x1 + b) ? 'Ils sont égaux.' : 'Ils sont différents.'}` },
      ],
      reponse: `P = 6x + ${2 * a} ; pour x = ${x0}, P = ${P(x0)} cm. Pour x = ${x1} : ${P(x1)} cm contre ${4 * (x1 + b)} cm.`,
    };
  } });

exo({ id: 'm5-litteral-tester', matiere: 'maths', niveaux: ['5e', '4e'], chapitre: 'Calcul littéral', titre: 'Tester une égalité',
  gen() {
    const a = rnd(2, 5); const b = rnd(1, 9); const c = rnd(1, 4);
    // a x + b = c x + d, solution s
    const s = rnd(1, 6); const d = (a - c) * s + b;
    const t = s + pick([1, 2, -1]);
    const g = (x) => a * x + b; const h = (x) => c * x + d;
    return {
      contexte: `On considère l’égalité ${a}x + ${b} = ${c === 1 ? '' : c}x + ${d}.`,
      question: `Cette égalité est-elle vraie pour x = ${t} ? Pour x = ${s} ?`,
      etapes: [
        { q: `Calculer le membre de gauche pour x = ${t}.`, r: `${a} × ${par(t)} + ${b} = ${g(t)}` },
        { q: `Calculer le membre de droite pour x = ${t}.`, r: `${c} × ${par(t)} + ${d} = ${h(t)}` },
        { q: 'Conclure pour x = ' + t + '.', r: `${g(t)} ≠ ${h(t)} : l’égalité est fausse.` },
        { q: `Recommencer pour x = ${s}.`, r: `Gauche : ${g(s)} ; droite : ${h(s)}. L’égalité est vraie.` },
      ],
      reponse: `Fausse pour x = ${t}, vraie pour x = ${s}.`,
    };
  } });

exo({ id: 'm5-pourcentages-classe', matiere: 'maths', niveaux: ['5e', '4e'], chapitre: 'Pourcentages', titre: 'Le sondage de la classe',
  gen() {
    const N = pick([20, 25, 24, 30, 32]); const sports = [['football', 0], ['danse', 0], ['natation', 0], ['aucun sport', 0]];
    let reste = N; sports.forEach((s, i) => { s[1] = i === 3 ? reste : rnd(2, Math.floor(reste / 2)); reste -= s[1]; });
    const pc = (v) => fr((v / N) * 100, 1);
    return {
      contexte: `Dans une classe de ${N} élèves, on a demandé le sport pratiqué :<ul>${sports.map(([n, v]) => `<li>${n} : ${v} élèves</li>`).join('')}</ul>`,
      question: 'Calculer le pourcentage d’élèves pour chaque réponse (arrondi au dixième). Quel pourcentage d’élèves pratique un sport ?',
      etapes: [
        ...sports.map(([n, v]) => ({ q: `Pourcentage pour « ${n} » ?`, r: `${v} ÷ ${N} × 100 ≈ ${pc(v)} %` })),
        { q: 'Vérifier que le total fait 100 %.', r: 'La somme fait 100 % (aux arrondis près).' },
        { q: 'Pourcentage d’élèves qui pratiquent un sport ?', r: `${N - sports[3][1]} ÷ ${N} × 100 ≈ ${pc(N - sports[3][1])} %` },
      ],
      reponse: `${pc(N - sports[3][1])} % des élèves pratiquent un sport.`,
    };
  } });

exo({ id: 'm5-inegalite-triangulaire', matiere: 'maths', niveaux: ['5e'], chapitre: 'Angles et triangles', titre: 'Le triangle est-il constructible ?',
  gen() {
    const cas = Array.from({ length: 3 }, () => { const a = rnd(2, 12); const b = rnd(2, 12); const c = pick([a + b - rnd(1, 3), a + b, a + b + rnd(1, 4)]); return shuffle([a, b, Math.max(1, c)]); });
    const verdict = ([x, y, z]) => { const m = Math.max(x, y, z); const s = x + y + z - m; const somme = `${[x, y, z].filter((v, i, t) => i !== t.indexOf(m)).join(' + ')} = ${s}`; return s > m ? `${m} &lt; ${somme} : constructible.` : s === m ? `${m} = ${somme} : triangle aplati (points alignés).` : `${m} &gt; ${somme} : impossible.`; };
    return {
      contexte: `${prenom()} veut fabriquer des triangles avec des baguettes. Voici trois lots de longueurs (en cm) :<ul>${cas.map((c, i) => `<li>Lot ${i + 1} : ${c.join(' ; ')}</li>`).join('')}</ul>`,
      question: 'Pour chaque lot, peut-on construire un triangle ?',
      etapes: [
        { q: 'Rappeler l’inégalité triangulaire.', r: 'La plus grande longueur doit être strictement inférieure à la somme des deux autres.' },
        ...cas.map((c, i) => ({ q: `Lot ${i + 1} : comparer la plus grande longueur à la somme des deux autres.`, r: verdict(c) })),
      ],
      reponse: cas.map((c, i) => `Lot ${i + 1} : ${verdict(c)}`).join(' '),
    };
  } });

exo({ id: 'm5-angles-triangle', matiere: 'maths', niveaux: ['5e'], chapitre: 'Angles et triangles', titre: 'Le toit de la cabane',
  gen() {
    const a = rnd(25, 50);
    const sommet = 180 - 2 * a;
    return {
      contexte: `Le pignon du toit d’une cabane a la forme d’un triangle isocèle ABC de sommet A. Les angles à la base mesurent chacun ${a}°.`,
      question: 'Quelle est la mesure de l’angle au sommet ? Le triangle est-il aussi rectangle ?',
      etapes: [
        { q: 'Quelle est la somme des angles d’un triangle ?', r: '180°' },
        { q: 'Que sait-on des angles à la base d’un triangle isocèle ?', r: `Ils sont égaux : ${a}° chacun.` },
        { q: 'Calculer l’angle au sommet.', r: `180 − 2 × ${a} = ${sommet}°` },
        { q: 'Le triangle est-il rectangle ?', r: sommet === 90 ? 'Oui, l’angle au sommet est droit.' : `Non, aucun angle ne mesure 90°.` },
      ],
      reponse: `Angle au sommet : ${sommet}°.`,
    };
  } });

exo({ id: 'm5-aire-triangle-para', matiere: 'maths', niveaux: ['5e'], chapitre: 'Périmètres et aires', titre: 'Le terrain de la commune',
  gen() {
    const b = rnd(20, 60); const h = rnd(10, 40); const bt = rnd(10, 30); const ht = rnd(8, 25);
    const A1 = b * h; const A2 = (bt * ht) / 2; const prix = pick([12, 15, 25, 30]);
    return {
      contexte: `Une commune possède un terrain formé d’un parallélogramme (base ${b} m, hauteur ${h} m) accolé à un triangle (base ${bt} m, hauteur ${ht} m). Elle veut le vendre ${prix} € le m².`,
      question: 'Quelle est l’aire du terrain et quel est son prix de vente ?',
      etapes: [
        { q: 'Formule de l’aire d’un parallélogramme ?', r: 'base × hauteur' },
        { q: 'Aire du parallélogramme ?', r: `${b} × ${h} = ${fr(A1)} m²` },
        { q: 'Formule de l’aire d’un triangle ?', r: 'base × hauteur ÷ 2' },
        { q: 'Aire du triangle ?', r: `${bt} × ${ht} ÷ 2 = ${fr(A2)} m²` },
        { q: 'Aire totale et prix ?', r: `${fr(A1)} + ${fr(A2)} = ${fr(A1 + A2)} m² ; ${fr(A1 + A2)} × ${prix} = ${eur((A1 + A2) * prix)}` },
      ],
      reponse: `Aire : ${fr(A1 + A2)} m² ; prix : ${eur((A1 + A2) * prix)}.`,
    };
  } });

exo({ id: 'm5-volume-cylindre', matiere: 'maths', niveaux: ['5e', '4e'], chapitre: 'Volumes', titre: 'La boîte de conserve',
  gen() {
    const r = pick([3, 3.5, 4, 5]); const h = pick([8, 10, 11, 12]); const V = Math.PI * r * r * h;
    return {
      contexte: `Une boîte de conserve est un cylindre de rayon ${fr(r)} cm et de hauteur ${h} cm. L’étiquette indique « 400 mL ».`,
      question: 'Calculer le volume de la boîte. L’étiquette est-elle cohérente ?',
      etapes: [
        { q: 'Formule du volume d’un cylindre ?', r: 'V = π × r² × h' },
        { q: 'Calculer l’aire de la base.', r: `π × ${fr(r)}² ≈ ${fr(Math.PI * r * r)} cm²` },
        { q: 'Calculer le volume.', r: `${fr(Math.PI * r * r)} × ${h} ≈ ${fr(V, 1)} cm³` },
        { q: 'Convertir en mL (1 cm³ = 1 mL) et comparer.', r: `≈ ${fr(V, 0)} mL ; ${V >= 400 ? 'la boîte peut contenir 400 mL.' : 'la boîte ne peut pas contenir 400 mL.'}` },
      ],
      reponse: `V ≈ ${fr(V, 0)} cm³ = ${fr(V, 0)} mL.`,
    };
  } });

exo({ id: 'm5-moyenne-bulletin', matiere: 'maths', niveaux: ['5e', '4e', '3e'], chapitre: 'Statistiques', titre: 'Le bulletin trimestriel',
  gen() {
    const p = prenom(); const notes = [[rnd(8, 18), 1], [rnd(6, 17), 2], [rnd(9, 19), 1], [rnd(7, 16), 3]];
    const sc = notes.reduce((s, [n, c]) => s + n * c, 0); const sco = notes.reduce((s, [, c]) => s + c, 0);
    const moy = sc / sco; const vise = Math.ceil(moy) + 1; const coefNew = 2;
    const besoin = vise * (sco + coefNew) - sc;
    const nb = besoin / coefNew;
    return {
      contexte: `Notes de ${p} en maths ce trimestre :<ul>${notes.map(([n, c]) => `<li>${n}/20 (coefficient ${c})</li>`).join('')}</ul>`,
      question: `Calculer la moyenne de ${p}. Quelle note faut-il obtenir au prochain contrôle (coefficient ${coefNew}) pour avoir ${vise} de moyenne ?`,
      etapes: [
        { q: 'Calculer la somme des notes multipliées par leur coefficient.', r: notes.map(([n, c]) => `${n} × ${c}`).join(' + ') + ` = ${sc}` },
        { q: 'Calculer la somme des coefficients.', r: `${sco}` },
        { q: 'Calculer la moyenne.', r: `${sc} ÷ ${sco} ≈ ${fr(moy)}` },
        { q: `Écrire l’équation pour atteindre ${vise} : (${sc} + ${coefNew}n) ÷ ${sco + coefNew} = ${vise}.`, r: `${sc} + ${coefNew}n = ${vise * (sco + coefNew)}` },
        { q: 'Résoudre.', r: `n = (${vise * (sco + coefNew)} − ${sc}) ÷ ${coefNew} = ${fr(nb)}` + (nb > 20 ? ' : impossible, c’est plus que 20 !' : '') },
      ],
      reponse: `Moyenne ≈ ${fr(moy)} ; il faut ${fr(nb)}/20${nb > 20 ? ' (impossible)' : ''}.`,
    };
  } });

exo({ id: 'm5-proba-de', matiere: 'maths', niveaux: ['5e', '4e', '3e'], chapitre: 'Probabilités', titre: 'Le jeu de dé',
  gen() {
    const faces = pick([6, 8, 12]); const mult = pick([2, 3]);
    const pairs = Math.floor(faces / 2); const mults = Math.floor(faces / mult); const sup = rnd(2, faces - 2);
    const nsup = faces - sup;
    return {
      contexte: `On lance un dé équilibré à ${faces} faces numérotées de 1 à ${faces}.`,
      question: `Quelle est la probabilité d’obtenir : a) un nombre pair ; b) un multiple de ${mult} ; c) un nombre strictement supérieur à ${sup} ?`,
      etapes: [
        { q: 'Combien y a-t-il d’issues possibles ? Sont-elles équiprobables ?', r: `${faces} issues, équiprobables car le dé est équilibré.` },
        { q: 'Combien d’issues sont paires ?', r: `${pairs} ; P = ${fracTxt(pairs, faces)} = ${frac(pairs, faces)}` },
        { q: `Combien d’issues sont des multiples de ${mult} ?`, r: `${mults} ; P = ${fracTxt(mults, faces)} = ${frac(mults, faces)}` },
        { q: `Combien d’issues sont supérieures à ${sup} ?`, r: `${nsup} ; P = ${fracTxt(nsup, faces)} = ${frac(nsup, faces)}` },
      ],
      reponse: `a) ${frac(pairs, faces)} ; b) ${frac(mults, faces)} ; c) ${frac(nsup, faces)}.`,
    };
  } });

// ---------- 4e ----------
exo({ id: 'm4-relatifs-produits', matiere: 'maths', niveaux: ['4e'], chapitre: 'Nombres relatifs', titre: 'Le quiz à points',
  gen() {
    const bonne = rnd(3, 5); const mauv = -rnd(1, 3); const nb = rnd(3, 9); const nm = rnd(2, 8); const ns = 20 - nb - nm;
    const total = nb * bonne + nm * mauv;
    return {
      contexte: `Dans un quiz de 20 questions, une bonne réponse rapporte ${bonne} points, une mauvaise réponse en retire ${-mauv}, une question sans réponse vaut 0. ${prenom()} a ${nb} bonnes réponses, ${nm} mauvaises et ${ns} sans réponse.`,
      question: 'Quel est son score ? Combien de bonnes réponses aurait-il fallu au minimum pour avoir un score positif avec ce nombre de mauvaises réponses ?',
      etapes: [
        { q: 'Points des bonnes réponses ?', r: `${nb} × ${bonne} = ${nb * bonne}` },
        { q: 'Points des mauvaises réponses ?', r: `${nm} × (${mauv}) = ${nm * mauv}` },
        { q: 'Score total ?', r: `${nb * bonne} + (${nm * mauv}) = ${total}` },
        { q: `Combien de bonnes réponses pour compenser ${nm * mauv} points ?`, r: `Il faut plus de ${-nm * mauv} ÷ ${bonne} ≈ ${fr(-nm * mauv / bonne)}, donc au moins ${Math.floor(-nm * mauv / bonne) + 1} bonnes réponses.` },
      ],
      reponse: `Score : ${total} points.`,
    };
  } });

exo({ id: 'm4-fractions-recette', matiere: 'maths', niveaux: ['4e'], chapitre: 'Fractions', titre: 'La bouteille de jus',
  gen() {
    let d, n, d2, n2, verre, reste, bu, fin;
    do {
      d = pick([3, 4, 5]); n = rnd(1, d - 1); d2 = pick([2, 3, 4]); n2 = rnd(1, d2 - 1); verre = new Q(1, pick([4, 5, 8, 10]));
      reste = new Q(1).sub(new Q(n, d)); bu = reste.mul(new Q(n2, d2)); fin = reste.sub(bu);
    } while (fin.div(verre).val() < 1);
    const nbVerres = Math.floor(fin.div(verre).val());
    return {
      contexte: `Une bouteille de 1 L de jus est pleine. Au petit-déjeuner, on en boit ${fracTxt(n, d)}. Au goûter, on boit ${fracTxt(n2, d2)} de ce qui restait. Un verre contient ${verre.html()} L.`,
      question: 'Quelle fraction de litre reste-t-il ? Combien de verres pleins peut-on encore servir ?',
      etapes: [
        { q: 'Que reste-t-il après le petit-déjeuner ?', r: `1 − ${fracTxt(n, d)} = ${reste.html()} L` },
        { q: 'Combien boit-on au goûter ?', r: `${fracTxt(n2, d2)} × ${reste.html()} = ${bu.html()} L` },
        { q: 'Que reste-t-il ?', r: `${reste.html()} − ${bu.html()} = ${fin.html()} L` },
        { q: 'Combien de verres ?', r: `${fin.html()} ÷ ${verre.html()} = ${fin.div(verre).html()} donc ${nbVerres} verre${nbVerres > 1 ? 's pleins' : ' plein'}.` },
      ],
      reponse: `Il reste ${fin.html()} L, soit ${nbVerres} verre${nbVerres > 1 ? 's pleins' : ' plein'}.`,
    };
  } });

exo({ id: 'm4-puissances-bacteries', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Puissances', titre: 'La colonie de bactéries',
  gen() {
    const t = pick([20, 30]); const h = rnd(3, 6); const n = (60 / t) * h; const N0 = pick([1, 2, 3, 5]);
    const N = N0 * 2 ** n;
    return {
      contexte: `Une bactérie se divise en deux toutes les ${t} minutes. On place ${N0} bactérie${N0 > 1 ? 's' : ''} dans un milieu favorable.`,
      question: `Combien de bactéries y aura-t-il au bout de ${h} heures ? Écrire le résultat avec une puissance de 2, puis en notation scientifique.`,
      etapes: [
        { q: `Combien de divisions en ${h} heures ?`, r: `${h} × 60 ÷ ${t} = ${n} divisions` },
        { q: 'Par combien le nombre de bactéries est-il multiplié ?', r: `2<sup>${n}</sup>` },
        { q: 'Nombre de bactéries ?', r: `${N0} × 2<sup>${n}</sup> = ${fr(N)}` },
        { q: 'Écrire en notation scientifique.', r: sig(N, 3).includes('×') ? `≈ ${sig(N, 3)}` : `≈ ${sci(N / 10 ** Math.floor(Math.log10(N)), Math.floor(Math.log10(N)))}` },
      ],
      reponse: `${N0} × 2<sup>${n}</sup> = ${fr(N)} bactéries.`,
    };
  } });

exo({ id: 'm4-puissances-prefixes', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Puissances', titre: 'Le stockage du téléphone',
  gen() {
    const go = pick([64, 128, 256]); const photo = pick([3, 4, 5]); const video = pick([150, 300, 500]);
    const nbPh = rnd(1200, 4000); const nbVid = rnd(20, 80);
    const occ = nbPh * photo * 1e6 + nbVid * video * 1e6; const libre = go * 1e9 - occ;
    return {
      contexte: `Un téléphone a une mémoire de ${go} Go (1 Go = 10<sup>9</sup> octets). Une photo occupe ${photo} Mo et une vidéo ${video} Mo (1 Mo = 10<sup>6</sup> octets). Il contient ${fr(nbPh)} photos et ${nbVid} vidéos.`,
      question: 'Quelle place reste-t-il, en Go ? Combien de photos supplémentaires peut-on encore prendre ?',
      etapes: [
        { q: 'Place occupée par les photos, en octets (notation scientifique) ?', r: `${fr(nbPh)} × ${photo} × 10<sup>6</sup> = ${sig(nbPh * photo * 1e6, 4)} octets` },
        { q: 'Place occupée par les vidéos ?', r: `${nbVid} × ${video} × 10<sup>6</sup> = ${sig(nbVid * video * 1e6, 4)} octets` },
        { q: 'Place totale occupée, en Go ?', r: `${fr(occ / 1e9, 3)} Go` },
        { q: 'Place libre ?', r: `${go} − ${fr(occ / 1e9, 3)} = ${fr(libre / 1e9, 3)} Go` },
        { q: 'Combien de photos en plus ?', r: `${fr(libre / 1e6)} ÷ ${photo} ≈ ${fr(Math.floor(libre / 1e6 / photo))} photos` },
      ],
      reponse: `Il reste ${fr(libre / 1e9, 3)} Go, soit environ ${fr(Math.floor(libre / 1e6 / photo))} photos.`,
    };
  } });

exo({ id: 'm4-programme-calcul', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Calcul littéral', titre: 'Le programme de calcul',
  gen() {
    const a = rnd(2, 7); const b = rnd(2, 5); const x0 = rnd(2, 9);
    // choisir x, ajouter a, multiplier par b, soustraire b*a  => b x
    const r = (x) => (x + a) * b - a * b;
    return {
      contexte: `Voici un programme de calcul :<ul><li>Choisir un nombre.</li><li>Lui ajouter ${a}.</li><li>Multiplier le résultat par ${b}.</li><li>Soustraire ${a * b}.</li></ul>`,
      question: `Appliquer ce programme à ${x0}, puis à −3. Que remarque-t-on ? Le démontrer.`,
      etapes: [
        { q: `Appliquer le programme à ${x0}.`, r: `${x0} + ${a} = ${x0 + a} ; ${x0 + a} × ${b} = ${(x0 + a) * b} ; ${(x0 + a) * b} − ${a * b} = ${r(x0)}` },
        { q: 'Appliquer le programme à −3.', r: `−3 + ${a} = ${-3 + a} ; ${par(-3 + a)} × ${b} = ${(-3 + a) * b} ; ${par((-3 + a) * b)} − ${a * b} = ${r(-3)}` },
        { q: 'Que remarque-t-on ?', r: `Le résultat est ${b} fois le nombre de départ.` },
        { q: 'On note x le nombre de départ. Exprimer le résultat en fonction de x.', r: `(x + ${a}) × ${b} − ${a * b}` },
        { q: 'Développer et réduire.', r: `${b}x + ${a * b} − ${a * b} = ${b}x` },
      ],
      reponse: `Le programme donne toujours ${b} fois le nombre choisi : (x + ${a}) × ${b} − ${a * b} = ${b}x.`,
    };
  } });

exo({ id: 'm4-equation-ages', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Équations', titre: 'L’âge de la mère',
  gen() {
    const e = rnd(6, 14); const k = pick([3, 4]); const m = k * e; const n = rnd(4, 12);
    const p = prenom();
    // dans n ans, mère = ? fois enfant? On donne somme des âges
    const somme = m + e;
    return {
      contexte: `Aujourd’hui, la mère de ${p} a ${k} fois l’âge de ${p}. La somme de leurs âges est ${somme} ans.`,
      question: `Quels sont leurs âges ? Quel âge aura ${p} quand sa mère aura ${m + n} ans ?`,
      etapes: [
        { q: `On note x l’âge de ${p}. Exprimer l’âge de sa mère.`, r: `${k}x` },
        { q: 'Écrire l’équation.', r: `x + ${k}x = ${somme}` },
        { q: 'Résoudre.', r: `${k + 1}x = ${somme} donc x = ${somme} ÷ ${k + 1} = ${e}` },
        { q: 'Âge de la mère ?', r: `${k} × ${e} = ${m} ans` },
        { q: `Quand la mère aura ${m + n} ans ?`, r: `Dans ${n} ans, ${p} aura ${e} + ${n} = ${e + n} ans.` },
        { q: 'Vérifier.', r: `${e} + ${m} = ${somme} ✓` },
      ],
      reponse: `${p} a ${e} ans, sa mère ${m} ans ; ${p} aura ${e + n} ans.`,
    };
  } });

exo({ id: 'm4-equation-forfaits', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Équations', titre: 'Les deux forfaits de cinéma',
  gen() {
    const a = pick([9, 10, 11, 12]); const abo = pick([20, 24, 30, 36]); const b = a - pick([3, 4, 5, 6]);
    const x = abo / (a - b);
    return {
      contexte: `Un cinéma propose deux tarifs : <br>• Tarif A : ${a} € la séance ;<br>• Tarif B : abonnement de ${abo} € par an, puis ${b} € la séance.`,
      question: 'À partir de combien de séances le tarif B est-il plus avantageux ?',
      etapes: [
        { q: 'On note x le nombre de séances. Exprimer le prix avec le tarif A.', r: `${a}x` },
        { q: 'Exprimer le prix avec le tarif B.', r: `${abo} + ${b}x` },
        { q: 'Résoudre l’équation : les deux tarifs sont égaux.', r: `${a}x = ${abo} + ${b}x donc ${a - b}x = ${abo} donc x = ${fr(x)}` },
        { q: 'Conclure.', r: Number.isInteger(x) ? `Pour ${x} séances, les prix sont égaux ; à partir de ${x + 1} séances, B est moins cher.` : `B est moins cher à partir de ${Math.ceil(x)} séances.` },
      ],
      reponse: `Le tarif B devient plus avantageux à partir de ${Number.isInteger(x) ? x + 1 : Math.ceil(x)} séances.`,
    };
  } });

exo({ id: 'm4-pythagore-ecran', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Théorème de Pythagore', titre: 'La taille de l’écran',
  gen() {
    const pouces = pick([32, 40, 43, 50, 55, 65]); const diag = pouces * 2.54;
    const L = diag * 16 / Math.sqrt(16 * 16 + 9 * 9); const l = diag * 9 / Math.sqrt(16 * 16 + 9 * 9);
    const L1 = Math.round(L); const l1 = Math.round(l); const d = Math.sqrt(L1 * L1 + l1 * l1);
    const meuble = pick([Math.round(L) - 3, Math.round(L) + 5]);
    return {
      contexte: `Un vendeur annonce une télévision de ${pouces} pouces. L’écran mesure ${L1} cm de large et ${l1} cm de haut. On rappelle que 1 pouce = 2,54 cm et que la taille annoncée correspond à la diagonale de l’écran.`,
      question: `La diagonale annoncée est-elle correcte ? La télé tient-elle sur un meuble de ${meuble} cm de large ?`,
      etapes: [
        { q: 'Dans quel triangle se place-t-on ?', r: 'Le triangle formé par la largeur, la hauteur et la diagonale est rectangle.' },
        { q: 'Appliquer le théorème de Pythagore.', r: `d² = ${L1}² + ${l1}² = ${fr(L1 * L1)} + ${fr(l1 * l1)} = ${fr(L1 * L1 + l1 * l1)}` },
        { q: 'Calculer la diagonale.', r: `d = √${fr(L1 * L1 + l1 * l1)} ≈ ${fr(d, 1)} cm` },
        { q: 'Convertir en pouces.', r: `${fr(d, 1)} ÷ 2,54 ≈ ${fr(d / 2.54, 1)} pouces : cela correspond bien aux ${pouces} pouces annoncés.` },
        { q: 'Comparer avec le meuble.', r: L1 <= meuble ? `${L1} ≤ ${meuble} : oui, elle tient.` : `${L1} > ${meuble} : non, elle dépasse.` },
      ],
      reponse: `Diagonale ≈ ${fr(d / 2.54, 1)} pouces ; ${L1 <= meuble ? 'elle tient sur le meuble' : 'elle ne tient pas sur le meuble'}.`,
    };
  } });

exo({ id: 'm4-pythagore-reciproque', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Théorème de Pythagore', titre: 'Le mur est-il droit ?',
  gen() {
    const k = pick([20, 30, 40, 50]); const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]);
    const ok = Math.random() < 0.5; const AB = a * k; const AC = b * k; const BC = ok ? c * k : c * k + pick([-3, 4, 5]);
    return {
      contexte: `Un maçon veut vérifier qu’un mur est bien perpendiculaire au sol. Il marque un point A au pied du mur, un point B sur le mur à ${AB} cm de A, et un point C au sol à ${AC} cm de A. Il mesure BC = ${BC} cm.`,
      question: 'Le mur est-il perpendiculaire au sol ?',
      etapes: [
        { q: 'Quel est le plus grand côté du triangle ABC ?', r: `[BC], qui mesure ${BC} cm.` },
        { q: 'Calculer BC².', r: `${BC}² = ${fr(BC * BC)}` },
        { q: 'Calculer AB² + AC².', r: `${AB}² + ${AC}² = ${fr(AB * AB)} + ${fr(AC * AC)} = ${fr(AB * AB + AC * AC)}` },
        { q: 'Conclure avec le théorème de Pythagore (ou sa réciproque).', r: ok ? 'BC² = AB² + AC², donc d’après la réciproque, ABC est rectangle en A : le mur est droit.' : 'BC² ≠ AB² + AC², donc d’après le théorème de Pythagore (contraposée), ABC n’est pas rectangle : le mur n’est pas droit.' },
      ],
      reponse: ok ? 'Le mur est perpendiculaire au sol.' : 'Le mur n’est pas perpendiculaire au sol.',
    };
  } });

exo({ id: 'm4-quatrieme-conso', matiere: 'maths', niveaux: ['4e'], chapitre: 'Proportionnalité', titre: 'La consommation de la voiture',
  gen() {
    const c = pick([4.8, 5.5, 6.2, 6.8, 7.5]); const d = rnd(250, 900); const prixL = pick([1.72, 1.79, 1.85, 1.92]);
    const reservoir = pick([40, 45, 50, 55]);
    const L = (c * d) / 100; const auto = (reservoir * 100) / c;
    return {
      contexte: `Une voiture consomme ${fr(c)} L d’essence pour 100 km. Le litre coûte ${eur(prixL)}. Le réservoir contient ${reservoir} L. La famille part en vacances à ${d} km.`,
      question: 'Combien coûtera l’essence pour l’aller ? Pourra-t-on faire l’aller avec un seul plein ?',
      etapes: [
        { q: 'Recopier et compléter le tableau : 100 km → ' + fr(c) + ` L ; ${d} km → ? L`, r: `${d} × ${fr(c)} ÷ 100 = ${fr(L)} L` },
        { q: 'Prix de l’essence ?', r: `${fr(L)} × ${fr(prixL)} ≈ ${eur(L * prixL)}` },
        { q: 'Distance parcourue avec un plein ?', r: `${reservoir} × 100 ÷ ${fr(c)} ≈ ${fr(auto, 0)} km` },
        { q: 'Conclure.', r: auto >= d ? 'Oui, un plein suffit.' : 'Non, il faudra s’arrêter faire le plein.' },
      ],
      reponse: `Coût ≈ ${eur(L * prixL)} ; autonomie ≈ ${fr(auto, 0)} km.`,
    };
  } });

exo({ id: 'm4-volume-cone', matiere: 'maths', niveaux: ['4e', '3e'], chapitre: 'Volumes', titre: 'Le cornet de glace et la pyramide',
  gen() {
    const r = pick([2.5, 3, 3.5]); const h = pick([9, 10, 12]); const Vc = (Math.PI * r * r * h) / 3;
    const c = rnd(20, 35); const hp = rnd(15, 30); const Vp = (c * c * hp) / 3;
    return {
      contexte: `1) Un cornet de glace est un cône de rayon ${fr(r)} cm et de hauteur ${h} cm.<br>2) Un presse-papier en verre est une pyramide à base carrée de côté ${c} mm et de hauteur ${hp} mm.`,
      question: 'Calculer le volume du cornet (en cm³, puis en mL) et celui du presse-papier (en cm³).',
      etapes: [
        { q: 'Formule du volume d’un cône et d’une pyramide ?', r: 'V = aire de la base × hauteur ÷ 3' },
        { q: 'Volume du cornet ?', r: `π × ${fr(r)}² × ${h} ÷ 3 ≈ ${fr(Vc, 1)} cm³ ≈ ${fr(Vc, 0)} mL` },
        { q: 'Aire de la base du presse-papier ?', r: `${c} × ${c} = ${c * c} mm²` },
        { q: 'Volume du presse-papier ?', r: `${c * c} × ${hp} ÷ 3 = ${fr(Vp)} mm³ = ${fr(Vp / 1000, 3)} cm³` },
      ],
      reponse: `Cornet ≈ ${fr(Vc, 1)} cm³ ; presse-papier ≈ ${fr(Vp / 1000, 3)} cm³.`,
    };
  } });

// ---------- 3e ----------
exo({ id: 'm3-arith-carres', matiere: 'maths', niveaux: ['3e'], chapitre: 'Arithmétique', titre: 'Le carrelage de la terrasse',
  gen() {
    const g = pick([15, 20, 25, 30, 40, 45, 60]); const a = g * pick([5, 7, 8, 9, 11]); const b = g * pick([3, 4, 6, 7]);
    const L = Math.max(a, b); const l = Math.min(a, b); const G = pgcd(L, l);
    return {
      contexte: `On veut recouvrir une terrasse rectangulaire de ${L} cm sur ${l} cm avec des dalles carrées identiques, sans découpe. On veut les dalles les plus grandes possibles.`,
      question: 'Quelle est la taille des dalles et combien en faut-il ?',
      etapes: [
        { q: 'Pourquoi le côté d’une dalle doit-il diviser ' + L + ' et ' + l + ' ?', r: 'Pour qu’il y ait un nombre entier de dalles dans la longueur et dans la largeur.' },
        { q: `Décomposer ${L} et ${l} en produit de facteurs premiers.`, r: `${L} = ${decomp(L)} ; ${l} = ${decomp(l)}` },
        { q: 'Calculer leur PGCD.', r: `PGCD(${L} ; ${l}) = ${G}` },
        { q: 'Combien de dalles dans la longueur et la largeur ?', r: `${L} ÷ ${G} = ${L / G} et ${l} ÷ ${G} = ${l / G}` },
        { q: 'Nombre total de dalles ?', r: `${L / G} × ${l / G} = ${(L / G) * (l / G)}` },
      ],
      reponse: `Dalles de ${G} cm de côté ; il en faut ${(L / G) * (l / G)}.`,
    };
  } });

exo({ id: 'm3-arith-premiers', matiere: 'maths', niveaux: ['3e'], chapitre: 'Arithmétique', titre: 'Simplifier avec les nombres premiers',
  gen() {
    const ps = [2, 3, 5, 7]; const commun = pick([6, 10, 14, 15, 21, 12, 18]);
    let x, y; do { x = pick(ps) * pick([1, 2, 3, 5, 7, 11]); y = pick(ps) * pick([1, 2, 3, 5, 7, 13]); } while (pgcd(x, y) !== 1 || x === y);
    const n = commun * x; const d = commun * y;
    return {
      contexte: `On considère la fraction ${fracTxt(n, d)}.`,
      question: 'Décomposer le numérateur et le dénominateur en produits de facteurs premiers, puis rendre la fraction irréductible.',
      etapes: [
        { q: `Décomposer ${n}.`, r: `${n} = ${decomp(n)}` },
        { q: `Décomposer ${d}.`, r: `${d} = ${decomp(d)}` },
        { q: 'Repérer les facteurs communs.', r: `Le facteur commun est ${decomp(pgcd(n, d))} = ${pgcd(n, d)}.` },
        { q: 'Simplifier.', r: `${fracTxt(n, d)} = ${frac(n, d)}` },
      ],
      reponse: `${fracTxt(n, d)} = ${frac(n, d)}`,
    };
  } });

exo({ id: 'm3-fonction-image', matiere: 'maths', niveaux: ['3e', '2nde'], chapitre: 'Fonctions', titre: 'Image et antécédent',
  gen() {
    const a = rnd(1, 5); const b = rnd(-6, 6);
    const f = (x) => x * x - a * x + b;
    const x1 = rnd(-4, 5); const x2 = rnd(-3, 3);
    // antécédents de b : x(x-a)=0 → 0 et a
    return {
      contexte: `Soit f la fonction définie par f(x) = x² − ${a === 1 ? '' : a}x${terme(b)}.`,
      question: `Calculer l’image de ${x1} et de ${x2} par f. Déterminer les antécédents de ${b} par f.`,
      etapes: [
        { q: `Calculer f(${x1}).`, r: `${par(x1)}² − ${a} × ${par(x1)}${terme(b)} = ${x1 * x1} ${-a * x1 >= 0 ? '+ ' + -a * x1 : '− ' + a * x1}${terme(b)} = ${f(x1)}` },
        { q: `Calculer f(${x2}).`, r: `${par(x2)}² − ${a} × ${par(x2)}${terme(b)} = ${f(x2)}` },
        { q: `Écrire l’équation f(x) = ${b}.`, r: `x² − ${a === 1 ? '' : a}x${terme(b)} = ${b}, donc x² − ${a === 1 ? '' : a}x = 0` },
        { q: 'Factoriser et résoudre (produit nul).', r: `x(x − ${a}) = 0 donc x = 0 ou x = ${a}` },
      ],
      reponse: `f(${x1}) = ${f(x1)} ; f(${x2}) = ${f(x2)} ; les antécédents de ${b} sont 0 et ${a}.`,
    };
  } });

exo({ id: 'm3-fonction-tarifs', matiere: 'maths', niveaux: ['3e'], chapitre: 'Fonctions', titre: 'La location de vélos',
  gen() {
    const fixe = pick([5, 8, 10]); const h = pick([2, 2.5, 3]); const forfait = pick([18, 20, 25]);
    const f = (x) => fixe + h * x; const t = rnd(2, 9); const egal = (forfait - fixe) / h;
    return {
      contexte: `Un loueur de vélos propose : formule 1 : ${fixe} € de frais puis ${eur(h)} par heure ; formule 2 : forfait de ${forfait} € la journée. On note f(x) le prix de la formule 1 pour x heures.`,
      question: `Exprimer f(x). Calculer f(${t}). Pour quelles durées la formule 1 est-elle la moins chère ?`,
      etapes: [
        { q: 'Exprimer f(x).', r: `f(x) = ${fr(h)}x + ${fixe}` },
        { q: `Calculer f(${t}).`, r: `${fr(h)} × ${t} + ${fixe} = ${eur(f(t))}` },
        { q: 'Quelle est la nature de f ?', r: 'Fonction affine (sa représentation est une droite).' },
        { q: `Résoudre f(x) = ${forfait}.`, r: `${fr(h)}x + ${fixe} = ${forfait} donc x = ${forfait - fixe} ÷ ${fr(h)} = ${fr(egal)}` },
        { q: 'Conclure.', r: `La formule 1 est moins chère pour une durée inférieure à ${fr(egal)} h.` },
      ],
      reponse: `f(x) = ${fr(h)}x + ${fixe} ; f(${t}) = ${eur(f(t))} ; formule 1 moins chère en dessous de ${fr(egal)} h.`,
    };
  } });

exo({ id: 'm3-thales-ombre', matiere: 'maths', niveaux: ['3e'], chapitre: 'Théorème de Thalès', titre: 'L’ombre de l’arbre',
  gen() {
    const taille = pick([1.6, 1.7, 1.75, 1.8]); const ombreP = pick([1.2, 1.5, 2, 2.4]); const dist = rnd(6, 18);
    const ombreA = ombreP + dist; const hA = (taille * ombreA) / ombreP;
    return {
      contexte: `Pour mesurer un arbre, ${prenom()} (${fr(taille)} m) se place de sorte que le bout de son ombre coïncide avec celui de l’ombre de l’arbre. Son ombre mesure ${fr(ombreP)} m et ses pieds sont à ${dist} m du pied de l’arbre. L’arbre et la personne sont verticaux.`,
      question: 'Quelle est la hauteur de l’arbre ?',
      etapes: [
        { q: 'Faire un schéma : où se trouvent les droites parallèles ?', r: 'La personne et l’arbre sont tous deux perpendiculaires au sol, donc parallèles.' },
        { q: 'Longueur de l’ombre de l’arbre ?', r: `${fr(ombreP)} + ${dist} = ${fr(ombreA)} m` },
        { q: 'Écrire l’égalité de Thalès.', r: `hauteur de l’arbre ÷ ${fr(taille)} = ${fr(ombreA)} ÷ ${fr(ombreP)}` },
        { q: 'Calculer la hauteur.', r: `${fr(taille)} × ${fr(ombreA)} ÷ ${fr(ombreP)} ≈ ${fr(hA, 1)} m` },
      ],
      reponse: `L’arbre mesure environ ${fr(hA, 1)} m.`,
    };
  } });

exo({ id: 'm3-thales-reciproque', matiere: 'maths', niveaux: ['3e'], chapitre: 'Théorème de Thalès', titre: 'Les étagères sont-elles parallèles ?',
  gen() {
    const ok = Math.random() < 0.5; const OA = rnd(20, 40); const k = pick([1.5, 2, 2.5]); const OB = OA * k;
    const OC = rnd(25, 45); const OD = ok ? OC * k : OC * k + pick([-4, 3, 5]);
    return {
      contexte: `Un meuble est soutenu par deux montants qui se croisent en O. Sur le premier montant, on a OA = ${fr(OA)} cm et OB = ${fr(OB)} cm ; sur le second, OC = ${fr(OC)} cm et OD = ${fr(OD)} cm (A et B du même côté de O, C et D aussi). Les étagères sont les segments [AC] et [BD].`,
      question: 'Les étagères sont-elles parallèles ?',
      etapes: [
        { q: 'Calculer OA ÷ OB.', r: `${fr(OA)} ÷ ${fr(OB)} ≈ ${fr(OA / OB, 4)}` },
        { q: 'Calculer OC ÷ OD.', r: `${fr(OC)} ÷ ${fr(OD)} ≈ ${fr(OC / OD, 4)}` },
        { q: 'Conclure.', r: ok ? 'Les rapports sont égaux et les points sont dans le même ordre : d’après la réciproque du théorème de Thalès, (AC) // (BD).' : 'Les rapports sont différents : d’après le théorème de Thalès (contraposée), les étagères ne sont pas parallèles.' },
      ],
      reponse: ok ? 'Oui, les étagères sont parallèles.' : 'Non, les étagères ne sont pas parallèles.',
    };
  } });

exo({ id: 'm3-trigo-tour', matiere: 'maths', niveaux: ['3e', '2nde'], chapitre: 'Trigonométrie', titre: 'La hauteur de la tour',
  gen() {
    const d = rnd(20, 80); const a = rnd(25, 60); const oeil = 1.6; const h = d * Math.tan(rad(a)) + oeil;
    return {
      contexte: `Un géomètre se place à ${d} m du pied d’une tour. Il vise le sommet avec un appareil placé à ${fr(oeil)} m du sol ; l’angle de visée avec l’horizontale est de ${a}°.`,
      question: 'Quelle est la hauteur de la tour (au décimètre près) ?',
      etapes: [
        { q: 'Identifier le triangle rectangle et ses côtés par rapport à l’angle.', r: `Le côté adjacent mesure ${d} m (distance horizontale), le côté opposé est la hauteur au-dessus de l’appareil.` },
        { q: 'Quelle formule utiliser ?', r: 'tan(angle) = opposé ÷ adjacent' },
        { q: 'Calculer la hauteur au-dessus de l’appareil.', r: `${d} × tan(${a}°) ≈ ${fr(d * Math.tan(rad(a)), 1)} m` },
        { q: 'Hauteur de la tour ?', r: `${fr(d * Math.tan(rad(a)), 1)} + ${fr(oeil)} ≈ ${fr(h, 1)} m` },
      ],
      reponse: `La tour mesure environ ${fr(h, 1)} m.`,
    };
  } });

exo({ id: 'm3-trigo-rampe', matiere: 'maths', niveaux: ['3e'], chapitre: 'Trigonométrie', titre: 'La rampe d’accès',
  gen() {
    const h = pick([0.3, 0.4, 0.5, 0.6]); const L = pick([4, 5, 6, 8, 10]); const a = degres(Math.asin(h / L));
    return {
      contexte: `Pour l’accès d’un fauteuil roulant, une rampe de ${L} m de long doit monter une marche de ${fr(h * 100)} cm. La réglementation impose une pente de 5° maximum.`,
      question: 'La rampe respecte-t-elle la réglementation ?',
      etapes: [
        { q: 'Dans le triangle rectangle, que représente la rampe ?', r: 'L’hypoténuse.' },
        { q: 'Quelle formule relie l’angle, la hauteur et la rampe ?', r: 'sin(angle) = opposé ÷ hypoténuse' },
        { q: 'Calculer sin(angle).', r: `${fr(h)} ÷ ${L} = ${fr(h / L, 4)}` },
        { q: 'En déduire l’angle.', r: `angle ≈ ${deg(a)}` },
        { q: 'Conclure.', r: a <= 5 ? 'La pente est inférieure à 5° : c’est conforme.' : 'La pente dépasse 5° : ce n’est pas conforme.' },
      ],
      reponse: `Angle ≈ ${deg(a)} : ${a <= 5 ? 'conforme' : 'non conforme'}.`,
    };
  } });

exo({ id: 'm3-proba-arbre', matiere: 'maths', niveaux: ['3e'], chapitre: 'Probabilités', titre: 'Les deux urnes',
  gen() {
    const r1 = rnd(1, 4); const b1 = rnd(1, 4); const r2 = rnd(1, 4); const b2 = rnd(1, 4);
    const t1 = r1 + b1; const t2 = r2 + b2;
    const pRR = new Q(r1 * r2, t1 * t2); const pMeme = new Q(r1 * r2 + b1 * b2, t1 * t2);
    return {
      contexte: `Une urne U₁ contient ${r1} boule(s) rouge(s) et ${b1} bleue(s). Une urne U₂ contient ${r2} rouge(s) et ${b2} bleue(s). On tire une boule au hasard dans chaque urne.`,
      question: 'Quelle est la probabilité d’obtenir deux boules rouges ? Deux boules de la même couleur ?',
      etapes: [
        { q: 'Probabilités de tirer rouge dans U₁ et dans U₂ ?', r: `${fracTxt(r1, t1)} et ${fracTxt(r2, t2)}` },
        { q: 'Construire un arbre : combien d’issues au total ?', r: '4 issues : RR, RB, BR, BB.' },
        { q: 'P(RR) ?', r: `${fracTxt(r1, t1)} × ${fracTxt(r2, t2)} = ${pRR.html()}` },
        { q: 'P(BB) ?', r: `${fracTxt(b1, t1)} × ${fracTxt(b2, t2)} = ${frac(b1 * b2, t1 * t2)}` },
        { q: 'P(même couleur) ?', r: `P(RR) + P(BB) = ${pMeme.html()}` },
      ],
      reponse: `P(RR) = ${pRR.html()} ; P(même couleur) = ${pMeme.html()}.`,
    };
  } });

exo({ id: 'm3-volume-boule', matiere: 'maths', niveaux: ['3e'], chapitre: 'Volumes', titre: 'Les boules de glace',
  gen() {
    const r = pick([2, 2.5, 3]); const vb = (4 / 3) * Math.PI * r ** 3; const bac = pick([1, 2, 2.5]);
    const n = Math.floor((bac * 1000) / vb);
    return {
      contexte: `Un glacier sert des boules de glace de ${fr(r)} cm de rayon. Un bac contient ${fr(bac)} L de glace.`,
      question: 'Combien de boules peut-il servir avec un bac ?',
      etapes: [
        { q: 'Formule du volume d’une boule ?', r: 'V = 4/3 × π × r³' },
        { q: 'Calculer le volume d’une boule.', r: `4/3 × π × ${fr(r)}³ ≈ ${fr(vb, 1)} cm³` },
        { q: 'Convertir le bac en cm³.', r: `${fr(bac)} L = ${fr(bac * 1000)} cm³` },
        { q: 'Nombre de boules ?', r: `${fr(bac * 1000)} ÷ ${fr(vb, 1)} ≈ ${fr(bac * 1000 / vb, 1)} donc ${n} boules` },
      ],
      reponse: `${n} boules.`,
    };
  } });

exo({ id: 'm3-agrandissement', matiere: 'maths', niveaux: ['3e'], chapitre: 'Agrandissement et réduction', titre: 'La maquette du bateau',
  gen() {
    const k = pick([50, 80, 100, 200]); const Lm = rnd(20, 60); const Sv = pick([12, 18, 25, 40]); const Vm = pick([0.5, 0.8, 1.2]);
    return {
      contexte: `Une maquette de bateau est réalisée à l’échelle 1/${k}. Elle mesure ${Lm} cm de long. Sur la maquette, la voile a une aire de ${Sv} cm² et la coque un volume de ${fr(Vm)} L.`,
      question: 'Calculer la longueur réelle du bateau, l’aire réelle de la voile et le volume réel de la coque.',
      etapes: [
        { q: 'Quel est le coefficient d’agrandissement de la maquette au bateau ?', r: `k = ${k}` },
        { q: 'Longueur réelle ?', r: `${Lm} × ${k} = ${fr(Lm * k)} cm = ${fr(Lm * k / 100)} m` },
        { q: 'Par combien sont multipliées les aires ?', r: `k² = ${fr(k * k)}` },
        { q: 'Aire réelle de la voile ?', r: `${Sv} × ${fr(k * k)} = ${fr(Sv * k * k)} cm² = ${fr(Sv * k * k / 10000)} m²` },
        { q: 'Par combien sont multipliés les volumes ?', r: `k³ = ${fr(k ** 3)}` },
        { q: 'Volume réel ?', r: `${fr(Vm)} × ${fr(k ** 3)} = ${fr(Vm * k ** 3)} L = ${fr(Vm * k ** 3 / 1000)} m³` },
      ],
      reponse: `Longueur ${fr(Lm * k / 100)} m ; voile ${fr(Sv * k * k / 10000)} m² ; coque ${fr(Vm * k ** 3 / 1000)} m³.`,
    };
  } });

// Décomposition en facteurs premiers (ex. 2² × 3 × 5)
function decomp(n) {
  const f = []; let p = 2;
  while (n > 1) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) f.push(p + (e > 1 ? '<sup>' + e + '</sup>' : '')); p++; }
  return f.join(' × ') || '1';
}
