function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function pair(x,y) { return [x,y]; }
  
  function is_null(x) { return x === null; }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function append(xs, ys) {
      return $append(xs, ys, xs => xs);
  }
  
  function $append(xs, ys, cont) {
      return is_null(xs)
             ? cont(ys)
             : $append(tail(xs), ys, zs => cont(pair(head(xs), zs)));
  }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  const x = list(list(1, 2), list(3, 4));
  
  // deep_reverse to be written by student
  
  function deep_reverse(items){
      return is_null(items)
             ? null
             : is_pair(items)
             ? append(deep_reverse(tail(items)), 
                      pair(deep_reverse(head(items)), 
                           null))
             : items;
  }
  return (deep_reverse(x));
}
