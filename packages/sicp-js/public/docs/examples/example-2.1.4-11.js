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

function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }

const math_min = Math.min;

const math_max = Math.max;

function display(x) { console.log(x); return x; }

function make_interval(x, y) { 
    return pair(x, y); 
}
function lower_bound(i) { 
    return head(i);
}
function upper_bound(i) { 
    return tail(i);
}

// printing the interval in one line requires some string
// manipulation: stringify turns a number into a string 
// and the operator + can be applied to strings for
// string concatenation
function print_interval(i) {
    return "[ "  + stringify(lower_bound(i)) + 
           " , " + stringify(upper_bound(i)) + " ]";
}

function add_interval(x, y) {
    return make_interval(lower_bound(x) + lower_bound(y),
                         upper_bound(x) + upper_bound(y));
}

function mul_interval(x, y) {
    const p1 = lower_bound(x) * lower_bound(y);
    const p2 = lower_bound(x) * upper_bound(y);
    const p3 = upper_bound(x) * lower_bound(y);
    const p4 = upper_bound(x) * upper_bound(y);
    return make_interval(math_min(p1, p2, p3, p4),
                         math_max(p1, p2, p3, p4));
}

function div_interval(x, y) {
    return mul_interval(x, make_interval(1 / upper_bound(y),
                                         1 / lower_bound(y)));
}

function par1(r1, r2) {
    return div_interval(mul_interval(r1, r2),
                        add_interval(r1, r2));
}
function par2(r1, r2) {
    const one = make_interval(1, 1);
    return div_interval(one,
                        add_interval(div_interval(one, r1),
                                     div_interval(one, r2)));
}

display(print_interval(par1(pair(4, 6), pair(7, 8))));
