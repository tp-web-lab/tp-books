import sys,json,io,contextlib,traceback,ast,time
from pathlib import Path
item=json.loads(sys.stdin.read());start=time.perf_counter();buf=io.StringIO();env={'__name__':'__main__'}
try:
 with contextlib.redirect_stdout(buf):
  exec(compile(Path(item['path']).read_text(),item['path'],'exec'),env)
  query=item.get('query','run_exercise()')
  try:value=eval(compile(query,'<query>','eval'),env)
  except SyntaxError:exec(compile(query,'<query>','exec'),env);value=None
 representation=repr(value)
 try:ast.literal_eval(representation);literal=True
 except:literal=False
 print(json.dumps({'passed':True,'value':representation,'display':str(value),'literal':literal,'stdout':buf.getvalue(),'milliseconds':round((time.perf_counter()-start)*1000)}))
except BaseException as e:
 print(json.dumps({'passed':False,'error':f'{type(e).__name__}: {e}','stdout':buf.getvalue(),'milliseconds':round((time.perf_counter()-start)*1000)}))
