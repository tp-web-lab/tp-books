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
  
  function square_list(items) {
      return map(square, items);
  }
  return (square_list(list(1, 2, 3, 4)));
}
