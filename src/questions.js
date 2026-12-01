// t: "qcm" | "vf" | "in"  — a: index (qcm), bool (vf), [réponses acceptées] (in)
const QB = [];
const Q  = (c,q,ch,a,e,code) => QB.push({t:"qcm",c,q,ch,a,e,code});
const VF = (c,q,a,e,code)    => QB.push({t:"vf",c,q,a,e,code});
const IN = (c,q,a,e,code)    => QB.push({t:"in",c,q,a:[].concat(a),e,code});

// ===================== VOCABULAIRE =====================
Q("vocab","Quel document représente un bâtiment comme si l'on regardait à travers une partie coupée ?",["Une coupe","Une vue de façade","Une esquisse","Un plan de masse"],0,"La <b>coupe</b> tranche fictivement le bâtiment. La façade est une vue extérieure, sans rien couper.");
Q("vocab","Qu'est-ce qu'un croquis ?",["Un dessin rapide à main levée, aux proportions approximatives","Un plan à l'échelle 1/50","Le plan d'exécution du chantier","Une vue en coupe"],0,"Le croquis sert à noter vite une idée ou un existant : main levée, proportions approximatives.");
Q("vocab","Qu'est-ce qu'une esquisse ?",["Une première étude du projet, aux proportions respectées","Un dessin sans aucune proportion","Le cartouche du plan","Une photo du chantier"],0,"L'esquisse est plus construite que le croquis : c'est la première étude proportionnée du projet.");
Q("vocab","Que signifie le sigle PEO ?",["Plan d'Exécution des Ouvrages","Plan d'Étude Originale","Projet d'Exécution Officiel","Plan d'Ensemble et d'Orientation"],0,"PEO = <b>Plan d'Exécution des Ouvrages</b>, utilisé sur le chantier.");
Q("vocab","Quel document montre une vue extérieure d'un côté du bâtiment, sans rien couper ?",["Une façade","Une coupe","Un plan","Un détail"],0,"La façade est une <b>vue</b> : rien n'est tranché.");
Q("vocab","Quel document montre le bâtiment vu de dessus dans son terrain ?",["Le plan de masse","La coupe","La façade","Le croquis"],0,"Le plan de masse situe le bâtiment dans sa parcelle.");
VF("vocab","Un croquis a des proportions parfaitement exactes.",false,"Non : le croquis est rapide, à main levée, ses proportions sont <b>approximatives</b>.");
VF("vocab","L'esquisse prépare les plans du projet.",true,"Oui, c'est la première étude du projet.");
IN("vocab","Complète le sigle : PEO = Plan d'Exécution des …",["ouvrages","ouvrage"],"PEO = Plan d'Exécution des <b>Ouvrages</b>.");

// ===================== CARTOUCHE =====================
Q("cartouche","À quoi sert principalement le cartouche d'un plan ?",["À identifier le document et ses informations principales","À représenter les ombres portées","À décorer le dessin","À indiquer uniquement les dimensions des murs"],0,"Le cartouche est la carte d'identité du plan.");
Q("cartouche","Où se trouve généralement le cartouche ?",["En bas à droite","En haut à gauche","Au centre","Au dos de la feuille"],0,"En <b>bas à droite</b> : il reste visible une fois le plan plié en A4.");
Q("cartouche","Laquelle de ces informations N'EST PAS dans le cartouche ?",["L'ombre portée de la table","L'échelle","La date","Le nom du client"],0,"Le cartouche contient titre, client, adresse, échelle, date, n° de plan, dessinateur.");
Q("cartouche","À quel format plie-t-on un grand plan pour le classer ?",["A4","A3","A1","A0"],0,"On plie au format <b>A4</b>, cartouche visible à l'extérieur.");
Q("cartouche","Quel est l'objectif du pliage d'un plan ?",["Le ranger ou le transporter en gardant le cartouche visible","Cacher le cartouche","Réduire l'échelle","Protéger les cotes"],0,"On ramène le plan au format A4 avec le cartouche à l'extérieur pour l'identifier sans le déplier.");
VF("cartouche","Le cartouche se trouve généralement en bas à droite du plan.",true,"Oui.");
VF("cartouche","Le cadre d'un plan doit être placé directement au bord de la feuille, sans marge.",false,"Faux : on laisse une <b>marge</b> autour du cadre.");
VF("cartouche","Un cartouche sans échelle ni date est complet.",false,"Faux : il faut au moins l'échelle et la date pour utiliser le plan.");
IN("cartouche","À quel format (A?) plie-t-on un plan ? Réponds par ex. « A3 ».",["a4"],"Format <b>A4</b>.");

