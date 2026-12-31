# Portfolio de Jibril Zoubagh

Portfolio de BTS SIO, option SISR. Site publié avec GitHub Pages : https://deoxide-f1.github.io

Un câble réseau part d'un connecteur RJ45 en 3D, traverse toute la page et se branche sur Contact. L'ambiance est inspirée du site du pilote de F1 Lando Norris.

## Organisation

| Fichier | Rôle |
| --- | --- |
| `index.html` | toute la page, fiches des projets comprises |
| `style.css` | la mise en forme, version papier incluse |
| `js/app.js` | défilement, menu, parcours, fiches, contact |
| `js/cable.js` | le câble qui se déroule et vibre |
| `js/minis.js` | les petites démos des compétences et de la veille |
| `js/synthese.js` | le panneau qui relie projets et compétences |
| `js/son.js` | les sons, coupés par défaut |
| `js/plug.js` | le connecteur 3D, compressé avec Three.js (source lisible : `sources/connecteur-3d.js`) |
| `sources/connecteur.bin` | le modèle du connecteur, fait dans Blender |
| `img/switch-*.webp`, `img/fiche.webp` | le switch et la fiche de Contact, rendus dans Blender |

Aucun outil à installer : il suffit d'ouvrir le dossier avec un serveur local, par exemple `python3 -m http.server`.

L'ancienne version, inspirée de Persona 5, reste dans la branche `ancienne-version`.

Les éléments libres utilisés et leurs licences sont listés dans `LICENCES.txt`.
