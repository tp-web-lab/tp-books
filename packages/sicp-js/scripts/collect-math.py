from html.parser import HTMLParser
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]/'public/docs'
formulas={}
class Collector(HTMLParser):
 def handle_starttag(self,tag,attrs):
  attrs=dict(attrs)
  if tag=='tp-math' and attrs.get('value'):
   key=(attrs['value'],'displaystyle'in attrs)
   formulas.setdefault(key,{'value':key[0],'display':key[1],'files':[]})['files'].append(self.file)
for file in root.rglob('*.md'):
 parser=Collector();parser.file=str(file.relative_to(root));parser.feed(file.read_text())
print(json.dumps(list(formulas.values())))
