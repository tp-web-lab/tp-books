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
  
  function make_vect(x, y) {
      return pair(x, y);
  }
  function xcor_vect(vector) {
      return head(vector);
  }
  function ycor_vect(vector) {
      return tail(vector);
  }
  function scale_vect(factor, vector) {
      return make_vect(factor * xcor_vect(vector), 
                       factor * ycor_vect(vector));
  }
  function add_vect(vector1, vector2) {
      return make_vect(xcor_vect(vector1)  
                       + xcor_vect(vector2), 
                       ycor_vect(vector1)  
                       + ycor_vect(vector2));
  }
  function sub_vect(vector1, vector2) {
      return make_vect(xcor_vect(vector1)  
                       - xcor_vect(vector2), 
                       ycor_vect(vector1)  
                       - ycor_vect(vector2));
  }
  
  function make_segment(v_start, v_end) {
      return pair(v_start, v_end);
  }
  function start_segment(v) {
      return head(v);
  }
  function end_segment(v) {
      return tail(v);
  }
  
  const my_start = make_vect(0, 1);
  const my_end = make_vect(1, 1);
  const my_segment = make_segment(my_start, my_end);
  return (my_segment);
}
