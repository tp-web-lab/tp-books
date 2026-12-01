function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function pair(x,y) { return [x,y]; }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function is_null(x) { return x === null; }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function make_point(x, y){
      return pair(x, y);
  }
  
  function make_rect(bottom_left, width, height){
      return pair(bottom_left, pair(width, height));
  }
  
  function height_rect(rect){
      return tail(tail(rect));
  }
  
  function width_rect(rect){
    return head(tail(rect));
  }
  
  function area_rect(rect){
    return width_rect(rect) * height_rect(rect);
  }
  
  function perimeter_rect(rect){
    return 2 * (width_rect(rect) + height_rect(rect));
  }
  
  const v = make_rect(make_point(1, 2), 2, 2);
  return (perimeter_rect(v));
}
