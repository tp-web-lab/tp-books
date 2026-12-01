function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function is_null(x) { return x === null; }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function pair(x,y) { return [x,y]; }
  
  // function equal to be written by student
  
  function equal(xs, ys) {
      return is_pair(xs)
             ? (is_pair(ys) &&
                equal(head(xs), head(ys)) && 
                equal(tail(xs), tail(ys)))
             : xs === ys;
  }
  return (equal(list("this", "is", "a", "list"), list("this", "is", "a", "list")));
}
