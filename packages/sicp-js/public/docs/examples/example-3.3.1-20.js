// Prerequisites used by this example (explicit local definitions).
function pair(x,y) { return [x,y]; }

function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }

const z2 = pair(list("a", "b"), list("a", "b"));
