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
  
  function stream_tail(s) { return tail(s)(); }
  
  function stream_map(f, s) {
    return is_null(s)
      ? null
      : pair(f(head(s)),
        () => stream_map(f, stream_tail(s)));
  }
  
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
  
  function merge(s1, s2) {
      if (is_null(s1)) {
          return s2;
      } else if (is_null(s2)) {
          return s1;
      } else {
          const s1head = head(s1);
          const s2head = head(s2);
          return s1head < s2head
                 ? pair(s1head, () => merge(stream_tail(s1), s2))
                 : s1head > s2head
                 ? pair(s2head, () => merge(s1, stream_tail(s2)))
                 : pair(s1head, () => merge(stream_tail(s1), stream_tail(s2)));
      }
  }
  
  function integers_starting_from(n) {
      return pair(n, () => integers_starting_from(n + 1));
  }
  
  function scale_stream(stream, factor) {
      return stream_map(x => x * factor,
                        stream);
  }
  
  const S = pair(1, () => merge(scale_stream(S, 2),
                                merge(scale_stream(S, 3),
                                      scale_stream(S, 5))));
  return (eval_stream(S, 50));
}
