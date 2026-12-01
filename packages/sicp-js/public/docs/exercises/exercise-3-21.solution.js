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
  
  function set_head(p,x) { p[0]=x; }
  
  function set_tail(p,x) { p[1]=x; }
  
  function error(x,message='') { throw new Error(message + ' ' + stringify(x)); }
  
  function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }
  
  function display(x) { console.log(x); return x; }
  
  function make_queue() { return pair(null, null); }
  
  function front_ptr(queue) { return head(queue); }
  
  function rear_ptr(queue) { return tail(queue); }
  
  function set_front_ptr(queue, item) { set_head(queue, item); }
  
  function set_rear_ptr(queue, item) { set_tail(queue, item); }
  
  function insert_queue(queue, item) {
      const new_pair = pair(item, null);
      if (is_empty_queue(queue)) {
          set_front_ptr(queue, new_pair);
          set_rear_ptr(queue, new_pair);
      } else {
          set_tail(rear_ptr(queue), new_pair);
          set_rear_ptr(queue, new_pair);
      }
      return queue;
  }
  
  function is_empty_queue(queue) { return is_null(front_ptr(queue)); }
  
  function delete_queue(queue) {
      if (is_empty_queue(queue)) {
          error(queue, "delete_queue called with an empty queue");
      } else {
          set_front_ptr(queue, tail(front_ptr(queue)));
          return queue;
      }
  }
  
  function print_queue(q) {
      return display(head(q));
  }
  
  const q1 = make_queue();
  print_queue(q1); // prints: null
  insert_queue(q1, "a");
  print_queue(q1); // prints: ["a", null]
  insert_queue(q1, "b");
  print_queue(q1); // prints: ["a", ["b", null]]
  delete_queue(q1);
  return (print_queue(q1));
}
