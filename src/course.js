// ================== CATÉGORIES ==================
const CATS = {
  vocab:       {name:"Vocabulaire & documents", icon:"📖", part:1},
  cartouche:   {name:"Cartouche & présentation", icon:"🏷️", part:1},
  echelles:    {name:"Échelles",                 icon:"📏", part:2},
  cotation:    {name:"Cotation",                 icon:"📐", part:2},
  niveaux:     {name:"Niveaux & nus",            icon:"📊", part:2},
  escalier:    {name:"Escaliers",                icon:"🪜", part:2},
  traits:      {name:"Types de traits",          icon:"✏️", part:3},
  vues:        {name:"Vues, coupes & ombres",    icon:"🔪", part:3},
  orientation: {name:"Orientation",              icon:"🧭", part:3},
};
const PARTS = {1:"Connaissances et vocabulaire",2:"Mesures : échelles, cotes, niveaux",3:"Représentation : traits, coupes, orientation"};

// ---- petits dessins réutilisés
const TRAIT = {
  fort:   `<svg class="trait" viewBox="0 0 90 10" height="10"><line x1="0" y1="5" x2="90" y2="5" stroke="currentColor" stroke-width="3.5"/></svg>`,
  renf:   `<svg class="trait" viewBox="0 0 90 10" height="10"><line x1="0" y1="5" x2="90" y2="5" stroke="currentColor" stroke-width="6"/></svg>`,
  fin:    `<svg class="trait" viewBox="0 0 90 10" height="10"><line x1="0" y1="5" x2="90" y2="5" stroke="currentColor" stroke-width="1"/></svg>`,
  mixte:  `<svg class="trait" viewBox="0 0 90 10" height="10"><line x1="0" y1="5" x2="90" y2="5" stroke="currentColor" stroke-width="1" stroke-dasharray="14 3 2 3"/></svg>`,
  mixteF: `<svg class="trait" viewBox="0 0 90 10" height="10"><line x1="0" y1="5" x2="90" y2="5" stroke="currentColor" stroke-width="3" stroke-dasharray="14 4 3 4"/></svg>`,
  inter:  `<svg class="trait" viewBox="0 0 90 10" height="10"><line x1="0" y1="5" x2="90" y2="5" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4"/></svg>`,
};
const COMPASS = `<div class="compass"><svg viewBox="0 0 120 120" aria-label="Rose des vents : N en haut, E à droite, S en bas, O à gauche"><g stroke="currentColor" stroke-width="2"><line x1="60" y1="20" x2="60" y2="100"/><line x1="20" y1="60" x2="100" y2="60"/></g><polygon points="60,14 67,60 53,60" fill="#7c5cff"/><g font-size="15" font-weight="700" fill="currentColor" text-anchor="middle" font-family="Segoe UI,sans-serif"><text x="60" y="12">N</text><text x="60" y="118">S</text><text x="111" y="65">E</text><text x="9" y="65">O</text></g></svg></div>`;

