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

const math_max = Math.max;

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

function salary_of_highest_paid_programmer(records) {
    return accumulate(math_max, 
                      0, 
                      map(salary, 
                          filter(is_programmer, records)));
}

const my_records = list(list("Linus", "programmer", 30000),
                        list("Richard", "programmer", 25000),
                        list("Bill", "manager", 2500000));
function is_programmer(record) {
    return head(tail(record)) === "programmer";
}
function salary(record) {
    return head(tail(tail(record)));
}
