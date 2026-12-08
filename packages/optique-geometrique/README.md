# Optique géométrique

Édition interactive en français du cours de Jimmy Roussel (2024). Voir la présentation dans TP Books et le fichier NOTICE.md pour la licence CC BY-NC 4.0.

Depuis tp-books, lancer `pnpm dev:optique` après installation des dépendances et construction de tp-components. Depuis ce paquet, `pnpm test` contrôle l’empreinte du PDF, le texte structuré et les montages. `pnpm build` construit le site statique.

Les quatre chapitres et l’annexe Fermat proviennent des articles de Jimmy Roussel conservés dans source/html (https://femto-physique.fr/optique/ suivi du nom de fichier avec extension .php). Les illustrations locales sont dans public/figures. La frise tp-timeline présente onze entrées HTML en listes de description, générées depuis source/optics-timeline.csv. Dix illustrations sont distantes. Pour 1657, TP Books reprend la figure A.6 locale en complément de la citation de la feuille. Les autres animations externes sont accessibles par lien. La bibliographie et le glossaire ont été transcrits du PDF de 2024. Les versions web et imprimée peuvent différer.

Pour régénérer les chapitres et les tables, installer pymupdf, beautifulsoup4 et html5lib dans un environnement Python activé, puis installer KaTeX avec `npm install --prefix /tmp/opt-math katex@0.16.47` et lancer `NODE_PATH=/tmp/opt-math/node_modules pnpm adapt`. KaTeX produit du MathML à la génération. Le navigateur compose ensuite les formules nativement.

Le lecteur tp-html-multi-pages charge directement les fragments de public/docs. La couverture, la bibliographie et le glossaire sont édités en HTML. Le générateur produit les autres fragments et sidebar.html.

La numérotation est définie par l’attribut `numbering` du lecteur dans `index.html`. Les chapitres suivent l’ordre du sommaire. L’annexe est signalée par `data-appendix`, les pages liminaires par `unnumbered`. Les figures, tableaux et équations du PDF et du web ont des séries distinctes. Les expériences et leurs liens sont recensés automatiquement. Les identifiants historiques restent les destinations des anciens liens.
