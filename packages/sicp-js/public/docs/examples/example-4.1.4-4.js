// Prerequisites used by this example (explicit local definitions).
function is_pair(x) { return Array.isArray(x) && x.length === 2; }

function length(xs) {
  return $length(xs, 0);
}

function $length(xs, acc) {
    return is_null(xs) ? acc : $length(tail(xs), acc + 1);
}

function is_null(x) { return x === null; }

function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }

function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }

function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }

function pair(x,y) { return [x,y]; }

function display(x) { console.log(x); return x; }

function apply_in_underlying_javascript(f,args) { return f(...list_to_vector(args)); }

function list_to_vector(xs) { const a=[]; for (;xs !== null;xs=tail(xs)) a.push(head(xs)); return a; }

function is_tagged_list(component, the_tag) {
    return is_pair(component) && head(component) === the_tag;
}

function is_primitive_function(fun) {
    return is_tagged_list(fun, "primitive");
}

function primitive_implementation(fun) { return head(tail(fun)); }

const my_primitive_plus =
    list("primitive", (x, y) => x + y );
display(is_primitive_function(my_primitive_plus));
display(primitive_implementation(my_primitive_plus));

function apply_primitive_function(fun, arglist) {
    return apply_in_underlying_javascript(
               primitive_implementation(fun), arglist);
}
