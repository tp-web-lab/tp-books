"""Python-edition index, extracted from the preserved XML and anchored in TP pages.

Paragraph traversal mirrors the upstream JSON generator. Every paragraph counter
is checked against its JSON source before an occurrence is emitted. Source code,
queries, feedbacks and solutions are never changed by index generation.
"""
from pathlib import Path
import re, json, html, hashlib, xml.etree.ElementTree as ET

SKIP={'SCHEME','JAVASCRIPT','WEB_ONLY','PDF_ONLY','EXCLUDE','COMMENT','NAME','LABEL','CODEINDEX','EXPLANATION','ATTRIBUTION','AUTHOR','EDIT','HISTORY','ORDER'}
META={'ORDER','SUBINDEX','SEE','SEEALSO','OPEN','CLOSE','FRAGILE','ECMA','PLR'}
SYMBOLS={'ENDASH':'–','EMDASH':'—','SPACE':' ','APOS':"'",'AMP':'&','EACUTE_LOWER':'é','AACUTE_LOWER':'á','AACUTE_UPPER':'Á','FUNCTION':'function (Python)','PRIMITIVE':'primitive functions (book helpers and Python built-ins)','OPERATOR':'operators','PARSING':'parsing Python'}
RENAMES={'math_random':'random_random','declaration assignment':'assignment','declaration assignment as':'assignment as','declaration':'name binding','function declaration':'function definition','function declarations':'function definitions','internal declaration':'local definition','internal declarations':'local definitions','arrow function':'lambda expression','=>':'lambda expression','? :':'conditional expression','&& (logical conjunction)':'and (logical conjunction)','|| (logical disjunction)':'or (logical disjunction)','null':'None','null (keyword)':'None','undefined':'None','function (keyword)':'def (keyword)','constant declaration':'assignment','const (keyword)':'assignment','let (keyword)':'assignment'}
# These aliases resolve spelling/wording differences within chapters 1–3 only.
ALIASES={'higher-order functions':'higher-order functions','higher-order function':'higher-order functions','function':'function (Python)','pi':'π (pi)','algebraic expressions':'algebraic expression','fibs':'fibs (infinite stream)','integers':'integers (infinite stream)','primes':'primes (infinite stream)','infinite streams':'infinite stream(s)','solve':'solve differential equation','adder':'adder (primitive constraint)','quotation marks':'quotation marks','vector (data structure)':'vector','conditional statement':'conditional expression','empty list':'empty linked list','None':'None (keyword)','variable, declaration':'name binding, of variable','declaration, use of name before':'name binding, use of name before','local state':'local state','constant':'name binding','symbol(s)':'string(s)','local definition':'internal definition'}
# Scope these adaptations to the source entry AND its old target. In particular,
# a keyword is restored only when a corresponding explanation is published.
RESTORED_CROSS_REFERENCES = [
    {'from':['compilation'], 'oldTarget':'compiler', 'target':'Python compilation (bytecode and JIT)', 'passages':[('1','p8'),('1','p9')]},
    {'from':['interpreter'], 'oldTarget':'evaluator', 'target':'evaluation of Python expressions', 'passages':[('1.1.3','p1')]},
    {'from':['looping constructs'], 'oldTarget':'while loop', 'target':'while loop (Python)', 'passages':[('1.2.1','p9')]},
    {'from':['while (keyword)'], 'oldTarget':'while loop', 'target':'while loop (Python)', 'passages':[('1.2.1','p9')]},
    {'from':['read-evaluate-print loop'], 'oldTarget':'driver loop', 'target':'interpreter cycle (read, evaluate, display)', 'passages':[('1.1.1','p8')]},
    {'from':['syntax','abstract'], 'oldTarget':'abstract syntax', 'newFrom':['syntax','symbolic expression representation'], 'target':'representation of symbolic expressions', 'passages':[('2.3.2','p6')]},
    {'from':[';'], 'oldTarget':'semicolon', 'target':'semicolon (Python statement separator)', 'passages':[('1.1.2','python-semicolon')], 'addedExplanation':True},
    {'from':['array'], 'oldTarget':'vector (data structure)', 'target':'indexed sequences (Python list)', 'passages':[('2.2.1','python-indexed-sequences')], 'addedExplanation':True},
    {'from':['break (keyword)'], 'oldTarget':'while loop', 'target':'break (Python loop control)', 'passages':[('1.2.1','python-break')], 'addedExplanation':True},
    {'from':['continue (keyword)'], 'oldTarget':'while loop', 'target':'continue (Python loop control)', 'passages':[('1.2.1','python-continue')], 'addedExplanation':True},
]
def key(path):return 'sicpy-index-'+hashlib.sha256(json.dumps(path,ensure_ascii=False).encode()).hexdigest()[:16]
def clean(s):
    for _ in range(3):s=re.sub(r'\\(?:texttt|textit|textbf|emph|mathrm|textrm)\{([^{}]*)\}',r'\1',s)
    s=re.sub(r'\\(?:tt|it|em)\b\s*','',s)
    s=re.sub(r'\\(pi|theta|lambda|Sigma|mapsto|ldots|cdots|ln)\b',lambda m:{'pi':'π','theta':'θ','lambda':'λ','Sigma':'Σ','mapsto':'↦','ldots':'...','cdots':'...','ln':'ln'}[m[1]],s)
    s=re.sub(r'\\mhyphen(?:\{\})?','-',s);s=re.sub(r'\\([_&%#$])',r'\1',s)
    s=re.sub(r'\\[,;! ]',' ',s).replace('"|"|','||')
    s=re.sub(r'(?<=_)\s+(?=[a-zA-Z])','',s)
    return re.sub(r'\s+',' ',s.translate(str.maketrans('','','{}$'))).strip()
