// Prerequisites used by this example (explicit local definitions).
function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }

function pair(x,y) { return [x,y]; }

function is_null(x) { return x === null; }

function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }

function is_pair(x) { return Array.isArray(x) && x.length === 2; }

function length(xs) {
  return $length(xs, 0);
}

function $length(xs, acc) {
    return is_null(xs) ? acc : $length(tail(xs), acc + 1);
}

function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }

const squares = list(1, 4, 9, 16, 25);

const odds = list(1, 3, 5, 7);

function append(list1, list2) {
    return is_null(list1)
           ? list2
           : pair(head(list1), append(tail(list1), list2));
}
