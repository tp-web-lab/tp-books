// Prerequisites used by this example (explicit local definitions).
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

function pair(x,y) { return [x,y]; }

function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }

function filter(predicate, sequence) {
    return is_null(sequence)
           ? null
           : predicate(head(sequence))
           ? pair(head(sequence), 
                  filter(predicate, tail(sequence)))
           : filter(predicate, tail(sequence));
}

function is_odd(n) {
    return n % 2 === 1;
}