// ================== LEÇONS ==================
const LESSONS = [
// ---------------------------------------------------------------- PARTIE 1
{id:"l1", part:1, cat:"vocab", title:"Les documents du dessin architectural", html:`
<p>Un projet de bâtiment se raconte avec <b>plusieurs dessins</b>, chacun avec un rôle précis. Il faut savoir les reconnaître et les nommer.</p>
<div class="box def"><b class="t">📘 Croquis</b>Dessin <b>rapide à main levée</b>, aux proportions <b>approximatives</b>. Il sert à noter une idée ou à relever un existant sur place.</div>
<div class="box def"><b class="t">📘 Esquisse</b>Première <b>étude du projet</b>, plus construite que le croquis : les <b>proportions sont respectées</b> (souvent proche de l'échelle). Elle prépare les plans.</div>
<div class="analogy">Le croquis, c'est le brouillon griffonné sur un coin de table. L'esquisse, c'est la première version propre qu'on montre au client.</div>
<h3>Les vues d'un bâtiment</h3>
<table class="t"><tr><th>Document</th><th>Ce qu'il montre</th></tr>
<tr><td><b>Plan</b></td><td>Le bâtiment vu de dessus, coupé horizontalement à environ 1 m du sol.</td></tr>
<tr><td><b>Coupe</b></td><td>Le bâtiment <b>tranché verticalement</b> : on voit l'intérieur comme si on regardait à travers la partie coupée.</td></tr>
<tr><td><b>Façade</b></td><td>Une <b>vue extérieure</b> d'un côté du bâtiment : rien n'est coupé.</td></tr>
<tr><td><b>Plan de masse</b></td><td>Le bâtiment vu de dessus <b>dans son terrain</b> (limites, accès, orientation).</td></tr></table>
<div class="box warn"><b class="t">⚠️ Piège du contrôle</b>« Un document qui montre le bâtiment comme si on regardait à travers une partie coupée » : c'est une <b>coupe</b>, pas une façade.</div>
<h3>Le sigle PEO</h3>
<div class="box def"><b class="t">📘 PEO</b><b>P</b>lan d'<b>E</b>xécution des <b>O</b>uvrages : le plan détaillé utilisé sur le chantier pour construire.</div>
<div class="box tip"><b class="t">✅ En bref</b>Croquis = rapide et approximatif · Esquisse = première étude proportionnée · Coupe = on tranche · Façade = on regarde de l'extérieur.</div>
`},
{id:"l2", part:1, cat:"cartouche", title:"Cartouche, cadre et pliage", html:`
<p>Un plan professionnel se <b>présente</b> toujours de la même façon. C'est ce qui permet de le classer, de le retrouver et de le comprendre.</p>
<h3>Le cartouche</h3>
<div class="box def"><b class="t">📘 Cartouche</b>La « carte d'identité » du plan. Il sert à <b>identifier le document et ses informations principales</b>. Il se place <b>en bas à droite</b> de la feuille.</div>
<p>On y trouve (en citer au moins quatre) :</p>
<ul><li>le <b>titre</b> / la nature du plan (plan du RDC, coupe AA…) ;</li>
<li>le <b>nom du client</b> (maître d'ouvrage) ;</li>
<li>l'<b>adresse du chantier</b> ;</li>
<li>l'<b>échelle</b> ;</li>
<li>la <b>date</b> et l'indice de mise à jour ;</li>
<li>le <b>numéro du plan</b> ;</li>
<li>le nom du <b>dessinateur</b> ou de l'<b>entreprise</b>.</li></ul>
<div class="box warn"><b class="t">⚠️ Erreur classique</b>Un cartouche sans <b>échelle</b> ni <b>date</b> est incomplet : on ne peut ni mesurer le plan, ni savoir s'il est à jour.</div>
<h3>Le cadre</h3>
<p>Le cadre <b>n'est jamais collé au bord</b> de la feuille : on laisse une <b>marge</b> tout autour.</p>
<h3>Le pliage</h3>
<div class="box def"><b class="t">📘 Objectif du pliage</b>Ramener un grand plan (A0, A1…) au <b>format A4</b> pour le <b>ranger</b> dans un classeur ou le <b>transporter</b>, avec le <b>cartouche visible à l'extérieur</b> pour l'identifier sans le déplier.</div>
<div class="box tip"><b class="t">✅ À retenir</b>Cartouche en bas à droite · marge autour du cadre · pliage au format A4, cartouche visible.</div>
`},
// ---------------------------------------------------------------- PARTIE 2
{id:"l3", part:2, cat:"echelles", title:"Comprendre et calculer une échelle", html:`
<p>On ne peut pas dessiner une maison en vrai sur une feuille : on la <b>réduit</b>. L'échelle dit <b>de combien</b>.</p>
<div class="box def"><b class="t">📘 Échelle 1/50</b><b>1 cm sur le dessin = 50 cm en réalité.</b> Le dessin est donc <b>50 fois plus petit</b> que la réalité.</div>
<div class="box warn"><b class="t">⚠️ Piège n°1 du contrôle</b>1/50 ne veut PAS dire « 50 fois plus grand ». Le dessin est toujours <b>plus petit</b> que le bâtiment.</div>
<table class="t"><tr><th>Échelle</th><th>1 cm sur le plan =</th><th>Usage</th></tr>
<tr><td>1/20</td><td>20 cm</td><td>Détails</td></tr>
<tr><td>1/50</td><td>50 cm</td><td>Aménagement, salle de bains</td></tr>
<tr><td>1/100</td><td>1 m</td><td>Plan d'ensemble</td></tr>
<tr><td>1/200 · 1/500</td><td>2 m · 5 m</td><td>Plan de masse, situation</td></tr></table>
<h3>Les deux calculs</h3>
<div class="box ex"><b class="t">📏 Réel → plan : on DIVISE</b>Une pièce de 5 m à 1/50 : 5 m = <b>500 cm</b>, puis 500 ÷ 50 = <b>10 cm</b>.<br>Une cloison de 4 m à 1/100 : 400 ÷ 100 = <b>4 cm</b>.</div>
<div class="box ex"><b class="t">📐 Plan → réel : on MULTIPLIE</b>8 cm mesurés sur un plan à 1/50 : 8 × 50 = <b>400 cm = 4 m</b>.</div>
<div class="box warn"><b class="t">⚠️ Piège n°2</b>« 4 × 50 = 200 m » est faux : pour passer du réel au plan, on divise. Et on convertit d'abord en <b>cm</b>.</div>
<h3>Essaie toi-même</h3>
<div data-widget="ech"></div>
<h3>Quelle échelle choisir ?</h3>
<div class="box tip"><b class="t">🧠 La règle d'or</b><b>Plus le dénominateur est petit, plus le dessin est grand</b> et détaillé. 1/20 &gt; 1/50 &gt; 1/100.</div>
<ul><li><b>1/50</b> : dessin 2 fois plus grand qu'à 1/100 → <b>détails plus lisibles</b> (mobilier, sanitaires).</li>
<li><b>1/100</b> : dessin plus petit → on fait tenir une <b>plus grande surface</b> sur la feuille.</li></ul>
`},
{id:"l4", part:2, cat:"cotation", title:"La cotation", html:`
<p>Les <b>cotes</b> donnent les dimensions réelles. Elles doivent être lisibles et organisées.</p>
<div class="box def"><b class="t">📘 Ligne de cote</b>Trait <b>continu fin</b>, placé <b>à l'extérieur</b> du dessin, relié à l'objet par des <b>lignes d'attache</b>. La valeur indiquée est la dimension <b>réelle</b>, quelle que soit l'échelle.</div>
<h3>Les règles</h3>
<ul><li>On ne trace <b>jamais les cotes directement sur les murs</b> : on les sort à l'extérieur.</li>
<li>On organise de l'intérieur vers l'extérieur : <b>cotes détaillées près du bâtiment</b>, <b>cote totale plus loin</b>.</li>
<li>La cote totale = <b>somme</b> des cotes détaillées.</li></ul>
<div class="box ex"><b class="t">📐 Exemple</b>Façade : 4,20 m + 3,80 m + 2,00 m = <b>10,00 m</b> (cote totale, placée à l'extérieur des trois cotes détaillées).</div>
<div class="box warn"><b class="t">⚠️ Pourquoi ne pas confondre cotes et murs ?</b>Les murs coupés sont en trait <b>fort</b>, les cotes en trait <b>fin</b>. Si une cote ressemble à un mur, on lit mal le plan et on peut construire faux.</div>
<p>Une cotation est <b>non normée</b> quand : les cotes sont dans le dessin, mal alignées, se chevauchent, ou ne vont pas du détail vers le total.</p>
`},
{id:"l5", part:2, cat:"niveaux", title:"Niveaux et nus", html:`
<p>Les <b>niveaux</b> indiquent les <b>hauteurs</b> : sols, plafonds, planchers. Ils ne se confondent pas avec l'échelle.</p>
<div class="box def"><b class="t">📘 Indication de niveau</b>Elle précise la <b>hauteur (altitude) d'un point par rapport à une référence</b>. La référence est notée <b>±0,00</b>, en général le sol fini du rez-de-chaussée.</div>
<ul><li>Toujours en <b>mètres</b>, avec 2 décimales : +2,80 ; ±0,00 ; −0,15.</li>
<li><b>+</b> = au-dessus de la référence · <b>−</b> = en dessous.</li></ul>
<div class="lvl-scale"><div><span>Salle de bains</span><b>+0,12</b></div><div class="ref"><span>Séjour (référence)</span><b>±0,00</b></div><div><span>Terrasse</span><b>−0,15</b></div></div>
<div class="box warn"><b class="t">⚠️ Piège du signe</b>« La terrasse est plus haute car 15 &gt; 0 » est faux : <b>−0,15 est inférieur à 0</b>, la terrasse est <b>15 cm plus bas</b> que le séjour.</div>
<h3>Calculer un niveau</h3>
<div class="box ex"><b class="t">🧮 Plafond fini</b>Sol ±0,00 + hauteur sol fini → plafond fini 2,50 m = <b>+2,50 m</b> (addition).</div>
<div class="box ex"><b class="t">🧮 Plancher supérieur</b>±0,00 + hauteur sous plafond 2,60 + épaisseur du plancher 0,20 = <b>+2,80 m</b>.</div>
<div class="box ex"><b class="t">🧮 Différence entre deux sols</b>On soustrait : 0,00 − (−0,15) = <b>0,15 m = 15 cm</b>. Donnez toujours la valeur chiffrée !</div>
<h3>Le nu</h3>
<div class="box def"><b class="t">📘 Nu</b>La <b>surface plane de référence</b> d'un mur ou d'une façade, sa face « nue », sans saillies ni moulures. On mesure les saillies et retraits <b>à partir du nu</b> (ex. : « nu extérieur du mur »).</div>
<div class="box tip"><b class="t">✅ À retenir</b>Niveau = altitude (en m) · échelle = rapport de réduction. Ce n'est <b>pas</b> la même chose.</div>
`},
{id:"l6", part:2, cat:"escalier", title:"L'escalier", html:`
<p>L'escalier a son propre vocabulaire. Il tombe presque toujours au contrôle.</p>
<table class="t"><tr><th>Terme</th><th>Définition</th></tr>
<tr><td><b>Giron</b></td><td>Profondeur <b>horizontale</b> d'une marche (là où on pose le pied).</td></tr>
<tr><td><b>Contremarche</b></td><td>Partie <b>verticale</b> entre deux marches (hauteur de marche).</td></tr>
<tr><td><b>Emmarchement</b></td><td><b>Largeur</b> de l'escalier.</td></tr>
<tr><td><b>Échappée</b></td><td>Hauteur <b>libre</b> au-dessus des marches (pour ne pas se cogner).</td></tr>
<tr><td><b>Ligne de foulée</b></td><td><b>Trajectoire théorique</b> de la personne qui monte, avec une flèche dans le sens de la montée.</td></tr></table>
<h3>Calculer une hauteur de marche</h3>
<div class="box ex"><b class="t">🧮 Exemple</b>Hauteur à franchir 2,80 m, 16 hauteurs de marche : 2,80 m = <b>280 cm</b>, puis 280 ÷ 16 = <b>17,5 cm</b>.</div>
<h3>Sur le plan, on doit voir</h3>
<ul><li>la <b>ligne de foulée</b> avec la <b>flèche du sens de montée</b> ;</li>
<li>la <b>numérotation des marches</b> ;</li>
<li>le <b>giron</b>, la <b>hauteur de marche</b> ou le nombre de marches ;</li>
<li>l'<b>emmarchement</b> ;</li>
<li>les <b>niveaux de départ et d'arrivée</b>.</li></ul>
`},
// ---------------------------------------------------------------- PARTIE 3
{id:"l7", part:3, cat:"traits", title:"Les types de traits", html:`
<p>Sur un plan, l'<b>épaisseur</b> et la <b>forme</b> du trait disent ce qu'on regarde. C'est une convention : tout le monde lit le plan de la même façon.</p>
<table class="t"><tr><th>Trait</th><th>Utilisé pour</th></tr>
<tr><td>${TRAIT.renf}<br>Continu fort renforcé</td><td><b>Mur porteur</b> coupé</td></tr>
<tr><td>${TRAIT.fort}<br>Continu fort</td><td>Éléments <b>coupés</b> : <b>cloison coupée</b></td></tr>
<tr><td>${TRAIT.fin}<br>Continu fin</td><td>Éléments <b>vus</b> non coupés (<b>porte, fenêtre</b>, mobilier) et <b>lignes de cote</b></td></tr>
<tr><td>${TRAIT.mixte}<br>Mixte fin</td><td><b>Axes</b></td></tr>
<tr><td>${TRAIT.mixteF}<br>Mixte fort</td><td>Éléments <b>au-dessus du plan de coupe</b> (linteau) — selon la correction du contrôle</td></tr>
<tr><td>${TRAIT.inter}<br>Interrompu fin</td><td>Éléments cachés</td></tr></table>
<div class="box warn"><b class="t">⚠️ Pièges du contrôle</b>Cloison coupée = continu <b>fort</b> (pas mixte fin). Ligne de cote = continu <b>fin</b> (pas fort). Mur porteur = <b>fort renforcé</b>.</div>
<h3>Pourquoi différencier les traits ?</h3>
<ol><li><b>Lisibilité</b> : on distingue tout de suite le coupé (fort) du vu (fin), les axes et les cotes.</li>
<li><b>Éviter les erreurs</b> sur le chantier : les conventions garantissent que tout le monde comprend le plan pareil.</li></ol>
<div class="box ex"><b class="t">🔍 Trouver l'erreur</b>Un plan dessine les cloisons coupées en continu fin et les cotes en continu fort → il faut <b>inverser</b> : cloisons en continu <b>fort</b>, cotes en continu <b>fin</b>. (Axes en mixte fin : correct.)</div>
`},
{id:"l8", part:3, cat:"vues", title:"Vues, coupes et ombres portées", html:`
<h3>Vue ou coupe ?</h3>
<div class="box def"><b class="t">📘 Vue</b>On représente l'objet <b>de l'extérieur</b>, tel qu'on le voit, <b>sans rien couper</b>.</div>
<div class="box def"><b class="t">📘 Coupe</b>On <b>tranche</b> fictivement l'objet par un plan. Les éléments <b>coupés</b> sont en <b>trait continu fort</b>, ce qu'on voit au-delà en <b>trait continu fin</b>.</div>
<h3>Les ombres portées</h3>
<div class="box def"><b class="t">📘 Convention</b>La lumière vient <b>du haut à gauche</b>, à <b>45°</b>. Les ombres sont projetées <b>vers le bas à droite</b>.</div>
<div class="box warn"><b class="t">⚠️ Piège du contrôle</b>La convention des ombres n'a <b>rien à voir</b> avec les points cardinaux. « La lumière vient de l'Est » est faux : on dit <b>haut à gauche → bas à droite</b>.</div>
<h3>Analyser un plan : la méthode</h3>
<ol><li>Le <b>Nord</b> est-il indiqué ?</li>
<li>Les <b>traits</b> sont-ils hiérarchisés (coupé fort, vu fin) ?</li>
<li>Le <b>cartouche</b> est-il complet (échelle, date…) ?</li>
<li>Les <b>cotes</b> sont-elles à l'extérieur, en trait fin, du détail vers le total ?</li>
<li>L'<b>escalier</b> a-t-il sa ligne de foulée et sa flèche de montée ?</li></ol>
<div class="box ex"><b class="t">🛠️ Corrections types</b>Nord absent → ajouter la flèche du Nord · même épaisseur partout → hiérarchiser les traits · cartouche sans échelle ni date → le compléter · cotes sur les murs → les sortir à l'extérieur.</div>
`},
{id:"l9", part:3, cat:"orientation", title:"L'orientation et la flèche du Nord", html:`
<p>La <b>flèche du Nord</b> est le symbole qui indique l'<b>orientation géographique</b> sur un plan.</p>
${COMPASS}
<div class="box tip"><b class="t">🧠 Moyen mnémotechnique</b>Dans le sens des aiguilles d'une montre : <b>N</b>ord, <b>E</b>st, <b>S</b>ud, <b>O</b>uest. Nord en haut → <b>Est à droite</b>, Sud en bas, Ouest à gauche.</div>
<h3>À quoi sert-elle ?</h3>
<ul><li><b>Se repérer</b> et comprendre l'orientation du bâtiment sur le terrain.</li>
<li>Comprendre l'<b>exposition au soleil</b> : le soleil se lève à l'<b>est</b> et se couche à l'<b>ouest</b>.</li></ul>
<div class="box warn"><b class="t">⚠️ Elle ne sert PAS à</b>connaître la surface, l'épaisseur des murs ou l'échelle.</div>
<h3>Dans un dossier de plans</h3>
<div class="box def"><b class="t">📘 Règle</b>On garde le <b>même symbole</b> et la <b>même orientation</b> sur <b>tous les plans</b> : le dossier reste <b>homogène</b>, on passe d'un plan à l'autre sans se perdre.</div>
`},
];

