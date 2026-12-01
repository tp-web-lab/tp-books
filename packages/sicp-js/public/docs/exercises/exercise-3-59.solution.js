function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function pair(x,y) { return [x,y]; }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function is_null(x) { return x === null; }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function stream_tail(s) { return tail(s)(); }
  
  function stream_map(f, s) {
    return is_null(s)
      ? null
      : pair(f(head(s)),
        () => stream_map(f, stream_tail(s)));
  }
  
  function integrate_series(s) {
      function helper(ss, iter) {
          return pair(head(ss) / iter, () => helper(stream_tail(ss), iter + 1));
      }
      return helper(s, 1);
  }
  
  const cos_series = pair(1, () => integrate_series(
          pair(0, 
              () => stream_map(
                      (x) => (-x), 
                      integrate_series(cos_series)))));
                      
  const sin_series = pair(0, () => integrate_series(
          pair(1,
              () => integrate_series(
                  stream_map(x => -x, sin_series)
                  ))
          ));
  return (sin_series);
}
