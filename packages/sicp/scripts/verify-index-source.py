"""Verify index labels against the supplied PDF (requires PyMuPDF)."""
import hashlib,json,re,unicodedata
from pathlib import Path
import pymupdf
root=Path(__file__).resolve().parent.parent
pdf_path=root/'public/original/sicp.pdf'
pdf=pymupdf.open(pdf_path)
columns=[]
for number in range(582,618):
 page=pdf[number]
 for rect in [pymupdf.Rect(110,185 if number==582 else 110,302,760),pymupdf.Rect(303,185 if number==582 else 110,510,760)]:
  columns.append(page.get_text(clip=rect,sort=True))
def normalize(value):
 return re.sub(r'[^a-z0-9]', '',unicodedata.normalize('NFKC',value).lower())
text=normalize('\n'.join(columns))
catalog=json.loads((root/'index-catalog.json').read_text())
labels=sorted({part for entry in catalog['entries'] for part in entry['path']})
missing=[label for label in labels if normalize(label) not in text]
# This label is visibly intermixed with a broken TeX font declaration in the
# original PDF index. Preserve the readable XML wording, as authorised.
exceptions={'naming (with define)':'The supplied PDF index intermixes this label with a broken font declaration; the XML wording is retained.'}
unknown=[label for label in missing if label not in exceptions]
result={'pdfSha256':hashlib.sha256(pdf_path.read_bytes()).hexdigest(),'pdfPages':[583,618], 'labels':len(labels),'matched':len(labels)-len(missing),'exceptions':[{'label':label,'reason':exceptions.get(label,'Unreviewed')} for label in missing],'unreviewed':unknown}
(root/'index-source-verification.json').write_text(json.dumps(result,indent=2,ensure_ascii=False)+'\n')
print(json.dumps(result,ensure_ascii=False))
if unknown:raise SystemExit(1)
