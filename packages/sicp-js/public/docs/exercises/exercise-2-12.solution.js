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
  
  function make_interval(x, y) { 
      return pair(x, y); 
  }
  function lower_bound(i) { 
      return head(i);
  }
  function upper_bound(i) { 
      return tail(i);
  }
  
  function make_center_width(c, w) {
      return make_interval(c - w, c + w);
  }
  function center(i) {
      return (lower_bound(i) + upper_bound(i)) / 2;
  }
  function width(i) {
      return (upper_bound(i) - lower_bound(i)) / 2;
  }
  
  function make_center_percent(center, percent) {
      const width = center * (percent / 100);
      return make_center_width(center, width);
  }
  function percent(i) {
      return (width(i) / center(i)) * 100;
  }
  
  const my_interval = make_center_percent(6.0, 10);
  return (percent(my_interval));
}
