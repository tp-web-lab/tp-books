"""Editorial sources for the two historical paragraphs, in first-citation order."""
SOURCES = [
 ('diogene','Diogène Laërce, Vies et doctrines des philosophes illustres, VIII, § 29.','Témoignage tardif sur la vision dans la tradition pythagoricienne.','https://www.geestkunde.net/uittreksels/diogenes-laertius-lives-of-philosophers-pythagoras.html'),
 ('huffman','Carl Huffman, « Pythagoras », Stanford Encyclopedia of Philosophy, § 2.','État des sources et difficultés d’attribution à Pythagore.','https://plato.stanford.edu/entries/pythagoras/'),
 ('democrite','Sylvia Berryman, « Democritus », Stanford Encyclopedia of Philosophy, § 3, « Theory of Perception ».','Reconstruction de la théorie atomiste de la vision à partir de témoignages, notamment celui de Théophraste.','https://plato.stanford.edu/entries/democritus/'),
 ('aristote','Aristote, De l’âme, II, 7, 418a–419a.','Sur le visible, le transparent et la lumière.','https://classics.mit.edu/Aristotle/soul.2.ii.html'),
 ('euclide','Euclide, Optique, premier postulat. Trad. H. E. Burton, « The Optics of Euclid », Journal of the Optical Society of America 35 (1945), p. 357–372.','Les droites du modèle euclidien sont des rayons visuels issus de l’œil.','https://doi.org/10.1364/JOSA.35.000357'),
 ('rome','« Romulus Augustulus », The Catholic Encyclopedia.','475 marque son accession au pouvoir et 476 sa déposition en Occident. Cette chronologie ne démontre aucun lien causal avec l’évolution des sciences.','https://www.newadvent.org/cathen/13179c.htm'),
 ('lindberg','David C. Lindberg, Theories of Vision from Al-Kindi to Kepler, University of Chicago Press, 1976.','L’optique médiévale en langues arabe et latine, les travaux d’Ibn al-Haytham et la théorie de la vision de Kepler.','https://press.uchicago.edu/ucp/books/book/chicago/T/bo28119973.html'),
 ('opticks','Isaac Newton, Opticks (1704), livre III, observations sur l’inflexion et questions 1 et 29 dans l’édition de 1730.','Newton décrit les franges et formule sous forme de questions ses hypothèses sur l’action des corps et les corpuscules.','https://www.gutenberg.org/files/33504/33504-h/33504-h.htm'),
 ('grimaldi','Francesco Maria Grimaldi, Physico-mathesis de lumine, coloribus et iride, Bologne, 1665, livre I, proposition I.','Ouvrage posthume décrivant la diffraction. Exemplaire numérisé de l’ETH-Bibliothek.','https://www.e-rara.ch/zut/content/titleinfo/2803787'),
 ('huygens','Christiaan Huygens, Traité de la lumière, Leyde, 1690, chap. I.','Construction des fronts d’onde. Édition française numérisée par la Smithsonian Libraries.','https://library.si.edu/digital-library/book/traiteydelalumi00huyg'),
 ('principia','Isaac Newton, Philosophiae naturalis principia mathematica, Londres, 1687.','Traité de mécanique. La notice de Chetham’s Library présente l’ouvrage et sa portée.','https://library.chethams.com/collections/101-treasures-of-chethams/newtons-principia/'),
 ('fresnel','American Physical Society, « July 1816: Fresnel’s Evidence for the Wave Theory of Light », APS News, juillet 2016.','Synthèse sur le modèle corpusculaire et la réception des travaux de Young et de Fresnel.','https://www.aps.org/apsnews/2016/07/fresnel-wave-theory-light'),
 ('young','Thomas Young, « On the Theory of Light and Colours », Philosophical Transactions 92 (1802), p. 12–48.','Conférence de 1801 publiée en 1802, jalon de la reprise de la théorie ondulatoire.','https://doi.org/10.1098/rstl.1802.0004'),
 ('discours','René Descartes, Discours de la méthode, suivi de La Dioptrique, Les Météores et La Géométrie, Leyde, Jan Maire, 1637.','Notice de l’édition originale au catalogue de la Bibliothèque nationale de France.','https://catalogue.bnf.fr/ark:/12148/cb30328384x'),
 ('snell','R. S. Fishman, « Perish, Then Publish: Thomas Harriot and the Sine Law of Refraction », Archives of Ophthalmology, 118 (2000), p. 405–409.','Étude historique sur la loi des sinus et sa circulation manuscrite en 1621.','https://doi.org/10.1001/archopht.118.3.405'),
 ('fresnel-diffraction','Augustin Fresnel, Mémoire sur la diffraction de la lumière, présenté le 29 juillet 1818, Mémoires de l’Académie des sciences, t. V, p. 339–475.','Mémoire répertorié dans le dossier Fresnel de l’Académie des sciences.','https://www.academie-sciences.fr/pdf/dossiers/Fresnel/Fresnel_pubd1.htm'),
 ('dioptrice','Johannes Kepler, Dioptrice, Augsbourg, David Franck, 1611.','Exemplaire de l’édition originale numérisé par la bibliothèque de l’université d’Utrecht.','https://dbc.library.uu.nl/handle/20.500.14918/456909'),
 ('taches-solaires','Galileo Galilei, Istoria e dimostrazioni intorno alle macchie solari e loro accidenti, Rome, 1613.','Trois lettres à Mark Welser sur les taches solaires et le mouvement de rotation du Soleil.','https://www2.museogalileo.it/en/library-and-research-institute/projects/meet-galileo/38-works/466-istoria-e-dimostrazioni-intorno-alle-macchie-solari-1613.html'),
 ('fermat','Pierre de Fermat, lettre à Marin Cureau de La Chambre, 1ᵉʳ janvier 1662, Œuvres de Fermat, t. II, Correspondance, lettre CXII.','Fermat y reprend le principe du moindre temps étudié dès 1657 et en tire la loi de la réfraction.','https://rcin.org.pl/impan/Content/180233/PDF/WA35_198817_12629-2_Art123.pdf'),
 ('roemer','Ole Rømer, « Démonstration touchant le mouvement de la lumière », Journal des sçavans, 7 décembre 1676.','Mémoire sur le temps de propagation de la lumière déduit des observations du premier satellite de Jupiter, Io. Fac-similé sur Gallica.','https://gallica.bnf.fr/ark:/12148/bpt6k56527v/f234.item'),
]

