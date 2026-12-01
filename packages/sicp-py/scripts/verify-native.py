import json,os,sys,subprocess,time,concurrent.futures,hashlib
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];manifest=json.loads((ROOT/'manifest.json').read_text());python=os.environ.get('SICP_PYTHON',sys.executable)
items=[dict(r,kind='example',path=str(ROOT/'public/docs'/r['source'])) for r in manifest['examples'] if 'source'in r]+[dict(r,id=r['number'],kind='exercise',query='run_exercise()',path=str(ROOT/'public/docs'/r['solution'])) for r in manifest['exercises'] if r.get('solution')]
ids=os.environ.get('SICP_IDS');items=[r for r in items if not ids or r['id'] in ids.split(',')]
report=ROOT/'reports/native.json';old=json.loads(report.read_text()) if report.exists() else [];results={(r['kind'],r['id']):r for r in old}
def check(item):
 start=time.monotonic()
 try:
  p=subprocess.run([python,str(ROOT/'scripts/native-worker.py')],input=json.dumps(item),capture_output=True,text=True,timeout=20)
  result=json.loads(p.stdout) if p.returncode==0 else {'passed':False,'error':p.stderr[-2000:]}
 except subprocess.TimeoutExpired:result={'passed':False,'error':'Native execution exceeded 20 seconds','milliseconds':20000}
 result.update({'id':item['id'],'kind':item['kind'],'sourceHash':hashlib.sha256(Path(item['path']).read_bytes()).hexdigest(),'query':item['query'],'expected':item.get('expected')})
 return result
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 for r in pool.map(check,items):
  results[(r['kind'],r['id'])]=r;report.write_text(json.dumps(list(results.values()),indent=2)+'\n');print(r['kind'],r['id'],'PASS' if r['passed'] else r.get('error'),flush=True)
print('Verified',len(items))
