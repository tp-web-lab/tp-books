// Prerequisites used by this example (explicit local definitions).
function pair(x,y) { return [x,y]; }

function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }

function length(xs) {
  return $length(xs, 0);
}

function $length(xs, acc) {
    return is_null(xs) ? acc : $length(tail(xs), acc + 1);
}

function is_null(x) { return x === null; }

function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }

function is_pair(x) { return Array.isArray(x) && x.length === 2; }

const x = pair(list(1, 2), list(3, 4));
