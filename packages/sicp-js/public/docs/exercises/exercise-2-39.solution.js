function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function is_null(x) { return x === null; }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function pair(x,y) { return [x,y]; }
  
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function fold_left(op, initial, sequence) {
      function iter(result, rest) {
          return is_null(rest)
                 ? result
                 : iter(op(result, head(rest)), 
                        tail(rest));
      }
      return iter(initial, sequence);
  }
  
  function reverse(sequence) {
      return fold_left((x, y) => pair(y, x), null, sequence);
  }
  return (reverse(list(1, 4, 5, 9, 16, 25)));
}
