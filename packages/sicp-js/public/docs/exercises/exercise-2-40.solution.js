function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function pair(x,y) { return [x,y]; }
  
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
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
  
  function accumulate(f, initial, xs) {
    return $accumulate(f, initial, xs, x => x);
  }
  
  function $accumulate(f, initial, xs, cont) {
      return is_null(xs)
             ? cont(initial)
             : $accumulate(f, initial, tail(xs), x => cont(f(head(xs), x)));
  }
  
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
  
  function make_pair_sum(pair) {
      return list(head(pair), head(tail(pair)), 
                  head(pair) + head(tail(pair)));
  }
  
  function square(x) {
      return x * x;
  }
  
  function smallest_divisor(n) {
      return find_divisor(n, 2);
  }
  function find_divisor(n, test_divisor) {
      return square(test_divisor) > n
             ? n
             : divides(test_divisor, n)
             ? test_divisor
             : find_divisor(n, test_divisor + 1);
  }
  function divides(a, b) {
      return b % a === 0;
  }
  
  function is_prime(n) {
      return n === smallest_divisor(n);
  }
  
  function is_prime_sum(pair) {
      return is_prime(head(pair) + head(tail(pair)));
  }
  
  function flatmap(f, seq) {
      return accumulate(append, null, map(f, seq));
  }
  
  function unique_pairs(n) {
      return flatmap(i => map(j => list(i, j), 
                              enumerate_interval(1, i - 1)), 
                     enumerate_interval(1, n));
  }
  function prime_sum_pairs(n) {
      return map(make_pair_sum, 
                 filter(is_prime_sum, 
                        unique_pairs(n)));
  }
  return (prime_sum_pairs(6));
}
