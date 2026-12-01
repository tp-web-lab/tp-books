function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function accumulate(f, initial, xs) {
    return $accumulate(f, initial, xs, x => x);
  }
  
  function $accumulate(f, initial, xs, cont) {
      return is_null(xs)
             ? cont(initial)
             : $accumulate(f, initial, tail(xs), x => cont(f(head(xs), x)));
  }
  
  function is_null(x) { return x === null; }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function pair(x,y) { return [x,y]; }
  
  const math_sqrt = Math.sqrt;
  
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function map(f, sequence) {
      return accumulate((x, y) => pair(f(x), y),
                        null, 
                        sequence);
  }
  function append(seq1, seq2) {
      return accumulate(pair, seq2, seq1);
  }
  function length(sequence) {
      return accumulate((x, y) => y + 1,
                        0, 
                        sequence);
  }
  return (map(math_sqrt, list(1, 2, 3, 4)));
}
