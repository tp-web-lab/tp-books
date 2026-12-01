// Prerequisites used by this example (explicit local definitions).
function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }

function is_pair(x) { return Array.isArray(x) && x.length === 2; }

function length(xs) {
  return $length(xs, 0);
}

function $length(xs, acc) {
    return is_null(xs) ? acc : $length(tail(xs), acc + 1);
}

function is_null(x) { return x === null; }

function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }

function pair(x,y) { return [x,y]; }

function display(x) { console.log(x); return x; }

function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }

function numer(x) {
    return head(x);
}
function denom(x) {
    return tail(x);
}

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function make_rat(n, d) {
    const g = gcd(n, d);
    return pair(n / g, d / g);
}

function add_rat(x, y) {
    return make_rat(numer(x) * denom(y) + numer(y) * denom(x),
                    denom(x) * denom(y));
}
function sub_rat(x, y) {
    return make_rat(numer(x) * denom(y) - numer(y) * denom(x),
                    denom(x) * denom(y));
}
function mul_rat(x, y) {
    return make_rat(numer(x) * numer(y),
                    denom(x) * denom(y));
}
function div_rat(x, y) {
    return make_rat(numer(x) * denom(y),
                    denom(x) * numer(y));
}
function equal_rat(x, y) {
    return numer(x) * denom(y) === numer(y) * denom(x);
}

const one_third = make_rat(1, 3);

function print_rat(x) {
    return display(stringify(numer(x)) + " / " + stringify(denom(x)));
}
