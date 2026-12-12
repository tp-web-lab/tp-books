"""Generate the reading edition from Jimmy Roussel's published HTML."""
from pathlib import Path
from html import escape
import json

root = Path(__file__).resolve().parents[1]
docs = root / "public/docs"
chapters = [
    (1, "liminaires", "Couverture et tables"),
    (7, "lois", "Lois de l’optique géométrique"),
    (13, "miroirs", "Les miroirs"),
    (23, "lentilles", "Les lentilles minces"),
    (35, "instruments", "Quelques instruments"),
    (45, "fermat", "Principe de Fermat"),
    (61, "references", "Pour en savoir plus"),
    (63, "symboles", "Grandeurs physiques et symboles mathématiques"),
]

activities = {
    10: ("Réflexion sur un miroir plan",
         "On cherche à vérifier la loi de la réflexion. Depuis la palette, placez une source ponctuelle en (200, 0) et un miroir plan en (500, 0). Sélectionnez la source et réglez le nombre de rayons sur 1.",
         "Orientez le rayon successivement à 5°, 10° et 20°. Pour chaque orientation, activez l’outil de mesure des angles optiques (icône perpendiculaire) et sélectionnez le point d’impact sur le miroir. Relevez les angles d’incidence et de réflexion par rapport à la normale. Quelle relation vérifiez-vous ?",
         "La normale au miroir est horizontale. Les angles d’incidence et de réflexion mesurés depuis cette normale sont égaux."),
    11: ("Passage de l’air au verre",
         "Placez une source ponctuelle en (160, 0) et un dioptre plan en (320, 0). Réglez la source sur un seul rayon orienté à 20°. Sur le dioptre, réglez l’indice de gauche à 1 (air) et celui de droite à 1,5 (verre).",
         "Prévoyez si le rayon se rapproche de la normale dans le verre. Réglez ensuite l’indice de droite sur 1 et observez la trajectoire.",
         "À 20° d’incidence, la loi des sinus donne environ 13,2° dans le verre d’indice 1,5. Avec deux indices égaux, le rayon continue en ligne droite."),
    19: ("Foyer d’un miroir concave",
         "Placez une source ponctuelle en (100, 0) et un miroir concave en (400, 0). Donnez au miroir un rayon de courbure de 200 unités. Réglez la source sur cinq rayons, avec une ouverture de 14° et une orientation de 0°.",
         "Le centre de courbure est à 200 unités devant le miroir. Placez la source en ce point. Où les rayons réfléchis se croisent-ils ?",
         "Un rayon issu du centre frappe la surface suivant sa normale. Il revient sur son trajet et repasse par le centre."),
    27: ("Image à deux distances focales",
         "Placez un objet fléché de hauteur 50 en (100, 0), une lentille convergente de distance focale 100 en (300, 0) et un écran en (650, 0). Orientez la flèche vers le haut.",
         "L’objet est à 200 unités de la lentille de focale 100. Prévoyez la position de l’image et déplacez l’écran pour la vérifier.",
         "Les rayons issus du sommet se croisent à 200 unités après la lentille, en x = 500. L’image est renversée et de même taille que l’objet."),
    30: ("Projection agrandie",
         "Placez un objet fléché de hauteur 30 en (150, 0), une lentille convergente de distance focale 100 en (300, 0) et un écran en (650, 0). Orientez la flèche vers le haut.",
         "Avec l’objet à 150 unités de la lentille, cherchez la position de l’écran qui donne une image nette. Comparez les hauteurs.",
         "La distance image vaut 300 unités, donc x = 600 pour l’écran. Le grandissement vaut −2."),
    37: ("La loupe",
         "Placez un objet fléché de hauteur 20 en (240, 0) et une lentille convergente de distance focale 100 en (300, 0). Orientez la flèche vers le haut.",
         "L’objet est à 60 unités d’une lentille de focale 100. Les rayons émergents se rencontrent-ils ? Rapprochez l’objet du foyer.",
         "Les prolongements se croisent du côté de l’objet. L’image est virtuelle et droite. Les rayons émergents deviennent parallèles lorsque l’objet atteint le foyer."),
    49: ("Trajet stationnaire au dioptre",
         "Placez une source ponctuelle en (160, 0) et un dioptre plan en (320, 0). Réglez les indices à 1 à gauche et à 1,5 à droite. Faites partir de la source un seul rayon orienté à 20°.",
         "Fixez deux points A et B sur le rayon, de part et d’autre du dioptre. Comparez sur papier le chemin optique du trajet observé à celui d’un trajet qui coupe le dioptre un peu plus haut.",
         "Calculez AI + 1,5 IB pour les deux points de passage I. Ici le trajet réfracté minimise cette somme. Sa dérivée le long du dioptre s’annule au passage observé."),
}

