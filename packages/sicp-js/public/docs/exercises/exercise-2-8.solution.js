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
  
  function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }
  
  function make_interval(x, y) { 
      return pair(x, y); 
  }
  function lower_bound(i) { 
      return head(i);
  }
  function upper_bound(i) { 
      return tail(i);
  }
  
  // printing the interval in one line requires some string
  // manipulation: stringify turns a number into a string 
  // and the operator + can be applied to strings for
  // string concatenation
  function print_interval(i) {
      return "[ "  + stringify(lower_bound(i)) + 
             " , " + stringify(upper_bound(i)) + " ]";
  }
  
  function sub_interval(x, y) {
      return make_interval(lower_bound(x) - upper_bound(y),
                           upper_bound(x) - lower_bound(y));
  }
  return (print_interval(sub_interval(make_interval(0, 1), 
                            make_interval(0.6, 1.5))));
}
