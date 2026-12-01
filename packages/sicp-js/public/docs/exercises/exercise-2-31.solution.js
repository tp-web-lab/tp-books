function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function map(f, xs) {
      return $map(f, xs, null);
  }
  
  function $map(f, xs, acc) {
      return is_null(xs)
             ? reverse(acc)
             : $map(f, tail(xs), pair(f(head(xs)), acc));
  }
  
  function is_null(x) { return x === null; }
  
  function reverse(xs) {
      return $reverse(xs, null);
  }
  
  function $reverse(original, reversed) {
      return is_null(original)
             ? reversed
             : $reverse(tail(original), pair(head(original), reversed));
  }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function pair(x,y) { return [x,y]; }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function square(x) {
      return x * x;
  }
  
  // tree_map to be written by student
  
  function square_tree(tree) { return tree_map(square, tree); }
  
  // square_tree to be written by student
  
  function tree_map(f, tree) {
      return map(sub_tree => is_null(sub_tree)
                             ? null
                             : is_pair(sub_tree)
                             ? tree_map(f, sub_tree)
                             : f(sub_tree),
                 tree);
  }
  return (square_tree(list(1,
                 list(2, list(3, 4), 5), 
                 list(6, 7))));
}
