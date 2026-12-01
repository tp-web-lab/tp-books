// Compare the result explicitly printed by the book, not setup output from prerequisites.
export function compareExpected(output, expected) {
 if (expected == null) return {kind:'execution-only', passed:true};
 const clean = s => String(s).replace(/\r/g,'').replace(/\s+/g,' ').trim();
 const actual = clean(output).replace(/(?:\s+None)+$/,'');
 const wanted = clean(expected);
 if(actual.endsWith(wanted))return {kind:'book-result',passed:true};
 // Direct evaluation represents strings with quotes, unlike print(str).
 const repr = "'" + String(expected).replace(/\\/g,'\\\\').replace(/'/g,"\\'") + "'";
 if(actual.endsWith(clean(repr)) || actual.endsWith(clean(JSON.stringify(String(expected)))))
  return {kind:'book-result',passed:true,representation:'string-value'};
 const lines=String(output).trimEnd().split('\n');
 const lastString=lines.at(-1)?.match(/^(['"])([^\\\r\n]*?)\1$/);
 if(lastString){lines[lines.length-1]=lastString[2];if(clean(lines.join('\n')).endsWith(wanted))return {kind:'book-result',passed:true,representation:'output-and-string-value'};}
 const numeric=Number(wanted),last=Number(actual.split(' ').at(-1));
 if(wanted!==''&&Number.isFinite(numeric)&&Number.isFinite(last)&&Math.abs(last-numeric)<=1e-10*Math.max(1,Math.abs(numeric)))return {kind:'book-result',passed:true,tolerance:1e-10};
 if(wanted.endsWith('...')&&actual.includes(wanted.slice(0,-3).trim()))return {kind:'book-prefix',passed:true};
 return {kind:'book-result',passed:false,expected:wanted,actual};
}