// ===================== ÉCHELLES =====================
Q("echelles","Que signifie une échelle de 1/50 ?",["Le dessin est 50 fois plus petit que la réalité","Le dessin est 50 fois plus grand que la réalité","1 cm sur le dessin représente 1 m","Le dessin est à taille réelle"],0,"1/50 : 1 cm sur le dessin = 50 cm en vrai. Le dessin est <b>plus petit</b>.");
Q("echelles","Sur un plan à 1/50, que représente 1 cm mesuré sur le dessin ?",["50 cm","5 cm","1 m","5 m"],0,"1 cm × 50 = 50 cm.");
Q("echelles","Quelle échelle est la plus adaptée pour l'aménagement précis d'une petite salle de bains ?",["1/50","1/500","1/200","1/1000"],0,"1/50 est assez grand pour voir sanitaires et mobilier.");
Q("echelles","Plan A à 1/50, plan B à 1/100. Sur lequel les détails sont-ils les plus lisibles ?",["Plan A (1/50)","Plan B (1/100)","Les deux pareil","Aucun"],0,"1/50 = dessin 2 fois plus grand → plus lisible.");
Q("echelles","Plan A à 1/50, plan B à 1/100. Lequel représente une plus grande surface sur une même feuille ?",["Plan B (1/100)","Plan A (1/50)","Les deux pareil","Aucun"],0,"1/100 = dessin plus petit → plus de surface sur la feuille.");
Q("echelles","Une pièce de 5 m à l'échelle 1/50 mesure sur le plan…",["10 cm","25 cm","250 cm","1 cm"],0,"500 cm ÷ 50 = 10 cm.");
Q("echelles","Une cloison de 4 m à 1/50 mesure sur le plan…",["8 cm","200 m","20 cm","2 cm"],0,"400 cm ÷ 50 = 8 cm. Attention : 4 × 50 = 200 m est le piège !");
Q("echelles","Pour passer d'une longueur RÉELLE à une longueur sur le PLAN, on…",["divise par l'échelle","multiplie par l'échelle","ajoute l'échelle","soustrait l'échelle"],0,"Réel → plan : on <b>divise</b>. Plan → réel : on <b>multiplie</b>.");
VF("echelles","À l'échelle 1/100, 1 cm sur le plan représente 1 m dans la réalité.",true,"1 × 100 = 100 cm = 1 m.");
VF("echelles","Un plan à l'échelle 1/20 est plus détaillé qu'un plan à 1/100.",true,"Plus le dénominateur est petit, plus le dessin est grand.");
VF("echelles","À l'échelle 1/50, les dimensions du dessin sont 50 fois plus grandes que la réalité.",false,"Faux : 50 fois plus <b>petites</b>.");
VF("echelles","Plus le dénominateur de l'échelle est petit, plus la représentation est grande.",true,"1/20 &gt; 1/50 &gt; 1/100.");
VF("echelles","Une échelle 1/100 permet un dessin plus grand que 1/50.",false,"Faux : 1/100 donne un dessin 2 fois plus <b>petit</b> que 1/50.");
IN("echelles","À l'échelle 1/100, une pièce de 5 m mesure combien de cm sur le plan ?",["5","5cm"],"500 cm ÷ 100 = <b>5 cm</b>.");
IN("echelles","Sur un plan à 1/50, une pièce mesure 8 cm. Longueur réelle en cm ?",["400","400cm"],"8 × 50 = <b>400 cm</b>.");
IN("echelles","Convertis 400 cm en mètres.",["4","4m"],"400 ÷ 100 = <b>4 m</b>.");