def annotate(soup):
    first=soup.find(id='aspects-historiques').find_next_sibling('p')
    second=first.find_next_sibling('p')
    def cite(node, keys):
        for key in reversed(keys.split()):
            node.insert_after(soup.new_tag('tp-ref',href='@hist-'+key))
            node.insert_after(' ')
    def after(paragraph, phrase, keys):
        matches=[t for t in paragraph.strings if phrase in t]
        assert len(matches)==1, phrase
        t=matches[0]
        start, end=str(t).split(phrase,1)
        head=soup.new_string(start+phrase)
        t.replace_with(head)
        head.insert_after(end)
        cite(head,keys)
    for phrase,keys in [('Pythagore','diogene huffman'),('Démocrite','democrite'),('Aristote','aristote'),('(300 ans av. J.C.)','euclide'),('(475 ap. J.C)','rome'),('tant du point de vue expérimental que théorique','lindberg')]:
        after(first,phrase,keys)
    for phrase,keys in [('description corpusculaire de la lumière','opticks'),('(publié à titre posthume en 1665)','grimaldi'),('inflexion de la lumière par la matière','opticks'),('description ondulatoire de la lumière','huygens'),('développement de la théorie ondulatoire','fresnel'),('idées d’Huygens soient reconnues','young fresnel')]:
        after(second,phrase,keys)
    cite(second.em,'principia')
    heading=soup.find(id='aspects-historiques')
    header=heading.wrap(soup.new_tag('header',attrs={'class':'history-heading'}))
    note=soup.new_tag('tp-post-it',attrs={'lite':'','heading':'Précisions historiques de TP Books'})
    header.append(note)
    for text,keys in [
        ('Les témoignages sur la vision chez les pythagoriciens sont tardifs. L’attribution à Pythagore lui-même reste incertaine','diogene huffman'),
        ('Euclide postule des rayons visuels rectilignes partant de l’œil','euclide'),
        ('La déposition de Romulus Augustule est généralement datée de 476. L’optique se développe aussi au Moyen Âge, notamment avec Ibn al-Haytham, puis dans la tradition latine','rome lindberg'),
        ('Le rôle précis du succès des Principia dans la réception de Huygens relève de l’interprétation. Les travaux de Young et de Fresnel documentent la reprise des théories ondulatoires au début du XIXᵉ siècle','young fresnel')]:
        p=soup.new_tag('p')
        p.string=text
        cite(p.string,keys)
        p.append('.')
        note.append(p)
    previous=second
    for key,title,detail,url in SOURCES:
        entry=soup.new_tag('tp-biblio',attrs={'ref':'hist-'+key,'id':'hist-'+key,'class':'history-source'})
        a=soup.new_tag('a',href=url)
        a.string=title
        entry.append(a)
        entry.append(' '+detail)
        previous.insert_after(entry)
        previous=entry
