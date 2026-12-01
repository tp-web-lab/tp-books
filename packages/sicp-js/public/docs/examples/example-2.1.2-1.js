// Prerequisites used by this example (explicit local definitions).
function pair(x,y) { return [x,y]; }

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

function display(x) { console.log(x); return x; }

function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function make_rat(n, d) {
    return pair(n, d);
}
function numer(x) {
    const g = gcd(head(x), tail(x));
    return head(x) / g;
}
function denom(x) {
    const g = gcd(head(x), tail(x));
    return tail(x) / g;
}

// printing the rational in one line requires some string
// manipulation: stringify turns a number into a string 
// and the operator + can be applied to strings for
// string concatenation
function print_rat(x) {
    return display(stringify(numer(x)) + "/" + stringify(denom(x)));
}

const one_half = make_rat(1, 2);
