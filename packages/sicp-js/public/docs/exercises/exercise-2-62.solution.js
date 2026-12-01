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
  
  function union_set(set1, set2) {
      if (is_null(set1)) {
          return set2;
      } else if (is_null(set2)) {
          return set1;
      } else {
        const x1 = head(set1);
        const x2 = head(set2);
        return x1 === x2
               ? pair(x1, union_set(tail(set1),
                                    tail(set2)))
               : x1 < x2 
               ? pair(x1, union_set(tail(set1), set2))
               : pair(x2, union_set(set1, tail(set2)));
      }
  }
  return (union_set(
   adjoin_set(10, adjoin_set(20, adjoin_set(30, null))),
   adjoin_set(10, adjoin_set(15, adjoin_set(20, null)))));
}
