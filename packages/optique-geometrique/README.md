# Optique géométrique

Édition interactive en français du cours de Jimmy Roussel (2024). Voir la présentation dans TP Books et le fichier NOTICE.md pour la licence CC BY-NC 4.0.

Depuis tp-books, lancer `pnpm dev:optique` après installation des dépendances et construction de tp-components. Depuis ce paquet, `pnpm test` contrôle l’empreinte du PDF, le texte structuré et les montages. `pnpm build` construit le site statique.

Les quatre chapitres et l’annexe Fermat proviennent des articles de Jimmy Roussel conservés dans source/html (https://femto-physique.fr/optique/ suivi du nom de fichier avec extension .php). Les illustrations locales sont dans public/figures. La frise tp-timeline présente onze entrées HTML en listes de description, générées depuis source/optics-timeline.csv. Dix illustrations sont distantes. Pour 1657, TP Books reprend la figure A.6 locale en complément de la citation de la feuille. Les autres animations externes sont accessibles par lien. La bibliographie et le glossaire ont été transcrits du PDF de 2024. Les versions web et imprimée peuvent différer.

Les figures 1.1, 1.4, 1.5 et 1.6 du chapitre « Lois de l’optique géométrique » sont composées par `tp-tikz`. Les fichiers originaux de Jimmy Roussel sont conservés dans `source/tikz/`. Le générateur extrait les dessins avec leurs définitions de style. Pour la figure 1.1, il utilise la transcription TikZ du SVG de la page web (`scripts/tikz/spectre.tex`), dont les axes et les couleurs diffèrent de ceux du dessin archivé. [Archive TikZ de Femto-physique](https://femto-physique.fr/optique/tikz/fondements_tikz.zip)

Pour régénérer les chapitres et les tables, installer pymupdf, beautifulsoup4 et html5lib dans un environnement Python activé, puis installer KaTeX avec `npm install --prefix /tmp/opt-math katex@0.16.47` et lancer `NODE_PATH=/tmp/opt-math/node_modules pnpm adapt`. KaTeX produit du MathML à la génération. Le navigateur compose ensuite les formules nativement.

Le lecteur tp-html-multi-pages charge directement les fragments de public/docs. La couverture, la bibliographie et le glossaire sont édités en HTML. Le générateur produit les autres fragments et sidebar.html.

La numérotation est définie par l’attribut `numbering` du lecteur dans `index.html`. Les chapitres suivent l’ordre du sommaire. L’annexe est signalée par `data-appendix`, les pages liminaires par `unnumbered`. Les figures, tableaux et équations du PDF et du web ont des séries distinctes. Chaque simulation est un `tp-exercise` dont le contexte décrit les objets, leurs coordonnées et leurs réglages. Le banc est initialement vide et sa palette est ouverte. Les titres numérotés et leurs liens sont recensés dans la liste des simulations. Les identifiants historiques restent les destinations des anciens liens.


### Mettre à jour la calculatrice

Le bouton Calculator du bandeau ouvre `tp-calculator`. Le livre charge la version compilée dans `tp-components/dist`, et non les sources TypeScript. Après une modification de la calculatrice, depuis la racine de `tp-books` :

```sh
pnpm --dir ../tp-components build
pnpm --filter @tp/book-optique-geometrique test
pnpm --filter @tp/book-optique-geometrique build
```

Recharger ensuite la page du livre. En développement, relancer `pnpm dev:optique` si le serveur conserve les anciens fichiers compilés. Pour le site statique, utiliser le nouveau répertoire `packages/optique-geometrique/dist`.

### Régénération des pages

Le générateur utilise KaTeX (dépendance de développement du paquet) et les dépendances Python de `scripts/requirements.txt`. Installer celles-ci dans un environnement virtuel avant de lancer `pnpm adapt`. Les exercices édités de réflexion et de réfraction sont conservés dans `public/data/lois/*-exercise.html` ; le générateur les référence sans écraser leurs questions. La frise et la bibliographie sont régénérées depuis `scripts/timeline.py`, `scripts/history_sources.py` et les sources originales.

Le programme de l’arc-en-ciel est édité directement dans `public/data/lois/arc_en_ciel.py`. Le générateur conserve ce fichier et le référence avec `tp-python src="../data/lois/arc_en_ciel.py"`. NumPy et Matplotlib sont chargés automatiquement à partir des imports ; aucun `await` au niveau principal n’est nécessaire. `lancer(n)` ajoute les rayons au calcul cumulé et actualise la même image avec `imshow`, `set_data` et `plt.show(block=False)`, sans accès au DOM ni au canvas. Le programme attend le premier appel depuis l’interpréteur avant de calculer une image.

Les quatre figures TikZ du chapitre « Lois de l’optique géométrique » sont chargées par `tp-tikz src` depuis `public/data/lois/tikz/` : `spectre-electromagnetique.tex`, `reflexion.tex`, `refraction.tex` et `reflexion-totale.tex`. `scripts/tikz_figures.py` régénère ces fichiers avec leurs définitions de style et leurs crédits, depuis les sources conservées sous `source/tikz/` et la transcription du spectre dans `scripts/tikz/spectre.tex`.

Les chapitres « Miroirs », « Lentilles », « Instruments » et « Fermat » chargent également leurs schémas avec `tp-tikz src`, depuis `public/data/{miroirs,lentilles,instruments,fermat}/tikz/` (respectivement 14, 15, 8 et 9 fichiers). Les figures de formation d’image par une lentille gardent leurs trois cas. Les photographies et le dessin anatomique de l’œil restent des images ; l’animation de la lunette est conservée dans un volet sous son schéma. Les sources de Jimmy Roussel, extraites des archives de Femto-physique, sont conservées sous `scripts/tikz/originals/`, avec leur provenance. `scripts/tikz/chapters.json` indique les correspondances entre illustrations et dessins ; `scripts/tikz_chapters.py` produit les fragments autonomes et leurs références après la numérotation des figures.