def text(n,omit=META):
    if n.tag in {'SCHEME','JAVASCRIPT'} or n.tag in omit:return ''
    if n.tag in SYMBOLS:return SYMBOLS[n.tag]
    result=(n.text or '')+''.join(text(c,omit)+(c.tail or '') for c in n)
    return result

def adapt_title(title):
    title=RENAMES.get(title,title)
    title=title.replace('math_random (built-in function)','random_random (built-in function)')
    match=re.fullmatch(r'([a-zA-Z_][a-zA-Z_0-9]*) \((?:built-in function|ns)\)',title)
    if match:
        name=match[1]
        if name in {'print','str','min','max','round','abs','len','int','float','bool','sum','range'}:
            return name+' (built-in function)'
        kind='standard-library alias' if name.startswith('math_') or name=='random_random' else 'book helper'
        return name+' ('+kind+')'
    return title

def parts(node):
    result=[]
    while node is not None:
        raw=clean((node.text or '')+''.join(text(c)+(c.tail or '') for c in node))
        title=adapt_title(raw)
        order=node.find('ORDER');sort=clean(text(order,set())) if order is not None else title
        # Source sorting prefixes (0a1 etc.) are for print indexes, not letter groups.
        if re.match(r'^0[a-z\d]|^;',sort) or title!=raw:sort=title
        if not title:raise ValueError('Empty index title')
        result.append({'title':title,'sort':sort})
        node=node.find('SUBINDEX')
    return result

