function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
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
  
  function is_null(x) { return x === null; }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  // first_denomination, except_first_denomination
  // and no_more to be given by student
  
  function cc(amount, coin_values) {
      return amount === 0
             ? 1
             : amount < 0 || no_more(coin_values)
             ? 0
             : cc(amount, except_first_denomination(coin_values)) +
               cc(amount - first_denomination(coin_values), coin_values);
  }
  
  const us_coins = list(50, 25, 10, 5, 1);
  const uk_coins = list(100, 50, 20, 10, 5, 2, 1);
  
  function first_denomination(coin_values) {
      return head(coin_values);
  }
  function except_first_denomination(coin_values) {
      return tail(coin_values);
  }
  function no_more(coin_values) {
      return is_null(coin_values);
  }
  return (cc(100, us_coins));
}