// ================== FICHE DE RÉVISION ==================
const FICHE = `
<div class="grid g2">
<div class="card"><h3>📖 Documents</h3><b>Croquis</b> : main levée, proportions approximatives.<br><b>Esquisse</b> : 1ʳᵉ étude, proportions respectées.<br><b>Coupe</b> : bâtiment tranché.<br><b>Façade</b> : vue extérieure.<br><b>PEO</b> : Plan d'Exécution des Ouvrages.</div>
<div class="card"><h3>🏷️ Cartouche</h3>En <b>bas à droite</b>. Identifie le plan : titre, client, adresse, <b>échelle</b>, <b>date</b>, n° de plan, dessinateur.<br>Cadre <b>avec marge</b>. Pliage au format <b>A4</b>, cartouche visible.</div>
<div class="card"><h3>📏 Échelles</h3>1/50 : 1 cm = 50 cm (dessin <b>50 fois plus petit</b>).<br>1/100 : 1 cm = 1 m.<br><b>Réel → plan : diviser</b> (500 cm ÷ 50 = 10 cm).<br><b>Plan → réel : multiplier</b> (8 × 50 = 400 cm).<br>Petit dénominateur = grand dessin.</div>
<div class="card"><h3>📐 Cotation</h3>Trait <b>continu fin</b>, à l'<b>extérieur</b>, lignes d'attache.<br>Détails près du bâtiment, <b>cote totale plus loin</b>.<br>Jamais de cote sur les murs.<br>4,20 + 3,80 + 2,00 = 10,00 m.</div>
<div class="card"><h3>📊 Niveaux</h3>Altitude par rapport à <b>±0,00</b>, en <b>mètres</b>.<br>+ au-dessus, − en dessous. −0,15 &lt; 0.<br>Plancher : 0,00 + 2,60 + 0,20 = +2,80 m.<br><b>Nu</b> : surface plane de référence d'un mur.</div>
<div class="card"><h3>🪜 Escalier</h3><b>Giron</b> : profondeur. <b>Contremarche</b> : verticale. <b>Emmarchement</b> : largeur. <b>Échappée</b> : hauteur libre.<br><b>Ligne de foulée</b> + flèche de montée.<br>280 cm ÷ 16 = 17,5 cm.</div>
<div class="card"><h3>✏️ Traits</h3>Mur porteur : <b>fort renforcé</b><br>Cloison coupée : <b>continu fort</b><br>Porte, fenêtre, cote : <b>continu fin</b><br>Axe : <b>mixte fin</b><br>Au-dessus du plan de coupe : <b>mixte fort</b></div>
<div class="card"><h3>🔪 Coupes & ombres</h3>Vue : rien n'est coupé. Coupe : coupé en fort, vu en fin.<br>Ombres : lumière <b>haut gauche 45°</b> → ombre <b>bas droite</b>. Pas de lien avec les points cardinaux.</div>
<div class="card"><h3>🧭 Orientation</h3>N en haut → <b>E à droite</b>, S en bas, O à gauche.<br>Soleil : se lève à l'<b>est</b>, se couche à l'<b>ouest</b>.<br>Flèche du Nord : se repérer + exposition au soleil. Même symbole sur tout le dossier.</div>
</div>`;

