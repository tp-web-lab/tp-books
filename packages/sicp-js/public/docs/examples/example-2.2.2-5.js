// Prerequisites used by this example (explicit local definitions).
function pair(x,y) { return [x,y]; }

function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }

const x = pair(list(1, 2), list(3, 4));
