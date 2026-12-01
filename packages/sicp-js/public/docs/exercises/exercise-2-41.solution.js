function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function pair(x,y) { return [x,y]; }
  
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
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function append(xs, ys) {
      return $append(xs, ys, xs => xs);
  }
  
  function $append(xs, ys, cont) {
      return is_null(xs)
             ? cont(ys)
             : $append(tail(xs), ys, zs => cont(pair(head(xs), zs)));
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
  
  function filter(pred, xs) {
      return $filter(pred, xs, null);
  }
  
  function $filter(pred, xs, acc) {
    return is_null(xs)
      ? reverse(acc)
      : pred(head(xs))
      ? $filter(pred, tail(xs), pair(head(xs), acc))
      : $filter(pred, tail(xs), acc);
  }
  
  function enumerate_interval(low, high) {
      return low > high
             ? null
             : pair(low,
                    enumerate_interval(low + 1, high));
  }
  
  function flatmap(f, seq) {
      return accumulate(append, null, map(f, seq));
  }
  
  function unique_triples(n) {
      return flatmap(i => flatmap(j => map(k => list(i, j, k),
                                           enumerate_interval(1, j - 1)),
                                  enumerate_interval(1, i - 1)),
                     enumerate_interval(1, n));
  }
  function plus(x, y) {
      return x + y;
  }
  function triples_that_sum_to(s, n) {
      return filter(items => accumulate(plus, 0, items) === s,
                    unique_triples(n));
  }
  return (triples_that_sum_to(10, 6));
}
