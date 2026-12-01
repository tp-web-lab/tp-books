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
  
  function set_tail(p,x) { p[1]=x; }
  
  function display(x) { console.log(x); return x; }
  
  function error(x,message='') { throw new Error(message + ' ' + stringify(x)); }
  
  function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }
  
  // provided by GitHub user devinryu
  
  function entry(tree) { return head(tree); }
  function left_branch(tree) { return head(tail(tree)); }
  function right_branch(tree) { return head(tail(tail(tree))); }
  function make_tree(entry, left, right) { 
      return list(entry, left, right);
  }
  
  // kv is list(key, value)
  function adjoin_set(kv, set) {
      return is_null(set)
             ? make_tree(kv, null, null)
             : head(kv) === head(entry(set))
             ? set
             : head(kv) < head(entry(set))
             ? make_tree(entry(set),
                         adjoin_set(kv, left_branch(set)),
                         right_branch(set))
             : make_tree(entry(set),
                         left_branch(set),
                         adjoin_set(kv, right_branch(set)));
  }
  
  function make_table() {
      let local_table = null;
      function lookup(given_key, tree_of_records) {
          if (is_null(tree_of_records)) {
              return null;
          } else {
              const this_entry = entry(tree_of_records);
              const this_key = head(this_entry);
              return given_key === this_key 
                     ? this_entry
                     : given_key < this_key
                     ? lookup(given_key, 
                              left_branch(tree_of_records))
                     : lookup(given_key, 
                              right_branch(tree_of_records));
          }
      }
      function insert(k, v) {
          let record = lookup(k, local_table);
          if (is_null(record)) {
              local_table = adjoin_set(list(k, v), local_table);
          } else {
              set_tail(record, list(v));
          }
      }
      function get(k) {
          return head(tail(lookup(k, local_table)));
      }
      function print() {
          return display(local_table);
      }
      function dispatch(m) {
          return m === "lookup"
          ? get
          : m === "insert"
          ? insert
          : m  === "print"
          ? print
          : error(m, "error");
      }
      return dispatch;
  }
  
  const t = make_table();
  const get = t("lookup");
  const put = t("insert");
  const print = t("print");
  
  // The test results
  
  put(3, "d");
  put(1, "a");
  put(2, "b");
  put(2, "c");
  put(4, "e");
  put(5, "f");
  
  print();
  return (display(get(2)));
}
