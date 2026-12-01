function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function pair(x,y) { return [x,y]; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function is_null(x) { return x === null; }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function is_number(x) { return typeof x === 'number'; }
  
  function make_mobile(left, right) {
      return list(left, right);
  }
  
  function make_branch(length, structure) {
      return list(length, structure);
  }
  
  function left_branch(m) {
      return head(m);
  }
  function right_branch(m) {
      return head(tail(m));
  }
  function branch_length(b) {
      return head(b);
  }
  function branch_structure(b) {
      return head(tail(b));
  }
  
  function is_weight(x){
      return is_number(x);
  }
  function total_weight(x) {
      return is_weight(x)
          ? x
          : total_weight(branch_structure(
                           left_branch(x))) +
            total_weight(branch_structure(
                           right_branch(x)));
  }
  
  function is_balanced(x) {
      return is_weight(x) ||
          ( is_balanced(branch_structure(
                                    left_branch(x))) &&
            is_balanced(branch_structure(
                                    right_branch(x))) &&
            total_weight(branch_structure(
                                    left_branch(x))) 
            * branch_length(left_branch(x))
            ===
            total_weight(branch_structure(
                                    right_branch(x))) 
            * branch_length(right_branch(x))
          );
  }
  
  const m = make_mobile(
                make_branch(20, 
                    make_mobile(make_branch(10, 2),
                                make_branch(4, 5))), 
                make_branch(28, 5));
  return (is_balanced(m));
}
