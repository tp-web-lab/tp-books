function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function is_null(x) { return x === null; }
  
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
  
  function stream_tail(s) { return tail(s)(); }
  
  function integers_from(n) {
    return pair(n,
      () => integers_from(n + 1));
  }
  
  function display(x) { console.log(x); return x; }
  
  function eval_stream(s, n) {
      function es(s, n) {
          return n === 1 
                 ? list(head(s))
                 : pair(head(s), 
                        es(stream_tail(s), n - 1));
      }
      return n === 0 
             ? null
             : es(s, n);
  }
  
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function memo(fun) {	    
      let already_run = false;
      let result = undefined;
      return () => {
                 if (!already_run) {
                     result = fun();
                     already_run = true;
                     return result;
                 } else {
                     return result;
                 }
             };
  }
  
  function stream_map_2(f, s1, s2) {
      return is_null(s1) || is_null(s2)
          ? null
          : pair(f(head(s1), head(s2)),
                  () => stream_map_2(f, stream_tail(s1), stream_tail(s2)));
  }
  
  function stream_map_2_optimized(f, s1, s2) {
      return is_null(s1) || is_null(s2)
          ? null
          : pair(f(head(s1), head(s2)),
                  memo(() => stream_map_2_optimized(f, stream_tail(s1), stream_tail(s2))));
  }
  
  const ints1 = integers_from(1);
  const ints0 = integers_from(0);
  const adds = (x, y) => x + y;
  
  display(eval_stream(stream_map_2(adds, ints1, ints0), 5));
  return (display(eval_stream(stream_map_2_optimized(adds, ints1, ints0), 5)));
}