// ===================== COTATION =====================
Q("cotation","Où place-t-on la cote totale par rapport aux cotes détaillées ?",["Plus à l'extérieur, au-delà des cotes détaillées","À l'intérieur du plan, sur les murs","Mélangée avec les cotes détaillées","Dans le cartouche"],0,"Du détail (près du bâtiment) au total (plus loin).");
Q("cotation","Quel trait utilise-t-on pour une ligne de cote ?",["Continu fin","Continu fort","Mixte fort","Double continu fort"],0,"Ligne de cote = <b>continu fin</b>.");
Q("cotation","Façade : 4,20 m + 3,80 m + 2,00 m. Longueur totale ?",["10,00 m","9,00 m","10,20 m","8,00 m"],0,"4,20 + 3,80 + 2,00 = 10,00 m.");
Q("cotation","Pourquoi ne faut-il pas confondre les lignes de cote avec les murs ?",["Les murs coupés sont en trait fort, les cotes en trait fin placées à l'extérieur","Parce que les cotes sont en couleur","Parce que les murs n'ont pas de dimension","Parce que les cotes sont dans le cartouche"],0,"Si une cote ressemble à un mur, on lit mal le plan.");
VF("cotation","On peut tracer les cotes directement sur les murs.",false,"Faux : on les sort à l'extérieur, avec des lignes d'attache.");
VF("cotation","La cote totale est la somme des cotes détaillées.",true,"Oui.");
VF("cotation","La valeur écrite sur une cote est la dimension réelle, quelle que soit l'échelle.",true,"Oui : on écrit toujours la vraie dimension.");
IN("cotation","Façade : 4,20 m + 3,80 m + 2,00 m. Longueur totale en m ?",["10","10m","10.00","10,00"],"<b>10,00 m</b>.");

// ===================== NIVEAUX =====================
Q("niveaux","À quoi sert principalement une indication de niveau sur un plan ?",["À préciser la hauteur d'un point par rapport à une référence","À indiquer la couleur des murs","À indiquer l'échelle","À représenter l'épaisseur des traits"],0,"Le niveau est une altitude par rapport à ±0,00.");
Q("niveaux","Dans quelle unité exprime-t-on un niveau ?",["En mètres","En centimètres","En millimètres","Sans unité"],0,"En mètres, 2 décimales : +2,80.");
Q("niveaux","Séjour ±0,00 ; terrasse −0,15. Quel espace est le plus haut ?",["Le séjour","La terrasse","Ils sont au même niveau","Impossible à savoir"],0,"0,00 &gt; −0,15 : le séjour est 15 cm plus haut.");
Q("niveaux","Classez du plus haut au plus bas : séjour 0,00 ; salle de bains +0,12 ; terrasse −0,15.",["Salle de bains, séjour, terrasse","Séjour, salle de bains, terrasse","Terrasse, séjour, salle de bains","Salle de bains, terrasse, séjour"],0,"+0,12 &gt; 0,00 &gt; −0,15.");
Q("niveaux","Sol ±0,00, hauteur sous plafond 2,60 m, plancher 0,20 m. Niveau du plancher supérieur ?",["+2,80 m","+2,60 m","+2,40 m","+0,20 m"],0,"0,00 + 2,60 + 0,20 = +2,80 m.");
Q("niveaux","Qu'est-ce que le « nu » d'un mur ?",["Sa surface plane de référence, sans saillies","Un mur sans fenêtre","Un mur non peint","L'épaisseur du mur"],0,"On mesure les saillies et retraits à partir du nu.");
Q("niveaux","Un élève dit : « la terrasse (−0,15) est plus haute que le séjour (0,00) car 15 &gt; 0 ». Son erreur ?",["Il oublie le signe moins : −0,15 est sous la référence","Il a raison","Il confond mètres et centimètres","Il confond niveau et échelle"],0,"−0,15 &lt; 0 : la terrasse est plus basse.");
VF("niveaux","Le signe « + » devant une cote de niveau indique un niveau au-dessus de la référence.",true,"Oui.");
VF("niveaux","Le niveau et l'échelle du plan désignent la même chose.",false,"Faux : niveau = altitude ; échelle = réduction.");
VF("niveaux","Les niveaux permettent de comprendre les hauteurs de sols et de plafonds.",true,"Oui.");
VF("niveaux","Le niveau est exprimé en mètres.",true,"Oui, avec 2 décimales.");
IN("niveaux","Séjour 0,00 et terrasse −0,15. Différence de hauteur en cm ?",["15","15cm"],"0,00 − (−0,15) = 0,15 m = <b>15 cm</b>.");
IN("niveaux","Sol fini 0,00, hauteur jusqu'au plafond fini 2,50 m. Niveau du plafond fini (en m) ?",["2.5","2,5","2.50","2,50","+2,50","+2.50"],"0,00 + 2,50 = <b>+2,50 m</b>.");

