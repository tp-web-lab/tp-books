"""Collapse adjacent equivalent examples, retaining prose, output and anchors."""
import ast
import re

EXAMPLE = re.compile(r'(?P<tag><tp-python id="example-(?P<id>[^"]+)"[^>]*></tp-python>)(?P<output>\s*```text\n.*?\n```)?', re.S)

def deduplicate_examples(text, records, read_source):
    by_id = {r['id']: r for r in records if r.get('source')}
    groups = []
    for match in EXAMPLE.finditer(text):
        record = by_id[match['id']]
        key = (ast.dump(ast.parse(read_source(record['source']))), ast.dump(ast.parse(record['query'])), record.get('expectedError'))
        previous = groups[-1] if groups else None
        expected = record.get('expected')
        if (previous and not text[previous['end']:match.start()].strip()
                and key == previous['key']
                and (previous['expected'] is None or expected is None or previous['expected'] == expected)):
            previous['matches'].append(match)
            previous['end'] = match.end()
            if previous['expected'] is None:
                previous['expected'] = expected
            if not previous['output']:
                previous['output'] = match['output'] or ''
        else:
            groups.append(dict(start=match.start(), end=match.end(), matches=[match], key=key, expected=expected, output=match['output'] or ''))
    aliases = []
    for group in reversed(groups):
        if len(group['matches']) == 1:
            continue
        first = group['matches'][0]
        kept = by_id[first['id']]
        kept['expected'] = group['expected']
        removed = [m['id'] for m in group['matches'][1:]]
        anchors = ''.join(f'<span id="example-{ident}"></span>\n' for ident in removed)
        text = text[:group['start']] + anchors + first['tag'] + group['output'] + text[group['end']:]
        for ident in removed:
            aliases.append({'id': ident, 'kept': kept['id'], 'page': kept['page']})
    removed_ids = {a['id'] for a in aliases}
    records[:] = [r for r in records if r['id'] not in removed_ids]
    return text, list(reversed(aliases))
