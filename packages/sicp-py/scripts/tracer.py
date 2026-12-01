"""Enable tracing only for current, browser-verified pedagogical candidates."""
import hashlib
import json

def apply_tracers(root, manifest):
    report = root / 'reports/chrome-tracer.json'
    results = {r['id']: r for r in json.loads(report.read_text())['results']} if report.exists() else {}
    candidates = json.loads((root / 'scripts/tracer-candidates.json').read_text())['ids']
    for example in manifest['examples']:
        if example['id'] not in candidates or not example.get('source'):
            continue
        result = results.get(example['id'], {})
        source = (root / 'public/docs' / example['source']).read_bytes()
        if not (result.get('verificationVersion') == 2 and result.get('passed') and result.get('query') == example['query'] and result.get('sourceHash') == hashlib.sha256(source).hexdigest()):
            continue
        page = root / 'public/docs' / example['page']
        marker = '<tp-python id="example-' + example['id'] + '"'
        page.write_text(page.read_text().replace(marker, marker + ' tracer'))