// ===================== ESCALIER =====================
Q("escalier","Quel élément correspond à la profondeur horizontale d'une marche ?",["Le giron","L'emmarchement","La contremarche","L'échappée"],0,"Giron = profondeur où l'on pose le pied.");
Q("escalier","Qu'est-ce que l'emmarchement ?",["La largeur de l'escalier","La hauteur d'une marche","La profondeur d'une marche","La hauteur libre au-dessus"],0,"Emmarchement = largeur.");
Q("escalier","Qu'est-ce que l'échappée ?",["La hauteur libre au-dessus des marches","La largeur de l'escalier","La première marche","La rampe"],0,"L'échappée évite de se cogner la tête.");
Q("escalier","Qu'est-ce que la contremarche ?",["La partie verticale entre deux marches","La profondeur de la marche","La largeur de l'escalier","La main courante"],0,"Contremarche = partie verticale.");
Q("escalier","2,80 m à franchir en 16 hauteurs identiques. Hauteur d'une marche ?",["17,5 cm","16 cm","18 cm","28 cm"],0,"280 ÷ 16 = 17,5 cm.");
Q("escalier","Laquelle de ces indications doit figurer sur le plan d'un escalier ?",["La ligne de foulée avec la flèche de montée","L'ombre portée de la rampe","La couleur des marches","Le nom du client"],0,"Ligne de foulée, numérotation, giron, emmarchement, niveaux de départ/arrivée.");
VF("escalier","La ligne de foulée représente la trajectoire théorique de déplacement dans un escalier.",true,"Oui, avec une flèche dans le sens de la montée.");
VF("escalier","Le giron est la largeur de l'escalier.",false,"Faux : c'est la <b>profondeur</b> de la marche. La largeur est l'emmarchement.");
IN("escalier","2,80 m et 16 hauteurs de marche : hauteur d'une marche en cm ?",["17.5","17,5","17.5cm","17,5cm"],"280 ÷ 16 = <b>17,5 cm</b>.");

// ===================== TRAITS =====================
Q("traits","Quel trait pour un élément coupé, comme une cloison coupée ?",["Trait continu fort","Trait continu fin","Trait mixte fin","Trait interrompu fin"],0,"Coupé = <b>continu fort</b>.");
Q("traits","Quel trait pour un axe ?",["Trait mixte fin","Trait continu fort","Trait continu fin","Trait double"],0,"Axe = <b>mixte fin</b>.");
Q("traits","Quel trait pour un mur porteur coupé ?",["Continu fort renforcé","Continu fin","Mixte fin","Interrompu fin"],0,"Selon la correction : <b>fort renforcé</b>.");
Q("traits","Quel trait pour une porte ou une fenêtre vue en plan ?",["Continu fin","Continu fort","Mixte fort","Continu fort renforcé"],0,"Élément vu non coupé = <b>continu fin</b>.");
Q("traits","Quel trait pour un linteau situé au-dessus du plan de coupe ?",["Mixte fort","Continu fin","Continu fort renforcé","Double continu fin"],0,"Correction du contrôle : <b>mixte fort</b>.");
Q("traits","Un plan dessine les cloisons coupées en continu fin et les cotes en continu fort. Correction ?",["Cloisons en continu fort, cotes en continu fin","Tout en continu fort","Tout en continu fin","Rien à changer"],0,"Il faut inverser les deux.");
Q("traits","Pourquoi différencier épaisseurs et types de traits ?",["Pour la lisibilité et éviter les erreurs d'interprétation","Pour décorer le plan","Pour économiser l'encre","Ce n'est pas utile"],0,"On distingue coupé / vu / axes / cotes, et tout le monde lit le plan pareil.");
VF("traits","Le trait continu fort permet de distinguer les éléments coupés.",true,"Oui.");
VF("traits","Tous les éléments d'un plan doivent avoir la même épaisseur de trait.",false,"Faux : on hiérarchise les épaisseurs.");
VF("traits","Le trait mixte peut servir à représenter un axe.",true,"Oui (mixte fin).");
VF("traits","L'épaisseur des traits participe à la lisibilité du dessin architectural.",true,"Oui.");
VF("traits","Portes et cloisons doivent être dessinées avec la même épaisseur de trait.",false,"Faux : cloison coupée en fort, porte en fin.");