import re
import subprocess
from urllib.parse import urljoin
from bs4 import BeautifulSoup, Comment

sources = ["lois-de-descartes","miroirs-spheriques","lentilles-minces","instruments","principe-de-fermat"]
targets = [{"réflexion":10,"réfraction":11},{"construction-des-rayons-lumineux":19},{"construction-des-rayons-lumineux":27,"projection-dune-image":30},{"principe-dune-loupe":37},{"réfraction":49}]
from numbering import number, TOC
pattern = re.compile(r'\\begin\{(equation|align)\}.*?\\end\{\1\}|\\\[.*?\\\]|\\\(.*?\\\)', re.S)
for position, ((_,slug,title),source,placements) in enumerate(zip(chapters[1:6],sources,targets),1):
    # Keep the original edition’s fragment IDs stable for existing bookmarks.
    chapter = "A" if slug=="fermat" else str(position)
    url = f"https://femto-physique.fr/optique/{source}.php"
    article = BeautifulSoup((root/f"source/html/{source}.html").read_text(),"html5lib").article
    for tag in article.select("nav,script,style"): tag.decompose()
    for comment in article.find_all(string=lambda t:isinstance(t,Comment)): comment.extract()
    timeline = article.select_one('iframe[src^="https://cdn.knightlab.com/libs/timeline3/latest/embed/index.html?"]')
    for tag in article.select("canvas,iframe"):
        if tag is timeline:
            continue
        if tag.get("data-processing-sources") == "./simu/dispersionSpherique2.pde":
            tag.find_parent("figure").figcaption.string = "Dispersion d’un rayon lumineux par une goutte d’eau sphérique."
            tag.replace_with("WATER_DROP_BENCH")
            continue
        if tag.get("data-processing-sources") == "./simu/arcenciel3.pde":
            tag.replace_with("RAINBOW_SIMULATION")
            continue
        link = BeautifulSoup(f'<a href="{url}">Consulter cette animation sur Femto-physique</a>',"html.parser").a
        tag.replace_with(link)
    for tag in article.select("input,button,select"): tag.decompose()
    for tag in article.find_all(True):
        tag.attrs = {k:v for k,v in tag.attrs.items() if k in ("id","src","href","alt","rowspan","colspan","title","start")}
    if timeline is not None:
        from timeline import export_timeline, render_entries
        timeline_entries = render_entries(export_timeline(root))
        timeline.name="tp-timeline"
        timeline.attrs={"interactive":"","lang":"fr","aria-label":"Frise chronologique de l’histoire de l’optique"}
    if slug == "lois":
        ether_heading = article.find("h3", string="Histoire : l'hypothèse de l'Ether")
        note = ether_heading.parent
        note.name = "tp-post-it"
        note.attrs = {"heading": ether_heading.get_text(), "lite": ""}
        ether_heading.decompose()
        takeaway = article.find("p", string=re.compile(r"^On retiendra\s*:"))
        takeaway.insert_before(note.extract())
        note["class"] = ["history-aside"]
        for title_text in ("Postulat de l'optique géométrique", "Indice de réfraction", "Lois de la réflexion", "Lois de la réfraction"):
            heading = article.find("h3", id=False, string=title_text)
            block = heading.parent
            card = BeautifulSoup(
                '<tp-card class="optics-definition"><dl><dt>header</dt><dd></dd>'
                '<dt>main</dt><dd></dd></dl></tp-card>', "html.parser"
            ).find("tp-card")
            header, main = card.find_all("dd")
            header.extend(list(heading.contents))
            heading.decompose()
            for child in list(block.contents):
                main.append(child.extract())
            block.replace_with(card)
    for link in article.select("a[href]"):
        href=link["href"]
        link["href"]=f"#/{slug}.html{href}" if href.startswith("#") and article.find(id=href[1:]) else urljoin(url,href)
    for i,img in enumerate(article.select("img"),1):
        path=f"figures/{source}-"+img["src"].split("/")[-1]
        assert (root/"public"/path).is_file(),path
        img["src"]=path
        fig=img.find_parent("figure")
        caption=fig.figcaption.get_text(strip=True) if fig and fig.figcaption else ""
        img["alt"]=img.get("alt") or caption or f"{title}, illustration {i}"
        img["id"]=img.get("id",f"illustration-{i}")
    expressions=[]
    def formula(m):
        raw=m[0]
        display=not raw.startswith(r'\(')
        tex=raw if m[1] else raw[2:-2]
        tex=re.sub(r'\\fcolorbox\{[^}]+\}\{[^}]+\}\{\\quad\s*\\\((.*?)\\\)\s*\\quad\}',r'\1',tex,flags=re.S)
        tex=re.sub(r'\\(begin|end)\{equation\}', '',tex).replace('{align}','{aligned}').replace('{split}','{aligned}')
        expressions.append((tex.strip(),display))
        return f'MATHPLACE{len(expressions)-1}END'
    for t in list(article.strings): t.replace_with(pattern.sub(formula,str(t)))
    maths=json.loads(subprocess.check_output(["node",root/"scripts/math.cjs"],input=json.dumps(expressions).encode()))
    for anchor,n in placements.items():
        heading=article.find(id=anchor)
        following=heading.find_next_sibling(['h2','h3'])
        label,setup,question,hint=activities[n]
        graph=dict(version=1,title=label,data=dict(axisY=240),nodes=[],edges=[])
        value=json.dumps(graph,ensure_ascii=False)
        html = f"""
        <tp-exercise open lang="fr"><dl>
          <dt>Title</dt><dd><span class="simulation-title" id="experience-{n}"><span data-numbering-caption>{escape(label)}</span></span></dd>
          <dt>Context</dt><dd><p>{escape(setup)}</p><tp-graph-geometric-optics grid palette><script type="tp/graph">{value}</script></tp-graph-geometric-optics></dd>
          <dt>Questions</dt><dd><ol><li><tp-question open="input"><dl>
            <dt>Title</dt><dd>À vous de simuler</dd>
            <dt>Prompt</dt><dd>{escape(question)}</dd>
            <dt>Form</dt><dd><tp-textfield multiline label="Vos observations"></tp-textfield></dd>
            <dt>Solution</dt><dd><p><strong>Piste de vérification</strong></p><p>{escape(hint)}</p></dd>
          </dl></tp-question></li></ol></dd>
        </dl></tp-exercise>"""
        lab = BeautifulSoup(html, "html.parser").find("tp-exercise")
        if following: following.insert_before(lab)
        else: heading.parent.append(lab)
    body=re.sub(r'MATHPLACE(\d+)END',lambda m:maths[int(m[1])],article.decode_contents())
    body=number(body.strip(),chapter,root)
    if "WATER_DROP_BENCH" in body:
        bench = {'version': 1, 'title': 'Dispersion dans une goutte d’eau', 'data': {'axisY': 240}, 'nodes': [{'id': 'S', 'type': 'optics-point-source', 'x': 115, 'y': 150, 'data': {'rayCount': 1, 'orientationAngle': 0, 'openingAngle': 0}}, {'id': 'G', 'type': 'optics-water-drop', 'x': 470, 'y': 250, 'data': {'radius': 115}}], 'edges': []}
        graph = json.dumps(bench, ensure_ascii=False)
        body = body.replace("WATER_DROP_BENCH", (
            f'<tp-graph-geometric-optics grid=""><script type="tp/graph">{graph}</script></tp-graph-geometric-optics>'
            '<p>Déplacez la goutte verticalement. Comparez le faisceau transmis et celui qui ressort après une réflexion interne. Que deviennent les couleurs quand le rayon passe par le centre ?</p>'
        ))
    if "RAINBOW_SIMULATION" in body:
        # Keep the authored program in its public file, outside page conversions.
        assert (root / "public/data/lois/arc_en_ciel.py").is_file()
        body = body.replace("RAINBOW_SIMULATION", (
            '<p>Exécutez <code>lancer(100000)</code> pour afficher le premier arc-en-ciel. Chaque nouvel appel ajoute cent mille rayons et met à jour la même image cumulée. Adapté du <a href="https://femto-physique.fr/optique/simu/arcenciel3.pde">programme de Jimmy Roussel</a>.</p>\n'
            '<tp-python src="../data/lois/arc_en_ciel.py" filename="arc_en_ciel.py" query="lancer(100000)"></tp-python>'
        ))
    if timeline is not None:
        body=body.replace("</tp-timeline>",timeline_entries+"</tp-timeline>",1)
    if slug == "lois":
        from external_fragments import externalize_lois
        body = externalize_lois(body, root)
        for heading, selector in (("Bibliographie", "tp-biblio"), ("Notes", "tp-note"), ("Liste des figures", "figure[data-series]")):
            body += f'\n<h2 class="unnumbered">{heading}</h2>\n<tp-listof selector="{selector}"></tp-listof>'
    appendix = ' data-appendix' if slug == 'fermat' else ''
    (docs/f"{slug}.html").write_text(f'<h1{appendix}>{escape(title)}</h1>\n{TOC}\n{body}\n')

