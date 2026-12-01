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

function is_tagged_list(component, the_tag) {
    return is_pair(component) && head(component) === the_tag;
}

function enclosing_environment(env) { return tail(env); }

function first_frame(env) { return head(env); }

const the_empty_environment = null;

function make_return_value(content) {
    return list("return_value", content);
}
function is_return_value(value) {
    return is_tagged_list(value, "return_value");
}
function return_value_content(value) {
    return head(tail(value));
}

const my_return_value = make_return_value(42);
display(is_return_value(my_return_value));