// ===================== VUES / COUPES / OMBRES =====================
Q("vues","Sur une coupe, comment représente-t-on un élément coupé par rapport à un élément vu ?",["Coupé en continu fort, vu en continu fin","Coupé en continu fin, vu en continu fort","Les deux pareil","Coupé en mixte fort"],0,"Coupé = fort, vu = fin.");
Q("vues","D'où vient la lumière selon la convention des ombres portées ?",["Du haut à gauche, à 45°","De l'Est","Du bas à droite","D'en face"],0,"Lumière haut gauche → ombres bas droite. Rien à voir avec les points cardinaux.");
Q("vues","Vers où partent les ombres portées normalisées ?",["Vers le bas à droite","Vers l'Ouest","Vers le haut à gauche","Vers le centre"],0,"Bas à droite, à 45°.");
Q("vues","Quelle est la différence entre une vue et une coupe ?",["La vue ne coupe rien ; la coupe tranche l'objet","Aucune","La coupe est plus petite","La vue est toujours en couleur"],0,"Vue = de l'extérieur. Coupe = on tranche et on voit l'intérieur.");
Q("vues","Un plan a le Nord absent. Que faut-il faire ?",["Ajouter la flèche du Nord","Changer l'échelle","Retirer le cartouche","Rien"],0,"Correction type du contrôle.");
VF("vues","Les ombres portées partent vers le bas à droite lorsque la lumière vient du haut à gauche.",true,"C'est la convention.");
VF("vues","Sur un plan colorimétrique, la lumière vient de l'Est.",false,"Faux : on ne raisonne pas en points cardinaux. Lumière en <b>haut à gauche</b>.");

// ===================== ORIENTATION =====================
Q("orientation","Quel symbole indique l'orientation géographique sur un plan ?",["La flèche du Nord","Le cartouche","La ligne de cote","Le symbole de coupe"],0,"La flèche (ou rose) du Nord.");
Q("orientation","Si la flèche du Nord pointe vers le haut, où se trouve l'Est ?",["À droite","À gauche","En bas","En haut"],0,"N, E, S, O dans le sens des aiguilles d'une montre.");
Q("orientation","Si le Nord est en haut, où se trouve le Sud ?",["En bas","À droite","À gauche","En haut"],0,"Le Sud est à l'opposé du Nord.");
Q("orientation","Pourquoi indiquer l'orientation géographique sur un plan ?",["Pour se repérer et comprendre l'orientation du bâtiment","Pour connaître la surface","Pour l'épaisseur des murs","Pour déterminer l'échelle"],0,"Et comprendre l'exposition au soleil.");
Q("orientation","Pourquoi garder le même symbole d'orientation dans tout le dossier de plans ?",["Pour un dossier homogène, lu de la même façon","Pour faire joli","Parce que c'est obligatoire dans le cartouche","Pour changer l'échelle"],0,"Cohérence : on passe d'un plan à l'autre sans se perdre.");
VF("orientation","Le soleil se lève à l'est.",true,"Oui.");
VF("orientation","Le soleil se couche à l'ouest.",true,"Oui.");
VF("orientation","La flèche du Nord peut être orientée différemment sur chaque plan d'un même dossier sans raison.",false,"Faux : même orientation sur tout le dossier.");
VF("orientation","L'orientation géographique aide à comprendre l'exposition d'un bâtiment au soleil.",true,"Oui.");
IN("orientation","Nord en haut : quel point cardinal est à gauche ?",["ouest","o","l'ouest"],"À gauche : l'<b>Ouest</b>.");

