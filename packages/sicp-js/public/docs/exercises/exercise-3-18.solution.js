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
  
  function set_tail(p,x) { p[1]=x; }
  
  function display(x) { console.log(x); return x; }
  
  // solution provided by GitHub user clean99
  
  function contains_cycle(x) {
      let counted_pairs = null;
      function is_counted_pair(counted_pairs, x) {
          return is_null(counted_pairs)
                 ? false
                 : head(counted_pairs) === x
                 ? true
                 : is_counted_pair(tail(counted_pairs), x);
      }
      function detect_cycle(x) {
          if (is_null(x)) {
              return false;
          } else if (is_counted_pair(counted_pairs, x)) {
              return true;
          } else {
              counted_pairs = pair(x, counted_pairs);
              return detect_cycle(tail(x));
          }
      }
      return detect_cycle(x);
  }
  
  const three_list = list("a", "b", "c");
  const cycle = list("g", "h", "i");
  set_tail(tail(tail(cycle)), cycle);
  
  // displays false
  display(contains_cycle(three_list));
  
  // displays true
  return (display(contains_cycle(cycle)));
}
