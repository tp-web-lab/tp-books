"""Align the reading apparatus with SICP without modifying source snapshots."""
from pathlib import Path
import re, html, json, hashlib, xml.etree.ElementTree as ET
from difflib import SequenceMatcher

def compact(s): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]*>', '', s))).strip()
def xmltext(e):
    out=e.text or ''
    for c in e:
        out+= {'ENDASH':'–','EMDASH':'—','SPACE':' '}.get(c.tag,xmltext(c))+(c.tail or '')
    return compact(out)
def protected_replace(text, pattern, replacement):
    # Never turn program strings, markup attributes or existing references into citations.
    chunks=re.split(r'(```[\s\S]*?```|<code>[\s\S]*?</code>|`[^`\n]*`|<tp-ref\b[^>]*>[\s\S]*?</tp-ref>|<[^>]*>)',text)
    return ''.join(part if i%2 else re.sub(pattern,replacement,part) for i,part in enumerate(chunks))
# Author-date citations already reviewed in SICP, also present in JavaScript prose.
# These exact phrases avoid mistaking historical dates or numeric programs for citations.
PROSE_CITATIONS = [
 ('Edwards 2019','Edwards (2019)'), ('Knuth 1997a','Knuth (1997a)'),
 ('Rivest 1978','Rivest, Shamir, and Adleman (1977)'), ('Church 1941','Church (1941)'),
 ('Hoare 1972','Hoare (1972)'), ('Liskov 1975','Liskov and Zilles (1975)'),
 ('Waters 1979','Waters (1979)'), ('Knuth 1997b','Knuth (1997b)'),
 ('Turner 1981','Turner 1981'), ('Zippel 1979','Zippel (1979)'),
 ('Zippel 1993',"Zippel's book (1993)"), ('Sutherland 1963','Sutherland (1963)'),
 ('Borning 1977','Borning (1977)'), ('Dijkstra 1968b',"Dijkstra's classic exposition (1968b)"),
 ('Lamport 1978','Lamport (1978)'), ('Landin 1965','Landin (1965)'),
 ('Friedman 1976','Friedman and Wise (1976)'),
]
def inline_query(query):
    """Keep a multiline query inside one Markdown list item without changing its text."""
    escaped = html.escape(query, quote=True)
    # Inline HTML does not disable Markdown parsing between its tags.
    for char in "\r\n*_[]`\\~${}":
        escaped = escaped.replace(char, f"&#{ord(char)};")
    return escaped

