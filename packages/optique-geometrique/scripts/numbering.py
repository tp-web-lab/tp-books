"""Concordance with the 2024 PDF. Positions refer to the frozen HTML sources."""
from collections import Counter
import re
import pymupdf
from bs4 import BeautifulSoup

TOC = '<tp-toc expand-all position="end"></tp-toc>'
# Zero-based display equations, in PDF number order.
EQUATIONS = {'1':[1,4,5,7,8], '2':[4,8,14,15], '3':[1,2,5,8,9],
             '4':[2,8,19,25], 'A':[14,16,31,37,55]}
# PDF page (one-based), bounding rectangle in points, caption.
CUTS = {
 '1.6':(12,(68,78,525,224),'Phénomène de réflexion totale.'),
 '1.7':(12,(66,386,210,495),'Dispersion de la lumière dans une goutte d’eau.'),
 '3.8':(28,(60,199,556,606),'Construction des images pour une lentille convergente.'),
 '3.9':(29,(60,198,556,615),'Construction des images pour une lentille divergente.'),
 '4.5':(38,(215,461,528,600),'Le disque oculaire est l’image de la pupille d’entrée.')
}

def number(body, chapter, root):
    soup = BeautifulSoup(body, 'html.parser')
    counters = Counter()

    def serial(kind, web=False):
        counters[kind,web] += 1
        return ('W' if web else '') + f'{chapter}.{counters[kind,web]}'

    for i,m in enumerate(soup.select('math[display=block]')):
        web = i not in EQUATIONS[chapter]
        num = serial('equation',web)
        key = 'eq-'+num.replace('.','-')
        m.wrap(soup.new_tag('tp-equanum', attrs={'id':key,'ref':key,'data-series':'web' if web else 'pdf'}))
    for anchor in soup.select('a[href]'):
        dest=anchor['href'].split('#')[-1]
        if dest in ('Eq2','eq:iconale'):
            anchor.replace_with(soup.new_tag('tp-ref',href='=eq-'+chapter+'-4'))
        elif dest=='lentilles-accolées':
            anchor.string='Lentilles accolées'
        elif re.fullmatch(r'\[\d+\]',anchor.get_text(strip=True)) and soup.find(id=dest):
            entry=soup.find(id=dest)
            key='bib-'+dest.replace(':','-')
            if not soup.find('tp-biblio',ref=key):
                definition=soup.new_tag('tp-biblio',ref=key)
                definition.string=entry.get_text(' ',strip=True)
                entry.append(definition)
            anchor.replace_with(soup.new_tag('tp-ref',href='@'+key))
    for img in soup.select('img'):
        if not img.find_parent('figure'):
            fig=img.wrap(soup.new_tag('figure'))
            cap=soup.new_tag('figcaption')
            cap.string='Rayon réfléchi par un miroir sphérique.' if chapter=='2' else img['alt']
            fig.append(cap)
            if chapter=='A': fig['data-series']='web'
            if chapter=='2' and fig.find_parent('details'):
                fig.find_parent('details').insert_before(fig.extract())
    originals=soup.select('figure')
    with pymupdf.open(root/'source/book-optgeo.pdf') as pdf:
        for num,(page,rect,caption) in CUTS.items():
            if not num.startswith(chapter): continue
            path=f'figures/pdf-{num}.png'
            pdf[page-1].get_pixmap(matrix=pymupdf.Matrix(2,2),clip=pymupdf.Rect(rect)).save(root/'public'/path)
            fig=soup.new_tag('figure')
            fig.append(soup.new_tag('img',src=path,alt=caption))
            cap=soup.new_tag('figcaption')
            cap.string=caption
            fig.append(cap)
            if chapter=='4':
                soup.find(string=re.compile('Le disque oculaire')).find_parent('p').insert_after(fig)
            else:
                originals[{'1.6':5,'1.7':6,'3.8':7,'3.9':7}[num]].insert_before(fig)
    for item in soup.select('figure,table'):
        table=item.name=='table'
        web=(chapter!='1') if table else (not item.img or item.get('data-series')=='web')
        kind='Tableau' if table else 'Figure'
        num=serial(kind,web)
        old=item.get('id')
        key=kind.lower()+'-'+num.replace('.','-')
        item['id']=key
        item['data-series']='web' if web else 'pdf'
        cap=item.find('caption' if table else 'figcaption')
        if not cap:
            cap=soup.new_tag('caption' if table else 'figcaption')
            item.insert(0,cap)
        if table and cap.get_text(strip=True) == 'Quelques indices de réfraction':
            item['class'] = ['refractive-indices']
        if old:
            cap['id']=old
            for a in soup.select('a[href]'):
                if a['href'].endswith('#'+old):
                    a['href']=a['href'].rsplit('#',1)[0]+'#'+key
                    a.string='figure'
                    a['data-numbering-ref']=key
    if chapter == "1":
        from history_sources import annotate
        annotate(soup)
        timeline = soup.find('tp-timeline')
        if timeline:
            figure = timeline.wrap(soup.new_tag('figure', attrs={'id': 'frise-histoire-optique', 'data-series': 'web'}))
            caption = soup.new_tag('figcaption')
            caption.string = 'Frise chronologique de l’histoire de l’optique.'
            figure.append(caption)
        from tikz_figures import embed_tikz_figures
        embed_tikz_figures(soup, root)
    if chapter in {"2", "3", "4", "A"}:
        from tikz_chapters import embed_chapter_tikz
        embed_chapter_tikz(soup, root, {"2": "miroirs", "3": "lentilles", "4": "instruments", "A": "fermat"}[chapter])
    for wrapper in soup.find_all("div"):
        if not wrapper.attrs:
            wrapper.unwrap()
    return str(soup)
