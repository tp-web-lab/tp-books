function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function is_null(x) { return x === null; }
  
  function equal(xs, ys) {
    return is_pair(xs)
    ? (is_pair(ys) &&
      equal(head(xs), head(ys)) &&
      equal(tail(xs), tail(ys)))
    : is_null(xs)
    ? is_null(ys)
    : is_number(xs)
    ? (is_number(ys) && xs === ys)
    : is_boolean(xs)
    ? (is_boolean(ys) && ((xs && ys) || (!xs && !ys)))
    : is_string(xs)
    ? (is_string(ys) && xs === ys)
    : is_undefined(xs)
    ? is_undefined(ys)
    : is_function(xs)
      // we know now that xs is a function,
      // but we use an if check anyway to make use of the type predicate
    ? (is_function(ys) && xs === ys)
    : false;
  }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function is_number(x) { return typeof x === 'number'; }
  
  function is_boolean(x) { return typeof x === 'boolean'; }
  
  function is_string(x) { return typeof x === 'string'; }
  
  function is_undefined(x) { return x === undefined; }
  
  function is_function(x) { return typeof x === 'function'; }
  
  function pair(x,y) { return [x,y]; }
  
  function append(xs, ys) {
      return $append(xs, ys, xs => xs);
  }
  
  function $append(xs, ys, cont) {
      return is_null(xs)
             ? cont(ys)
             : $append(tail(xs), ys, zs => cont(pair(head(xs), zs)));
  }
  
  function is_element_of_set(x, set) {
      return is_null(set) 
             ? false
             : equal(x, head(set))
             ? true
             : is_element_of_set(x, tail(set));
  }
  
  function intersection_set(set1, set2) {
      return is_null(set1) || is_null(set2)
             ? null
             : is_element_of_set(head(set1), set2)
             ? pair(head(set1), intersection_set(tail(set1), set2))
             : intersection_set(tail(set1), set2);
  }
  
  function adjoin_set(x, set) {
      return pair(x, set);
  }
  function union_set(set1, set2) {
      return append(set1, set2);
  }
  return (union_set(
   adjoin_set(10, adjoin_set(20, adjoin_set(30, null))),
   adjoin_set(10, adjoin_set(15, adjoin_set(20, null)))));
}