// ===================== QUESTIONS GÉNÉRÉES =====================
const R = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
const pick = a => a[Math.floor(Math.random()*a.length)];
const fr = n => String(+(+n).toFixed(2)).replace(".",",");
const ans = n => { const s=String(+(+n).toFixed(2)); return [s, s.replace(".",",")]; };
const mkqcm = (c,q,good,others,e) => { const ch=[good]; for(const o of others){ if(!ch.includes(o) && ch.length<4) ch.push(o); } return {t:"qcm",c,q,ch,a:0,e,gen:true}; };
const GENS = [
  () => { const s=pick([20,50,100]), L=pick([2,2.5,3,4,4.5,5,6,7.5,8,10]); const cm=L*100/s;
    return {t:"in",c:"echelles",q:`Une pièce mesure ${fr(L)} m en réalité. Sur un plan à 1/${s}, combien de cm la dessine-t-on ?`,a:ans(cm),e:`${fr(L)} m = ${L*100} cm, puis ${L*100} ÷ ${s} = <b>${fr(cm)} cm</b> (réel → plan : on divise).`,gen:true}; },
  () => { const s=pick([20,50,100]), x=pick([2,3,4,5,6,8,10,12]); const m=x*s/100;
    return {t:"in",c:"echelles",q:`Sur un plan à 1/${s}, un mur mesure ${x} cm. Longueur réelle en mètres ?`,a:ans(m),e:`${x} × ${s} = ${x*s} cm = <b>${fr(m)} m</b> (plan → réel : on multiplie).`,gen:true}; },
  () => { const s=pick([50,100]), L=pick([3,4,5,6,8]); const cm=L*100/s;
    return mkqcm("echelles",`Une cloison de ${L} m sur un plan à 1/${s} mesure…`,`${fr(cm)} cm`,[`${L*s} m`,`${fr(cm*10)} cm`,`${fr(cm/10)} cm`,`${L*s} cm`],`${L*100} cm ÷ ${s} = ${fr(cm)} cm. Multiplier (${L} × ${s}) est le piège.`); },
  () => { const n=pick([14,15,16,17,18]), h=pick([16,16.5,17,17.5,18]); const H=n*h;
    return {t:"in",c:"escalier",q:`Un escalier franchit ${fr(H/100)} m avec ${n} hauteurs de marche identiques. Hauteur d'une marche en cm ?`,a:ans(h),e:`${fr(H/100)} m = ${fr(H)} cm, puis ${fr(H)} ÷ ${n} = <b>${fr(h)} cm</b>.`,gen:true}; },
  () => { const hsp=pick([2.4,2.5,2.6,2.7]), ep=pick([0.16,0.18,0.2,0.22,0.25]); const t=hsp+ep;
    return {t:"in",c:"niveaux",q:`RDC à ±0,00. Hauteur sous plafond ${fr(hsp)} m, plancher supérieur de ${fr(ep)} m. Niveau du plancher supérieur (en m) ?`,a:ans(t),e:`0,00 + ${fr(hsp)} + ${fr(ep)} = <b>+${fr(t)} m</b>.`,gen:true}; },
  () => { const a=pick([0,0.05,0.1,0.12,0.2]), b=pick([0.05,0.1,0.15,0.18,0.3]); const d=Math.round((a+b)*100);
    return {t:"in",c:"niveaux",q:`Un séjour est à +${fr(a)} m et une terrasse à −${fr(b)} m. Différence de hauteur en cm ?`,a:ans(d),e:`${fr(a)} − (−${fr(b)}) = ${fr(a+b)} m = <b>${d} cm</b>.`,gen:true}; },
  () => { const p=[pick([2.1,3.2,4.2,3.6]),pick([1.8,3.8,2.4,2.9]),pick([2,1.5,1.2,3])]; const t=p.reduce((x,y)=>x+y,0);
    return {t:"in",c:"cotation",q:`Cotes détaillées d'une façade : ${p.map(fr).join(" m + ")} m. Cote totale en m ?`,a:ans(t),e:`${p.map(fr).join(" + ")} = <b>${fr(t)} m</b>, placée à l'extérieur des cotes détaillées.`,gen:true}; },
  () => { const dirs=["Nord","Est","Sud","Ouest"], pos=["en haut","à droite","en bas","à gauche"]; const top=R(0,3), k=R(1,3);
    const d=dirs[(top+k)%4]; return mkqcm("orientation",`Sur un plan, le ${dirs[top]} est en haut. Où se trouve ${d==="Est"||d==="Ouest"?"l'":"le "}${d} ?`,pos[k],pos.filter((_,i)=>i!==k),`On tourne dans le sens N → E → S → O : le ${d} est <b>${pos[k]}</b>.`); },
];