def generate_index(root,manifest):
    doc=root/'public/docs';xml=root/'source/source-academy/xml_py'
    sources={p['id']:p for p in json.loads((root/'reports/content.json').read_text())}
    catalog={};occurrences=[];excluded=[];adapted=[];page_defs={};unmapped=[]
    def ensure(ps):
        for i,p in enumerate(ps):
            path=[x['title'] for x in ps[:i+1]];ref=key(path)
            catalog.setdefault(ref,{'ref':ref,'path':path,'title':p['title'],'sortKey':p['sort'],'parent':key(path[:-1]) if i else None,'see':[],'seeAlso':[],'occurrences':[]})
        return ref
    def nodes(ns):
        for n in ns:
            yield n
            for k in ('child','solution','captionBody'):yield from nodes(n.get(k,[]))
    for page in manifest['pages']:
        pid=page['id'];nums=pid.split('.');path=xml/('chapter'+nums[0])
        if len(nums)>1:path/='section'+nums[1]
        path/= ('subsection'+nums[2] if len(nums)>2 else 'section'+nums[1] if len(nums)>1 else 'chapter'+nums[0])+'.xml'
        tree=ET.parse(path).getroot();markdown=(doc/page['file']).read_text()
        json_nodes=list(nodes(sources[pid]['nodes']));paragraphs={n['id'].lstrip('#'):n for n in json_nodes if n.get('tag')=='TEXT'}
        exercises=[e for e in manifest['exercises'] if e['page']==page['file']];excount=0;pc=0;sn=0;notes=[];pending=[]
        def collect(n,context):
            raw=[clean(text(x)) for x in [n]]
            ps=parts(n);pending.append({'parts':ps,'context':context.copy() if context else {'precedingParagraph':pc},'raw':raw,'range':'start' if n.find('OPEN') is not None else 'end' if n.find('CLOSE') is not None else None})
            if ps[0]['title']!=raw[0]:adapted.append({'page':page['file'],'from':raw[0],'to':ps[0]['title']})
        def index_walk(n,context):
            if n.tag in SKIP:return
            if n.tag=='INDEX':collect(n,context);return
            for c in n:index_walk(c,context)
        def walk(n,context):
            nonlocal pc,sn,excount
            if n.tag in SKIP or n.tag in {'CAPTION','SOLUTION'}:
                for ix in n.iter('INDEX'):excluded.append({'page':page['file'],'term':clean(text(ix)),'reason':'excluded '+n.tag+' branch'})
                return
            if n.tag=='INDEX':collect(n,context);return
            if n.tag=='FOOTNOTE':notes.append(n);return
            if n.tag=='TEXT':
                pc+=1;anchor='p'+str(pc)
                if anchor not in paragraphs:raise ValueError('Unknown source paragraph '+pid+':'+anchor)
                context={**context,'paragraph':anchor}
            if n.tag=='EXERCISE':
                e=exercises[excount];excount+=1;context={**context,'exercise':e['number']}
            if n.tag=='SNIPPET':
                if n.get('HIDE')=='yes':return
                if n.get('LATEX')!='yes':sn+=1
                index_walk(n,{**context,'snippet':str(sn)});return
            if n.tag=='FIGURE':
                # The upstream generator processes snippet/table/caption only.
                for tag in ['SNIPPET','TABLE','CAPTION']:
                    c=n.find('.//'+tag)
                    if c is not None:
                        if tag=='CAPTION':
                            for child in c:walk(child,context)
                        else:walk(c,context)
                return
            for child in n:walk(child,context)
            if n.tag=='EXERCISE':
                solution=n.find('SOLUTION')
                if solution is not None:
                    # Traverse for stable paragraph counters, but don't publish the
                    # original solution's index after replacing it with TP's answer.
                    before=len(pending)
                    for child in solution:walk(child,{**context,'solution':True})
                    for row in pending[before:]:excluded.append({'page':page['file'],'term':' > '.join(p['title'] for p in row['parts']),'reason':'upstream solution is not the editable answer'})
                    del pending[before:]
        walk(tree,{})
        for i,note in enumerate(notes,1):
            for child in note:walk(child,{'note':f'note-{pid}-{i}'})
        if pc!=len(paragraphs):raise ValueError(f'Paragraph traversal mismatch: {pid}: {pc} != {len(paragraphs)}')
        # Python-specific scope declarations have no index markers upstream.
        # Add them at the paragraphs that explicitly explain their semantics.
        supplements={'3.1.1': [('p2','global (keyword)'),('p6','nonlocal (keyword)')]}
        for anchor,title in supplements.get(pid,[]):
            pending.append({'parts':[{'title':title,'sort':title}],'context':{'paragraph':anchor},'raw':[title],'range':None})
            pending.append({'parts':[{'title':'keywords','sort':'keywords'},{'title':title.split()[0],'sort':title.split()[0]}],'context':{'paragraph':anchor},'raw':[title],'range':None})
            adapted.append({'page':page['file'],'from':None,'to':title,'reason':'Python-specific scope declaration explained in this paragraph'})
        additions={(anchor,r['target']) for r in RESTORED_CROSS_REFERENCES for page_id,anchor in r['passages'] if page_id==pid}
        for anchor,title in sorted(additions):
            pending.append({'parts':[{'title':title,'sort':title}],'context':{'paragraph':anchor},'raw':[title],'range':None})
            adapted.append({'page':page['file'],'from':None,'to':title,'reason':'Restored cross-reference to a published Python passage (original text or explicit TP explanation)'})
        injections={};identity_counts={}
        for row in pending:
            c=row['context'];target=None;placement='after'
            # External programming questions retain their exact exercise anchor.
            if c.get('exercise'):target=re.search(r'<(?:tp-python-interpreter-question|strong)\b[^>]*id="ex-'+re.escape(c['exercise'])+r'"[^>]*>',markdown);placement='before'
            elif c.get('note'):target=re.search(r'::: tp-note \{ref="'+re.escape(c['note'])+r'"[^\n]*\n',markdown)
            elif c.get('paragraph'):target=re.search(r'<span id="'+c['paragraph']+r'"></span>',markdown)
            if not target and c.get('snippet'):
                target=re.search(r'<(?:tp-python|span)\b[^>]*id="example-'+re.escape(pid+'-'+c['snippet'])+r'"[^>]*>',markdown);placement='before'
            if not target and 'precedingParagraph' in c:
                # A section-level index marker has no TEXT ancestor. Retain its
                # position relative to the last visible paragraph, or the heading.
                available=list(re.finditer(r'<span id="p(\d+)"></span>',markdown))
                previous=[m for m in available if int(m[1])<=c['precedingParagraph']]
                target=previous[-1] if previous else re.search(r'^#{1,6} [^\n]+\n',markdown,re.M)
                placement='after'
            if not target:
                unmapped.append({'page':page['file'],'term':[p['title'] for p in row['parts']],'context':c});continue
            ref=ensure(row['parts']);identity=page['file']+ref+json.dumps(c,sort_keys=True)
            identity_counts[identity]=identity_counts.get(identity,0)+1
            ident='index-occ-'+hashlib.sha256((identity+str(identity_counts[identity])).encode()).hexdigest()[:16]
            offset=target.start() if placement=='before' else target.end()
            marker=f'<tp-ref href="!{ref}" silent id="{ident}"></tp-ref>'
            # Keep block directives on a new line after inserted inline markers.
            if placement=='before' or ('precedingParagraph' in c and not c['precedingParagraph']):marker+='\n\n'
            injections.setdefault(offset,[]).append(marker)
            record={'id':ident,'ref':ref,'page':page['file'],'context':c,'range':row['range']}
            occurrences.append(record);catalog[ref]['occurrences'].append(ident)
            page_defs.setdefault(page['file'],set()).update(key([p['title'] for p in row['parts'][:i+1]]) for i in range(len(row['parts'])))
        for offset,markers in sorted(injections.items(),reverse=True):markdown=markdown[:offset]+''.join(markers)+markdown[offset:]
        (doc/page['file']).write_text(markdown)
    # Cross-references in the separate source index span all five chapters. Only
    # publish resolved targets from the present three-chapter catalog.
    norm=lambda s:re.sub(r'\s+',' ',s.casefold().replace('’',"'")).strip()
    bypath={norm(', '.join(e['path'])):e['ref'] for e in catalog.values()}
    # Bare code names in source cross-references refer to their qualified labels.
    for e in catalog.values():
        if len(e['path'])==1:
            bare=re.sub(r' \((?:book helper|standard-library alias|built-in function)\)$','',e['title'])
            bypath.setdefault(norm(bare),e['ref'])
    cross_excluded=[];restored=[]
    for n in ET.fromstring('<ROOT>'+(xml/'others/06see06.xml').read_text()+'</ROOT>'):
        if n.tag!='INDEX':continue
        ps=parts(n);targets=[]
        if ps[0]['title'] in {'temporal dead zone (TDZ)','TDZ (temporal dead zone)'}:
            cross_excluded.append({'from':[p['title'] for p in ps],'reason':'JavaScript-specific terminology; Python uses name binding and UnboundLocalError instead'})
            continue
        for tag,attr in [('SEE','see'),('SEEALSO','seeAlso')]:
            el=n.find(tag)
            if el is None:continue
            for label in clean(text(el,META-{'SEE','SEEALSO'})).split(';'):
                label=label.strip();label=adapt_title(label);lookup=ALIASES.get(label,label)
                adaptation=next((r for r in RESTORED_CROSS_REFERENCES if r['from']==[p['title'] for p in ps] and r['oldTarget']==label),None)
                if adaptation:
                    lookup=adaptation['target']
                    source_path=adaptation.get('newFrom',adaptation['from'])
                    ps=[{'title':title,'sort':title} for title in source_path]
                    restored.append({**adaptation,'sourceRef':key(source_path),'targetRef':key([lookup])})
                ref=bypath.get(norm(lookup))
                if adaptation and not ref:raise ValueError('Missing restored index target: '+lookup)
                if ref:targets.append((attr,{'ref':ref,'label':catalog[ref]['title']}))
                else:cross_excluded.append({'from':[p['title'] for p in ps],'label':label,'reason':('no indexed target for this concept in the published Python text' if label in {'semicolon','vector (data structure)','while loop','evaluator'} else 'target belongs to the later evaluator/compiler material, outside published chapters 1–3')})
        if targets:
            ref=ensure(ps)
            for attr,target in targets:
                if target['ref']!=ref and target not in catalog[ref][attr]:catalog[ref][attr].append(target)
    if len(restored)!=10 or len(cross_excluded)!=40:raise ValueError('Unexpected restored/excluded cross-reference coverage')
    def definition(e):
        attrs={'ref':e['ref'],'title':e['title'],'sort-key':e['sortKey']}
        if e['parent']:attrs['parent']=e['parent']
        for name,field in [('see','see'),('see-also','seeAlso')]:
            if e[field]:attrs[name]=json.dumps(e[field],ensure_ascii=False,separators=(',',':'))
        return '<tp-index '+ ' '.join(f'{k}="{html.escape(v,quote=True)}"' for k,v in attrs.items())+'></tp-index>\n'
    for file,refs in page_defs.items():
        p=doc/file;p.write_text(p.read_text()+'\n<!-- Index definitions for this page. -->\n'+''.join(definition(catalog[r]) for r in sorted(refs)))
    all_defs=set().union(*page_defs.values())
    index='# Index\n\n<tp-toc position="end" expand-all></tp-toc>\n\nOpen a letter, then follow an occurrence to its passage in the book.\n\n'
    index+=''.join(definition(e) for r,e in catalog.items() if r not in all_defs)
    index+='\n<tp-global-listof selector="tp-index" merge group-by="letter"></tp-global-listof>\n'
    (doc/'index.md').write_text(index)
    p=doc/'sidebar.md';p.write_text(p.read_text()+'- [Index](index.md)\n')
    report={'entries':list(catalog.values()),'occurrences':occurrences,'excluded':excluded,'adapted':adapted,'unmapped':unmapped,'crossReferencesExcluded':cross_excluded,'restoredCrossReferences':restored}
    (root/'reports/index-catalog.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    p=root/'reports/presentation.json';presentation=json.loads(p.read_text());presentation['index']=f"Python-edition index: {len(catalog)} hierarchical entries, {len(occurrences)} anchored occurrences, grouped by letter. See the index audit for adaptations and exclusions.";p.write_text(json.dumps(presentation,indent=2)+'\n')
    print('Index:',len(catalog),'entries,',len(occurrences),'occurrences,',len(unmapped),'unmapped,',len(cross_excluded),'excluded cross-references')
