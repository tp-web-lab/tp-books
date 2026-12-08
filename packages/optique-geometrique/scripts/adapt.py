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

def node(kind, label, x, **data):
    return dict(id=label, label=label, type='optics-'+kind, x=x, y=240, data=data)

obj = node("source", "Objet", 100, height=50, rayCount=3)
lens = node("converging-lens", "L", 300, focalLength=100)
screen = node("screen", "Écran", 450)
point = node("point-source", "S", 160, rayCount=1, openingAngle=0, orientationAngle=20)
interface = node("plane-interface", "D", 320, leftIndex=1, rightIndex=1.5, height=260)
activities = {
    10: ("Réflexion sur un miroir plan", [point,node("mirror","M",320,height=260)],
         "Prévoyez la direction du rayon réfléchi. Changez l’orientation de S de 20° à 30° et comparez les deux trajets.",
         "La normale au miroir est horizontale. Les angles d’incidence et de réflexion mesurés depuis cette normale sont égaux."),
    11: ("Passage de l’air au verre", [point,interface],
         "Prévoyez si le rayon se rapproche de la normale dans le verre. Réglez ensuite l’indice de droite sur 1 et observez la trajectoire.",
         "À 20° d’incidence, la loi des sinus donne environ 13,2° dans le verre d’indice 1,5. Avec deux indices égaux, le rayon continue en ligne droite."),
    19: ("Foyer d’un miroir concave", [node("point-source","S",100,rayCount=5,openingAngle=14),node("concave-mirror","M",400,radius=200,height=180)],
         "Le centre de courbure est à 200 unités devant le miroir. Placez la source en ce point. Où les rayons réfléchis se croisent-ils ?",
         "Un rayon issu du centre frappe la surface suivant sa normale. Il revient sur son trajet et repasse par le centre."),
    27: ("Image à deux distances focales", [obj,lens,screen],
         "L’objet est à 200 unités de la lentille de focale 100. Prévoyez la position de l’image et déplacez l’écran pour la vérifier.",
         "Les rayons issus du sommet se croisent à 200 unités après la lentille, en x = 500. L’image est renversée et de même taille que l’objet."),
    30: ("Projection agrandie", [node("source","Objet",150,height=30,rayCount=3),lens,screen],
         "Avec l’objet à 150 unités de la lentille, cherchez la position de l’écran qui donne une image nette. Comparez les hauteurs.",
         "La distance image vaut 300 unités, donc x = 600 pour l’écran. Le grandissement vaut −2."),
    37: ("La loupe", [node("source","Objet",240,height=20,rayCount=3),lens],
         "L’objet est à 60 unités d’une lentille de focale 100. Les rayons émergents se rencontrent-ils ? Rapprochez l’objet du foyer.",
         "Les prolongements se croisent du côté de l’objet. L’image est virtuelle et droite. Les rayons émergents deviennent parallèles lorsque l’objet atteint le foyer."),
    49: ("Trajet stationnaire au dioptre", [point,interface],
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
        heading = article.find("h3", string="Postulat de l'optique géométrique")
        block = heading.parent
        card = BeautifulSoup(
            '<tp-card class="optics-postulate"><dl><dt>header</dt><dd></dd>'
            '<dt>main</dt><dd></dd></dl></tp-card>', "html.parser"
        ).find("tp-card")
        header, main = card.find_all("dd")
        heading.name = "h4"
        header.append(heading.extract())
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
        label,nodes,question,hint=activities[n]
        graph=dict(version=1,title=label,data=dict(axisY=240),nodes=nodes,edges=[])
        value=json.dumps(graph,ensure_ascii=False)
        html=f'<section class="optics-lab" id="experience-{n}"><h3 data-numbering-caption>{label}</h3><p>{question}</p><tp-graph-geometric-optics grid><script type="tp/graph">{value}</script></tp-graph-geometric-optics><details><summary>Piste de vérification</summary><p>{hint}</p></details></section>'
        lab=BeautifulSoup(html,"html.parser").section
        if following: following.insert_before(lab)
        else: heading.parent.append(lab)
    body=re.sub(r'MATHPLACE(\d+)END',lambda m:maths[int(m[1])],article.decode_contents())
    body=number(body.strip(),chapter,root)
    if timeline is not None:
        body=body.replace("</tp-timeline>",timeline_entries+"</tp-timeline>",1)
    if slug == "lois":
        for heading, selector in (("Bibliographie", "tp-biblio"), ("Notes", "tp-note"), ("Liste des figures", ".figure-entry")):
            body += f'\n<h2 class="unnumbered">{heading}</h2>\n<tp-listof selector="{selector}"></tp-listof>'
    appendix = ' data-appendix' if slug == 'fermat' else ''
    (docs/f"{slug}.html").write_text(f'<h1{appendix}>{escape(title)}</h1>\n{TOC}\n<article class="optics-text">\n{body}\n</article>\n')

def links(items):
    rows = [f'  <li><a href="{escape(url)}">{escape(label)}</a></li>' for url, label in items]
    return "\n".join(["<ul>", *rows, "</ul>", ""])

navigation = [(f"{slug}.html", ("Annexe — " if slug=="fermat" else "") + title) for _, slug, title in chapters]
labs = "Expériences TP Books"
(docs/"sidebar.html").write_text(links([("cover.html", "Présentation"), *navigation, ("experiences.html", labs)]))
(docs/"experiences.html").write_text(f'<h1 class="unnumbered">{labs}</h1>\n{TOC}\n<tp-global-listof selector=".optics-lab"></tp-global-listof>\n')
(docs/"liminaires.html").write_text(
    f'<h1 class="unnumbered">Cours d’optique géométrique</h1>\n{TOC}\n'
    '<p>Jimmy Roussel, professeur agrégé à l’École nationale supérieure de chimie de Rennes. © 2024 Jimmy Roussel. '
    '<a href="https://creativecommons.org/licenses/by-nc/4.0/deed.fr">CC BY-NC 4.0</a>.</p>\n'
    '<h2 class="unnumbered">Table des matières</h2>\n' + links(("#/" + page, title) for page, title in navigation[1:])
    + '<p>Les numéros sans préfixe suivent le PDF. Les numéros W repèrent les équations supplémentaires de l’édition web, y compris celles laissées sans numéro dans le PDF. Les figures et tableaux web ont leur propre série.</p>\n'
    + ''.join(f'<h2 class="unnumbered">{heading}{suffix}</h2>\n<tp-global-listof selector="{tag}[data-series={series}]"></tp-global-listof>\n'
              for series,suffix in [('pdf',''),('web',' de l’édition web')]
              for tag,heading in [('.figure-entry','Figures'),('table','Tableaux'),('tp-equanum','Équations')])
)