// ================== FLASHCARDS ==================
const FLASH = [
["Que signifie l'échelle 1/50 ?","1 cm sur le dessin = <b>50 cm</b> en réalité. Le dessin est <b>50 fois plus petit</b> que la réalité."],
["Que représente 1 cm à l'échelle 1/100 ?","<b>1 m</b> dans la réalité."],
["Réel → plan : on multiplie ou on divise ?","On <b>divise</b> par l'échelle (après conversion en cm). 5 m à 1/50 → 500 ÷ 50 = <b>10 cm</b>."],
["Plan → réel : on multiplie ou on divise ?","On <b>multiplie</b>. 8 cm à 1/50 → 8 × 50 = <b>400 cm = 4 m</b>."],
["1/20 ou 1/100 : lequel est le plus détaillé ?","<b>1/20</b> : plus le dénominateur est petit, plus le dessin est grand."],
["Quelle échelle pour l'aménagement d'une salle de bains ?","<b>1/50</b>"],
["Différence croquis / esquisse ?","<b>Croquis</b> : rapide, main levée, proportions approximatives.<br><b>Esquisse</b> : première étude du projet, proportions respectées."],
["Document qui montre le bâtiment comme si on regardait à travers une partie coupée ?","Une <b>coupe</b>."],
["Que signifie PEO ?","<b>Plan d'Exécution des Ouvrages</b>."],
["À quoi sert le cartouche ?","À <b>identifier le document</b> et ses informations principales. Il est en <b>bas à droite</b>."],
["4 informations du cartouche","Titre du plan, nom du client, adresse du chantier, <b>échelle</b>, <b>date</b>, n° de plan, dessinateur / entreprise."],
["Le cadre se place-t-il au bord de la feuille ?","<b>Non</b> : on laisse une <b>marge</b>."],
["À quel format plie-t-on un plan ?","Au format <b>A4</b>, cartouche visible à l'extérieur."],
["Qu'est-ce que le giron ?","La <b>profondeur horizontale</b> d'une marche."],
["Qu'est-ce que l'emmarchement ?","La <b>largeur</b> de l'escalier."],
["Qu'est-ce que l'échappée ?","La <b>hauteur libre</b> au-dessus des marches."],
["Qu'est-ce que la ligne de foulée ?","La <b>trajectoire théorique</b> de déplacement dans un escalier, avec une flèche dans le sens de la montée."],
["Hauteur de marche : 2,80 m et 16 marches","280 ÷ 16 = <b>17,5 cm</b>"],
["En quelle unité s'exprime un niveau ?","En <b>mètres</b>, avec 2 décimales (+2,80)."],
["Que signifie −0,15 ?","15 cm <b>en dessous</b> du niveau de référence ±0,00."],
["Niveau du plancher : ±0,00 + 2,60 HSP + 0,20 de plancher","<b>+2,80 m</b>"],
["Qu'est-ce que le « nu » ?","La <b>surface plane de référence</b> d'un mur ou d'une façade, sans saillies."],
["Niveau et échelle, c'est pareil ?","<b>Non</b> : niveau = altitude ; échelle = rapport de réduction du dessin."],
["Trait d'une cloison coupée ?","<b>Continu fort</b>"],
["Trait d'un mur porteur ?","<b>Continu fort renforcé</b>"],
["Trait d'une ligne de cote ?","<b>Continu fin</b>"],
["Trait d'un axe ?","<b>Mixte fin</b>"],
["Trait d'une porte ou fenêtre vue en plan ?","<b>Continu fin</b>"],
["Différence vue / coupe ?","<b>Vue</b> : on regarde sans couper. <b>Coupe</b> : on tranche ; coupé en trait fort, vu au-delà en trait fin."],
["Convention des ombres portées ?","Lumière <b>en haut à gauche</b> (45°) → ombres <b>vers le bas à droite</b>."],
["Où placer la cote totale ?","<b>Plus à l'extérieur</b> que les cotes détaillées."],
["Nord en haut : où est l'Est ?","<b>À droite</b> (N, E, S, O dans le sens des aiguilles d'une montre)."],
["À quoi sert la flèche du Nord ?","À <b>se repérer</b> et à comprendre l'<b>exposition au soleil</b> du bâtiment."],
["Pourquoi garder le même symbole d'orientation dans tout le dossier ?","Pour un dossier <b>homogène</b> : tous les plans se lisent pareil, on ne se perd pas."],
["Les 4 directions principales","<b>Nord, Est, Sud, Ouest</b>"],
];
