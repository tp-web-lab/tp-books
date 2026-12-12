"""Convert the published legacy sheet into dated TimelineJS events."""
import csv
import json

def export_timeline(root):
    def year(value):
        # The sheet uses spreadsheet dates for events described at year precision.
        return {'year': int(value.split()[0].split('/')[-1])}
    # Life dates from the MacTutor biographies (Gregorian dates for Newton).
    headlines = {
        "1590": "Le microscope des Janssen",
        "Galileo Galilei": "Galileo Galilei (1564-1642)",
        "Johanes Kepler": "Johannes Kepler (1571-1630)",
        "Willebrord Snell": "Willebrord Snell (1580-1626)",
        "René Descartes": "René Descartes (1596-1650)",
        "Pierre de Fermat": "Pierre de Fermat (vers 1601-1665)",
        "Isaac Newton": "Isaac Newton (1643-1727)",
    }
    # Keep the published CSV intact and annotate names in the book edition.
    names = {
        "Janssen Père et fils": "<strong>Hans Janssen (dates incertaines)</strong> et son fils <strong>Zacharias Janssen (vers 1585-vers 1630)</strong>",
        "Francesco Grimaldi": "<strong>Francesco Maria Grimaldi (1618-1663)</strong>",
        "Ole Rømer": "<strong>Ole Rømer (1644-1710)</strong>",
        "Christian Huygens": "<strong>Christiaan Huygens (1629-1695)</strong>",
        "Thomas Young": "<strong>Thomas Young (1773-1829)</strong>",
        "Augustin Fresnel": "<strong>Augustin-Jean Fresnel (1788-1827)</strong>",
    }
    events=[]
    with (root/'source/optics-timeline.csv').open(newline='') as f:
        for row in csv.DictReader(f):
            headline = row['Headline'].strip()
            text=dict(headline=headlines.get(headline, headline),text=row['Text'].strip())
            if row['Start Date'] == '1621':
                text['text'] = 'fait circuler un manuscrit exposant la loi des sinus de la réfraction.'
            if row['Start Date'] == '1678':
                text['text'] = ('Christian Huygens propose une construction des fronts d’onde, publiée en 1690 dans son <em>Traité de la lumière</em>. '
                                'Au XIXᵉ siècle, Thomas Young étudie les interférences dans sa conférence publiée en 1802 <tp-ref href="@hist-young"></tp-ref>. '
                                'Augustin Fresnel applique la théorie ondulatoire à la diffraction dans son mémoire de 1818 <tp-ref href="@hist-fresnel-diffraction"></tp-ref>.')
            for original, annotated in names.items():
                text['text'] = text['text'].replace(original, annotated)
            if row['Start Date'] == '1611':
                text['text'] += " Dans la <em>Dioptrice</em>, il décrit une lunette à deux lentilles convergentes."
            for title, key in [('Traité de la lumière', 'huygens'), ('Dioptrice', 'dioptrice'), ('Discours de la méthode', 'discours'),
                               ('physico-mathesis de lumine, coloribus et iride', 'grimaldi'),
                               ('Opticks', 'opticks')]:
                mention = f'<em>{title}</em>'
                text['text'] = text['text'].replace(mention, f'{mention} <tp-ref href="@hist-{key}"></tp-ref>')
            citations = {
                '1621': ('loi des sinus de la réfraction', 'snell'),
                '1613': ('taches solaires', 'taches-solaires'),
                '1657': ('principe du temps minimal en optique', 'fermat'),
                '1676': ("le diamètre de l'orbite terrestre", 'roemer'),
            }
            if row['Start Date'] in citations:
                phrase, key = citations[row['Start Date']]
                text['text'] = text['text'].replace(phrase, f'{phrase} <tp-ref href="@hist-{key}"></tp-ref>', 1)
            event=dict(start_date=year(row['Start Date']),text=text)
            if row['End Date']: event['end_date']=year(row['End Date'])
            if headline == "1590":
                event['display_date'] = 'Vers 1590'
            media=row['Media']
            if row['Start Date']=='1657' and media.startswith('<blockquote>'):
                text['text'] += ' ' + media + ' <a href="#/fermat.html#figure-A-6">Voir la construction du trajet stationnaire dans l’annexe</a>'
                event['media']=dict(url='../../figures/principe-de-fermat-fermat_stationnaire.svg',
                                    caption=row['Media Caption'], credit='Jimmy Roussel · Femto-physique')
            elif media.startswith('<blockquote>'):
                text['text']+=' '+media+' '+row['Media Caption']
            elif media:
                url=media.replace('http://www.femto-physique.fr/optique_geometrique','https://femto-physique.fr/optique')
                event['media']=dict(url=url,caption='' if row['Start Date']=='1704' else row['Media Caption'],credit=row['Media Credit'])
            events.append(event)
    # The dated title row also describes a historical event.
    dest=root/'public/data/lois/frise-histoire-optique.json'
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(dict(events=events),ensure_ascii=False,indent=2)+'\n')
    return events


def render_entries(events):
    """Render the author's illustrations and text as ordinary HTML in each dd."""
    from html import escape

    def time(value, label=None):
        year = value['year']
        return f'<time datetime="{year}">{escape(label or str(year))}</time>'

    # Intrinsic sizes reserve space before each illustration loads.
    image_sizes = {
        "177px-Opticks.jpg": (177, 240),
        "Descartes_Discours_de_la_Methode.jpg": (188, 256),
        "Galileo.arp.300pix.jpg": (1180, 1448),
        "PSM_V28_D740_Christian_Huygens.jpg": (1729, 2246),
        "Willebrord_Snell.jpg": (198, 256),
        "fig-Romer.jpg": (135, 256),
        "janssen.jpg": (246, 191),
        "kepler-johannes.jpg": (759, 1024),
        "ouvrage_grimaldi.jpg": (180, 256),
        "principe-de-fermat-fermat_stationnaire.svg": (493, 104),
        "taches2.jpg": (172, 256),
    }
    entries = []
    for event in events:
        period = time(event['start_date'], event.get('display_date'))
        if 'end_date' in event:
            period += ' – ' + time(event['end_date'])
        media = event['media']
        caption = ' · '.join(escape(media[k]) for k in ('caption','credit') if media[k])
        key = f'illustration-optique-{event["start_date"]["year"]}'
        note = (f' <tp-ref href="^{key}"></tp-ref>'
                f'<tp-note ref="{key}" title="Illustration · {escape(event["text"]["headline"])}">{caption}</tp-note>'
                if caption else '')
        image = escape(media['url'], quote=True)
        width, height = image_sizes[image.rsplit('/',1)[-1]]
        title = escape(event['text']['headline'])
        entries.append(f'<dl><dt>Time</dt><dd>{period}</dd><dt>Title</dt><dd>{title}</dd>'
                       f'<dt>Content</dt><dd><tp-sidebar side-width="12rem" style="align-items:center">'
                       f'<figure><img src="{image}" alt="{title}" width="{width}" height="{height}" loading="lazy"></figure>'
                       f'<div><slot name="title"></slot>{event["text"]["text"]}{note}</div></tp-sidebar></dd></dl>')
    return '\n'.join(entries)
