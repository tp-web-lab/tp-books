function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function is_null(x) { return x === null; }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function set_tail(p,x) { p[1]=x; }
  
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function pair(x,y) { return [x,y]; }
  
  function append(xs, ys) {
      return $append(xs, ys, xs => xs);
  }
  
  function $append(xs, ys, cont) {
      return is_null(xs)
             ? cont(ys)
             : $append(tail(xs), ys, zs => cont(pair(head(xs), zs)));
  }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function last_pair(x) {
      return is_null(tail(x))
             ? x
             : last_pair(tail(x));
  }
  
  function make_cycle(x) {
      set_tail(last_pair(x), x);
      return x;
  }
  
  function contains_cycle(x) {
      function detect_cycle(fast, slow) {
          return is_null(fast) || is_null(tail(fast))
                 ? false
                 : fast === slow
                 ? true
                 : detect_cycle(tail(tail(fast)), tail(slow));
      }
      return detect_cycle(tail(x), x);
  }
  
  const c = make_cycle(list("c", "d", "e"));
  const c1 = append(list("a", "b"), c);
  return (contains_cycle(c1));
}
