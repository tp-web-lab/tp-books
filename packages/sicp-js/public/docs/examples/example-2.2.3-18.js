// Prerequisites used by this example (explicit local definitions).
function accumulate(f, initial, xs) {
  return $accumulate(f, initial, xs, x => x);
}

function $accumulate(f, initial, xs, cont) {
    return is_null(xs)
           ? cont(initial)
           : $accumulate(f, initial, tail(xs), x => cont(f(head(xs), x)));
}

function is_null(x) { return x === null; }

function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }

function is_pair(x) { return Array.isArray(x) && x.length === 2; }

function length(xs) {
  return $length(xs, 0);
}

function $length(xs, acc) {
    return is_null(xs) ? acc : $length(tail(xs), acc + 1);
}

function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }

function map(f, xs) {
    return $map(f, xs, null);
}

function $map(f, xs, acc) {
    return is_null(xs)
           ? reverse(acc)
           : $map(f, tail(xs), pair(f(head(xs)), acc));
}

function reverse(xs) {
    return $reverse(xs, null);
}

function $reverse(original, reversed) {
    return is_null(original)
           ? reversed
           : $reverse(tail(original), pair(head(original), reversed));
}

function pair(x,y) { return [x,y]; }

function filter(pred, xs) {
    return $filter(pred, xs, null);
}

function $filter(pred, xs, acc) {
  return is_null(xs)
    ? reverse(acc)
    : pred(head(xs))
    ? $filter(pred, tail(xs), pair(head(xs), acc))
    : $filter(pred, tail(xs), acc);
}

function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }

function square(x) {
    return x * x;
}

function is_odd(n) {
    return n % 2 === 1;
}

function times(x, y) {
    return x * y;
}

function product_of_squares_of_odd_elements(sequence) {
    return accumulate(times, 
                      1, 
                      map(square, 
                          filter(is_odd, sequence)));
}
