function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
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
  
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function pair(x,y) { return [x,y]; }
  
  function entry(tree) { return head(tree); }
  
  function left_branch(tree) { return head(tail(tree)); }
  
  function right_branch(tree) { return head(tail(tail(tree))); }
  
  function make_tree(entry, left, right) { 
      return list(entry, left, right);
  }
  
  function make_record(key, data) {	  
      return pair(key, data);
  }
  function key(record) {    
      return head(record);
  }
  function data(record) {
      return tail(record);
  }
  
  function lookup(given_key, tree_of_records) {
      if (is_null(tree_of_records)) {
          return null;
      } else {
          const this_entry = entry(tree_of_records);
          const this_key = key(this_entry);
          return given_key === this_key 
                 ? this_entry
                 : given_key < this_key
                 ? lookup(given_key, 
                          left_branch(tree_of_records))
                 : lookup(given_key, 
                          right_branch(tree_of_records));
      }
  }
  
  const my_fav_planets =
      make_tree(make_record(4, "Mars"),	
                make_tree(make_record(2, "Venus"), 
                          null,
                          make_tree(make_record(3, "Earth"),
                                    null, null)),
                make_tree(make_record(6, "Saturn"),
                          make_tree(make_record(5, "Jupiter"),
                                    null, null),
                          null));
  return (lookup(3, my_fav_planets));
}
