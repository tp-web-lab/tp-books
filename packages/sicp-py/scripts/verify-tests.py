import json,os,subprocess,sys,time,hashlib,concurrent.futures
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];DOC=ROOT/'public/docs';m=json.loads((ROOT/'manifest.json').read_text());python=os.environ.get('SICP_PYTHON',sys.executable)
worker='''import sys,types,unittest,io,json,time
from pathlib import Path
item=json.loads(sys.stdin.read());results={}
for kind in ('mutant','solution'):
 start=time.perf_counter();program=types.ModuleType('program');sys.modules['program']=program
 code='def run_exercise(): return "wrong answer"' if kind=='mutant' else Path(item['solution']).read_text()
 try:
  exec(compile(code,'program.py','exec'),program.__dict__)
  tests=types.ModuleType('exercise_tests');exec(compile(Path(item['test']).read_text(),item['test'],'exec'),tests.__dict__)
  stream=io.StringIO();outcome=unittest.TextTestRunner(stream=stream,verbosity=2).run(unittest.defaultTestLoader.loadTestsFromModule(tests))
  results[kind]={'passed':outcome.wasSuccessful(),'tests':outcome.testsRun,'output':stream.getvalue(),'milliseconds':round((time.perf_counter()-start)*1000)}
 except BaseException as error:results[kind]={'passed':False,'error':str(error),'milliseconds':round((time.perf_counter()-start)*1000)}
print(json.dumps(results))
'''
def check(e):
 start=time.perf_counter();item={'solution':str(DOC/e['solution']),'test':str(DOC/e['test'])};r={'id':e['number']}
 try:
  p=subprocess.run([python,'-c',worker],input=json.dumps(item),capture_output=True,text=True,timeout=60)
  r.update(json.loads(p.stdout));r['passed']=r['solution']['passed'] and not r['mutant']['passed'] and r['solution'].get('tests',0)>0
 except Exception as error:r.update(passed=False,error=str(error))
 r.update(milliseconds=round((time.perf_counter()-start)*1000),solutionHash=hashlib.sha256(Path(item['solution']).read_bytes()).hexdigest(),testHash=hashlib.sha256(Path(item['test']).read_bytes()).hexdigest());return r
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:results=list(pool.map(check,[e for e in m['exercises'] if e.get('test')]))
(ROOT/'reports/native-tests.json').write_text(json.dumps(results,indent=2)+'\n')
for r in results:print(r['id'],'PASS' if r['passed'] else json.dumps(r))
if not all(r['passed'] for r in results):sys.exit(1)
