# Sources TikZ des chapitres d’optique

Fichiers `.tex` de Jimmy Roussel, extraits sans modification des archives proposées par Femto-physique (consultées le 11 décembre 2026) :

- Miroirs : https://femto-physique.fr/optique/tikz/miroirs_tikz.zip
- Lentilles : https://femto-physique.fr/optique/tikz/lentilles_tikz.zip
- Instruments : https://femto-physique.fr/optique/tikz/instruments_tikz.zip
- Fermat : https://femto-physique.fr/optique/tikz/tikz_fermat.zip

Seuls les fichiers nécessaires aux illustrations du livre sont conservés. Le répertoire `source/` fourni reste inchangé. `../chapters.json` indique pour chaque illustration le fichier original et les numéros des dessins (à partir de 1). `scripts/tikz_chapters.py` en extrait des fragments autonomes dans `public/data/NAME/tikz/` : styles incorporés, préambules d’impression retirés, couleurs dvips explicites et puces Unicode remplacées par leur équivalent TeX. Le symbole `\copyright` du schéma Reflex est transcrit `(c)` pour éviter la police TS1 absente de TikZJax ; le crédit est conservé. Les photographies et le dessin anatomique de l’œil n’ont pas de source dans ces archives. L’animation de la lunette reste accessible sous son schéma TikZ.
