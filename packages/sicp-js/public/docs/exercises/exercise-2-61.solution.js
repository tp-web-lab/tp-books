function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function is_null(x) { return x === null; }
  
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
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function adjoin_set(x, set) {
      return is_null(set)
             ? list(x)
             : x === head(set) 
             ? set
             : x < head(set)
             ? pair(x, set)
             : pair(head(set), 
                    adjoin_set(x, tail(set)));
  }
  return (adjoin_set(10, adjoin_set(15, adjoin_set(20, null))));
}