def apply_presentation(root, manifest):
    doc=root/'public/docs'; xml=root/'source/source-academy/xml'
    esc=lambda s:html.escape(str(s),quote=True)
    old=(doc/'references.md').read_text()
    paragraphs=[x.strip() for x in old.split('\n\n') if x.strip() and not x.startswith('#')]
    original=ET.parse(xml/'others/97references97.xml').getroot()
    originals=[(e.attrib.get('NAME'),xmltext(e)) for e in original.iter('REFERENCE')]
    entries={}
    for content in paragraphs:
        key,source=max(originals,key=lambda e:SequenceMatcher(None,compact(content),e[1]).ratio())
        key=key or 'sicpjs-bib-'+hashlib.sha256(source.encode()).hexdigest()[:12]
        score=SequenceMatcher(None,compact(content),source).ratio()
        if score<.8 or key in entries: raise ValueError(f'Ambiguous bibliography: {content[:80]} ({score})')
        label=compact(content).split(',')[0]+' '+(re.search(r'\b(?:19|20)\d{2}[a-z]?\b',compact(content)) or [''])[0]
        entries[key]={'content':content,'label':label.strip()}
    used=set(); citations=[]; counts={'notes':0,'figures':0,'exercises':len(manifest['exercises']),'examples':len([x for x in manifest['examples'] if x.get('source')]),'feedbacks':0}
    missing=[]
    def definition(key):
        e=entries[key]
        return f'::: tp-biblio {{ref="{key}" label="{esc(e["label"])}"}}\n{e["content"]}\n:::\n'
    for p in manifest['pages']:
        path=doc/p['file'];text=path.read_text();numbers=p['id'].split('.')
        xp=xml/f'chapter{numbers[0]}'
        if len(numbers)>1:xp/=f'section{numbers[1]}'
        xp/= ('subsection'+numbers[2] if len(numbers)>2 else 'section'+numbers[1] if len(numbers)>1 else 'chapter'+numbers[0])+'.xml'
        local=set()
        page_citations=[(c.attrib.get('NAME'),xmltext(c)) for c in ET.parse(xp).getroot().iter('CITATION')]
        page_citations += [(next((k for k,e in entries.items() if e['label']==target),None),phrase) for target,phrase in PROSE_CITATIONS]
        # XML citations and the reviewed author-date phrases are linked only
        # when their visible label survives in this JavaScript edition's reading text.
        for key,label in page_citations:
            if not label or not re.search(re.escape(label),text):continue
            if key not in entries:
                missing.append({'page':p['file'],'key':key,'label':label});continue
            pattern=r'(?<![\w])'+re.escape(label)+r'(?![\w])'
            def replace(m):
                local.add(key);citations.append({'page':p['file'],'key':key,'label':label})
                return f'<tp-ref href="@{key}" label="{esc(m[0])}"></tp-ref>'
            text=protected_replace(text,pattern,replace)
        # Separate question documents have their own reference scope and definitions.
        for ex in [e for e in manifest['exercises'] if e['page']==p['file'] and e['programming']]:
            qpath=doc/ex['file'];q=qpath.read_text();qlocal=set()
            for key,label in page_citations:
                if key not in entries or not label:continue
                def qreplace(m):
                    qlocal.add(key)
                    return f'<tp-ref href="@{key}" label="{esc(m[0])}"></tp-ref>'
                q=protected_replace(q,r'(?<![\w])'+re.escape(label)+r'(?![\w])',qreplace)
            if qlocal:
                # Keep definitions in Prompt, before the next question field.
                defs=''.join('\n'+''.join('    '+line+'\n' for line in definition(k).splitlines()) for k in sorted(qlocal))
                q=q.replace('\nProgram\n:',defs+'\nProgram\n:');local.update(qlocal)
            qpath.write_text(q)
            if not ex.get('test') or not (doc/ex['test']).is_file() or f'Feedback\n: `{Path(ex["test"]).name}`' not in q:
                raise ValueError('Missing explicit Mocha/Chai feedback: '+ex['number'])
            counts['feedbacks']+=1
        used.update(local)
        text=re.sub(r'(<tp-javascript id="example-([^"]+)")',lambda m:m[1]+f' title="Example {m[2]}"',text)
        text=re.sub(r'(<tp-javascript-interpreter-question id="ex-([^"]+)")',lambda m:m[1]+f' data-sicpjs-exercise title="Exercise {m[2]}"',text)
        text=re.sub(r'(::: tp-note \{(?:id="[^"]+" )?ref="note-[^"]+-(\d+)")',lambda m:m[1]+f' number="{m[2]}"',text)
        text=text.replace(':::: figure {id=', ':::: figure {data-sicpjs-figure id=')
        # A block fence must start on its own line, including after paragraph anchors.
        text=re.sub(r'(</span>)(:{3,} figure)',r'\1\n\n\2',text)
        seen_ids={}
        def figure(match):
            block=match[0]; ident=re.search(r'id="([^"]*)"',block)[1]
            seen_ids[ident]=seen_ids.get(ident,0)+1
            if ident=='fig-' or seen_ids[ident]>1:
                unique=f'illustration-{p["id"]}-{seen_ids[ident]}' if ident=='fig-' else f'{ident}-{seen_ids[ident]}'
                block=block.replace(f'id="{ident}"',f'id="{unique}"',1)
            caption=re.search(r'::: figcaption\n(.*?)\n:::',block,re.S)
            if not caption or not caption[1].strip():
                image=re.search(r'!\[[^\]]*\]\(([^)]+)\)',block)
                label='Illustration — '+Path(image[1]).stem if image else 'Illustration'
                block=block.replace('data-sicpjs-figure',f'data-sicpjs-figure title="{esc(label)}"',1)
            return block
        text=re.sub(r':::: figure[^\n]*\n.*?\n::::(?=\n|$)',figure,text,flags=re.S)
        n=len(re.findall(r'::: tp-note \{',text));f=len(re.findall(r'data-sicpjs-figure',text))
        counts['notes']+=n;counts['figures']+=f
        if n:text+='\n## Notes on this page {.unnumbered}\n\n<tp-listof selector="tp-note"></tp-listof>\n'
        if local:text+='\n## References on this page {.unnumbered}\n\n'+''.join(definition(k)+'\n' for k in sorted(local))+'\n<tp-listof selector="tp-biblio"></tp-listof>\n'
        for title,selector,has in [('Figures','figure[data-sicpjs-figure]',f),('Examples','tp-javascript[id^="example-"]','<tp-javascript id="example-' in text),('Exercises','[data-sicpjs-exercise]','data-sicpjs-exercise' in text)]:
            if has:text+=f'\n## {title} on this page {{.unnumbered}}\n\n<tp-listof selector=\'{selector}\'></tp-listof>\n'
        path.write_text(text)
    toc='<tp-toc position="end" expand-all></tp-toc>\n\n'
    (doc/'references.md').write_text('# References\n\n'+toc+''.join(definition(k)+'\n' for k in entries if k not in used)+'::: tp-global-listof {selector="tp-biblio" merge}\n:::\n')
    for name,title,selector,description in [('notes','Notes','tp-note','Notes retain their local numbering and link to their section.'),('figures','List of figures','figure[data-sicpjs-figure]','Figure previews retain their captions and link to their section.'),('exercises','List of exercises','[data-sicpjs-exercise]','Each exercise links to its statement in the book.')]:
        (doc/f'{name}.md').write_text(f'# {title}\n\n'+toc+description+' Open a section to display its entries.\n\n'+f'::: tp-global-listof {{selector="{selector}"}}\n:::\n')
    text='# List of examples\n\n'+toc+'Open a section to find an example and its query. Hover over a source filename or focus it to preview its JavaScript code; click to open the file.\n\n'
    for p in manifest['pages']:
        examples=[x for x in manifest['examples'] if x.get('source') and x['page']==p['file']]
        if not examples:continue
        text+='::: tp-accordion\n'+p['id']+' '+p['title']+'\n:\n'
        for e in examples:text+=f'  - [Example {e["id"]}]({p["file"]}#example-{e["id"]}) — Query: <code>{inline_query(e["query"])}</code> — [{Path(e["source"]).name}](docs/{e["source"]}){{target="_blank" rel="noopener" data-sicpjs-source-preview}}\n'
        text+=':::\n\n'
    (doc/'examples.md').write_text(text)
    sidebar=(doc/'sidebar.md').read_text().split('- Appendices')[0]
    sidebar+=''.join(f'- [{title}]({file}.md)\n' for file,title in [('references','References'),('notes','Notes'),('figures','List of figures'),('exercises','List of exercises'),('examples','List of examples')])
    (doc/'sidebar.md').write_text(sidebar)
    cover=doc/'cover.md';cover.write_text(cover.read_text().replace('Submit runs the associated Mocha/Chai file when one is provided.','Submit runs the associated Mocha/Chai file for every programming exercise.'))
    report={'counts':counts,'bibliographyDefinitions':len(entries),'citations':citations,'unresolvedCitations':missing,'index':'Not published: the upstream XML index still contains Scheme-specific entries (define, special forms, unspecified values) in JavaScript sections. It requires a separate editorial adaptation; no misleading inherited index has been generated.'}
    (root/'reports/presentation.json').write_text(json.dumps(report,indent=2)+'\n')
