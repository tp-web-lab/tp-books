function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function display(x) { console.log(x); return x; }
  
  function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }
  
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
  
  function pair(x,y) { return [x,y]; }
  
  function print_point(p) {
      return display("(" + stringify(x_point(p)) + ", "
                         + stringify(y_point(p)) +        ")");
  }
  
  function x_point(x) {
      return head(x);
  }
  function y_point(x) {
      return tail(x);
  }
  function make_point(x, y) {
      return pair(x, y);
  }
  function make_segment(start_point, end_point) {
      return pair(start_point, end_point);
  }
  function start_segment(x) {
      return head(x);
  }
  function end_segment(x) {
      return tail(x);
  }
  function average(a, b) {
      return (a + b) / 2;
  }
  function mid_point_segment(x) {
      const a = start_segment(x);
      const b = end_segment(x);
      return make_point(average(x_point(a),
                                x_point(b)),
                        average(y_point(a),
                                y_point(b)));
  }
  
  const one_half = make_segment(make_point(0, 0), 
                                make_point(1, 1));
  return (print_point(mid_point_segment(one_half)));
}
