<div align="center">

# ArchiMaster

Cours interactif de révision « Normalisation du tracé et dessin architectural », qui tourne entièrement dans le navigateur.

[![Démo](https://img.shields.io/badge/démo-en%20ligne-2ea44f?logo=githubpages&logoColor=white)](https://mldv-ssh.github.io/revision-dessin-archi/)
[![Last commit](https://img.shields.io/github/last-commit/mldv-ssh/revision-dessin-archi?color=blue)](https://github.com/mldv-ssh/revision-dessin-archi/commits)
![Dépendances](https://img.shields.io/badge/dépendances-0-success)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![C#](https://img.shields.io/badge/C%23-512BD4?logo=dotnet&logoColor=white)
![PowerShell](https://img.shields.io/badge/PowerShell-5391FE?logo=powershell&logoColor=white)

**[mldv-ssh.github.io/revision-dessin-archi](https://mldv-ssh.github.io/revision-dessin-archi/)**

</div>

## Fonctionnalités

- Leçons (documents, cartouche, échelles, cotation, niveaux et nus, escaliers, traits, coupes et ombres, orientation) avec calculateur d'échelle interactif
- Quiz corrigés instantanément, avec des calculs générés aléatoirement (échelles, marches, niveaux, cotes)
- Le contrôle : toutes les questions de l'évaluation, avec zone de réponse pour les questions à rédiger, puis correction et auto-évaluation
- Flashcards et fiche résumé
- Examen blanc chronométré, noté sur 20
- Recherche dans tout le contenu
- Progression sauvegardée en local (`localStorage`), utilisable sur téléphone

Aucun serveur, aucune dépendance : l'application complète est un seul fichier `index.html`.

## Lancer en local

```bash
git clone https://github.com/mldv-ssh/revision-dessin-archi.git
```

Ouvrir ensuite `index.html` dans un navigateur.

## Structure

```
src/
├── course.js      catégories, leçons, fiche résumé, flashcards
├── questions.js   questions des quiz et générateurs aléatoires
├── evals.js       questions du contrôle et corrections
├── search.js      moteur de recherche dans tout le contenu
├── app.js         interface
├── style.css
├── index.html     gabarit
└── Launcher.cs    lanceur Windows (ArchiMaster.exe)
build.ps1          script de build
tests/             audit du contenu
index.html         fichier généré, servi par GitHub Pages
```

## Build

Les sources sont dans `src/`. Après une modification :

```powershell
powershell -ExecutionPolicy Bypass -File build.ps1
```

La version affichée dans l'appli est calculée automatiquement : `VERSION` (ex. 1.0) suivi du nombre de commits, et la date est celle de la dernière modification. Le script régénère `index.html` et crée `ArchiMaster.exe` et `ArchiMaster.html` sur le Bureau.

Le site est déployé via GitHub Pages : pousser `index.html` suffit à le mettre à jour.

## Tests

```bash
node tests/audit.js
```

`audit.js` vérifie que chaque question a une correction valide, que les générateurs produisent des questions cohérentes, que le contrôle est complet et que la recherche trouve les notions clés.
