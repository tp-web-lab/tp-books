function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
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
  
  function is_null(x) { return x === null; }
  
  function reverse(xs) {
      return $reverse(xs, null);
  }
  
  function $reverse(original, reversed) {
      return is_null(original)
             ? reversed
             : $reverse(tail(original), pair(head(original), reversed));
  }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function pair(x,y) { return [x,y]; }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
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
  
  function square(x) {
      return x * x;
  }
  
  function inc(n) {
      return n + 1;
  }
  
  function gcd(a, b) {
      return b === 0 ? a : gcd(b, a % b);
  }
  
  function filtered_accumulate(combiner, null_value,
                               term, a, next, b, filter) {
      return a > b
             ? null_value
             : filter(a)
               ? combiner(term(a), 
                     filtered_accumulate(combiner, null_value, 
                                         term, next(a), next, 
                                         b, filter))
               : filtered_accumulate(combiner, null_value, 
                                     term, next(a), next, 
                                     b, filter);
  }
  
  function prime_squares_sum(a, b) {
      function plus(x, y) {
          return x + y;
      }
      return filtered_accumulate(plus, 0,
                                 square, a, inc, b, 
                                 is_prime);
  }
  function relative_prime_product(n) {    
      function times(x, y) {
          return x * y;
      }
      function identity(x) {
          return x;
      }
      function test(i) {
          return gcd(i, n) === 1;
      }
      return filtered_accumulate(times, 1,
                                 identity, 1, inc, n,
                                 test);
  }
  return (prime_squares_sum(4, 10));
}