def links(items):
    rows = [f'  <li><a href="{escape(url)}">{escape(label)}</a></li>' for url, label in items]
    return "\n".join(["<ul>", *rows, "</ul>", ""])

navigation = [(f"{slug}.html", ("Annexe — " if slug=="fermat" else "") + title) for _, slug, title in chapters]
labs = "Simulations"
(docs/"sidebar.html").write_text(links([("cover.html", "Présentation"), *navigation, ("experiences.html", labs)]))
(docs/"experiences.html").write_text(f'<h1 class="unnumbered">{labs}</h1>\n{TOC}\n<tp-global-listof selector=".simulation-title"></tp-global-listof>\n')
(docs/"liminaires.html").write_text(
    f'<h1 class="unnumbered">Cours d’optique géométrique</h1>\n{TOC}\n'
    '<p>Jimmy Roussel, professeur agrégé à l’École nationale supérieure de chimie de Rennes. © 2024 Jimmy Roussel. '
    '<a href="https://creativecommons.org/licenses/by-nc/4.0/deed.fr">CC BY-NC 4.0</a>.</p>\n'
    '<h2 class="unnumbered">Table des matières</h2>\n' + links(("#/" + page, title) for page, title in navigation[1:])
    + '<p>Les numéros sans préfixe suivent le PDF. Les numéros W repèrent les équations supplémentaires de l’édition web, y compris celles laissées sans numéro dans le PDF. Les figures et tableaux web ont leur propre série.</p>\n'
    + ''.join(f'<h2 class="unnumbered">{heading}{suffix}</h2>\n<tp-global-listof selector="{tag}[data-series={series}]{suffix_selector}"></tp-global-listof>\n'
              for series,suffix in [('pdf',''),('web',' de l’édition web')]
              for tag,heading,suffix_selector in [('figure','Figures',' > figcaption'),('table','Tableaux',''),('tp-equanum','Équations','')])
)

from format_html import format_pages
format_pages(docs)
