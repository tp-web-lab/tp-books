// Prerequisites used by this example (explicit local definitions).
function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }

function pair(x,y) { return [x,y]; }

const a = 1;
const b = 2;
