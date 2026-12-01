function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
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
  
  function append(xs, ys) {
      return $append(xs, ys, xs => xs);
  }
  
  function $append(xs, ys, cont) {
      return is_null(xs)
             ? cont(ys)
             : $append(tail(xs), ys, zs => cont(pair(head(xs), zs)));
  }
  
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
  
  function is_number(x) { return typeof x === 'number'; }
  
  function is_boolean(x) { return typeof x === 'boolean'; }
  
  function is_string(x) { return typeof x === 'string'; }
  
  function is_undefined(x) { return x === undefined; }
  
  function is_function(x) { return typeof x === 'function'; }
  
  function make_leaf(symbol, weight) {
      return list("leaf", symbol, weight);
  }
  function is_leaf(object) {
      return head(object) === "leaf";
  }
  function symbol_leaf(x) { return head(tail(x)); }
  
  function weight_leaf(x) { return head(tail(tail(x))); }
  
  function left_branch(tree) { return head(tail(tree)); }
  
  function right_branch(tree) { return head(tail(tail(tree))); }
  
  function symbols(tree) {
      return is_leaf(tree)
             ? list(symbol_leaf(tree))
             : head(tail(tail(tail(tree))));
  }
  function weight(tree) {
      return is_leaf(tree)
             ? weight_leaf(tree)
             : head(tail(tail(tail(tail(tree)))));
  }
  
  function make_code_tree(left, right) {
      return list("code_tree", left, right,
                  append(symbols(left), symbols(right)),
                  weight(left) + weight(right));
  }
  
  function adjoin_set(x, set) {
      return is_null(set)
             ? list(x)
             : weight(x) < weight(head(set))
             ? pair(x, set)
             : pair(head(set), adjoin_set(x, tail(set)));
  }
  
  function make_leaf_set(pairs) {
      if (is_null(pairs)) {
          return null;
      } else {
          const first_pair = head(pairs);
          return adjoin_set(
                     make_leaf(head(first_pair),        // symbol
                               head(tail(first_pair))), // frequency
                     make_leaf_set(tail(pairs)));
      }
  }
  
  // successive_merge function to be written by student
  
  function generate_huffman_tree(pairs) {
      return successive_merge(make_leaf_set(pairs));
  }
  
  function successive_merge(leaves) {
      return length(leaves) === 1
             ? head(leaves)
             : successive_merge(
                   adjoin_set(
                       make_code_tree(head(leaves),
                                      head(tail(leaves))),
                       tail(tail(leaves))));
  }
  
  const sample_tree =
      make_code_tree(make_leaf("A", 4),
                     make_code_tree(
                         make_leaf("B", 2),
                         make_code_tree(
                             make_leaf("D", 1),
                             make_leaf("C", 1))));
  const sample_frequencies = list(list("A", 4), 
                                  list("B", 2), 
                                  list("C", 1), 
                                  list("D", 1));
  return (equal(sample_tree, 
      generate_huffman_tree(sample_frequencies)));
}
