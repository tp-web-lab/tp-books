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
  
  function accumulate(f, initial, xs) {
    return $accumulate(f, initial, xs, x => x);
  }
  
  function $accumulate(f, initial, xs, cont) {
      return is_null(xs)
             ? cont(initial)
             : $accumulate(f, initial, tail(xs), x => cont(f(head(xs), x)));
  }
  
  function map(f, xs) {
      return $map(f, xs, null);
  }
  
  function $map(f, xs, acc) {
      return is_null(xs)
             ? reverse(acc)
             : $map(f, tail(xs), pair(f(head(xs)), acc));
  }
  
  function reverse(xs) {
      return $reverse(xs, null);
  }
  
  function $reverse(original, reversed) {
      return is_null(original)
             ? reversed
             : $reverse(tail(original), pair(head(original), reversed));
  }
  
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function plus(x, y) {
      return x + y;
  }
  
  function accumulate_n(op, init, seqs) {
      return is_null(head(seqs))
             ? null
             : pair(accumulate(op, init, map(x => head(x), seqs)),
                    accumulate_n(op, init, map(x => tail(x), seqs)));
  }
  
  const seq_seq = list(list(1, 2, 3), list(4, 5, 6), 
                       list(7, 8, 9), list(10, 11, 12));
  return (accumulate_n(plus, 0, seq_seq));
}
