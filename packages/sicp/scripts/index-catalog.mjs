import {indexKey} from './index-source.mjs';
export function buildIndexCatalog(records){
 const entries=new Map();
 for(const record of records){
  for(let depth=1;depth<=record.parts.length;depth++){
   const path=record.parts.slice(0,depth).map(p=>p.title),ref=indexKey(path),part=record.parts[depth-1];
   if(!entries.has(ref))entries.set(ref,{ref,path,title:part.title,sortKey:part.sortKey,parent:depth>1?indexKey(path.slice(0,-1)):null,see:[],seeAlso:[],occurrences:[]});
  }
  const entry=entries.get(indexKey(record.parts.map(p=>p.title)));
  if(record.offset!==undefined)entry.occurrences.push(record.id);
  for(const attr of ['see','seeAlso'])for(const label of record[attr].split(';').map(s=>s.trim()).filter(Boolean))if(!entry[attr].some(r=>r.label===label))entry[attr].push({label});
 }
 const normalize=s=>s.toLowerCase().normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
 const paths=new Map([...entries.values()].map(e=>[normalize(e.path.join(', ')),e.ref]));
 const aliases={
 'higher-order functions':'higher-order procedures','higher-order function':'higher-order procedures',
 'success continuation':'success continuation (nondeterministic evaluator)', 'failure continuation':'failure continuation (nondeterministic evaluator)',
 'null':'null (keyword)','pi':'π (pi)','function':'function (Scheme)',
 'algebraic expressions':'algebraic expression','fibs':'fibs (infinite stream)','integers':'integers (infinite stream)','primes':'primes (infinite stream)',
 'rule':'rule (query language)','infinite streams':'infinite stream(s)',
 'substitution model of function application':'substitution model of procedure application',
 'explicit-control evaluator':'explicit-control evaluator for Scheme','solve':'solve differential equation',
 'quotation marks':'quotation mark, single vs. double'
 };
 const unresolved=[],resolvedAliases=[];
 for(const entry of entries.values())for(const attr of ['see','seeAlso'])for(const target of entry[attr]){
  target.ref=paths.get(normalize(target.label))??null;
  if(!target.ref&&aliases[target.label]){target.ref=paths.get(normalize(aliases[target.label]))??null;if(target.ref)resolvedAliases.push({from:entry.path.join(' > '),label:target.label,target:aliases[target.label]});}
  if(!target.ref)unresolved.push({from:entry.path.join(' > '),kind:attr,label:target.label});
 }
 return {entries:[...entries.values()],records,unresolved,resolvedAliases};
}
