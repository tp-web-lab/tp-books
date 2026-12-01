function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function is_null(x) { return x === null; }
  
  function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }
  
  function is_pair(x) { return Array.isArray(x) && x.length === 2; }
  
  function length(xs) {
    return $length(xs, 0);
  }
  
  function $length(xs, acc) {
      return is_null(xs) ? acc : $length(tail(xs), acc + 1);
  }
  
  function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }
  
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function pair(x,y) { return [x,y]; }
  
  function is_undefined(x) { return x === undefined; }
  
  function error(x,message='') { throw new Error(message + ' ' + stringify(x)); }
  
  function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }
  
  function set_tail(p,x) { p[1]=x; }
  
  function display(x) { console.log(x); return x; }
  
  function equal(xs, ys) {
    return is_pair(xs)
    ? (is_pair(ys) &&
      equal(head(xs), head(ys)) &&
      equal(tail(xs), tail(ys)))
    : is_null(xs)
    ? is_null(ys)
    : is_number(xs)
    ? (is_number(ys) && xs === ys)
    : is_boolean(xs)
    ? (is_boolean(ys) && ((xs && ys) || (!xs && !ys)))
    : is_string(xs)
    ? (is_string(ys) && xs === ys)
    : is_undefined(xs)
    ? is_undefined(ys)
    : is_function(xs)
      // we know now that xs is a function,
      // but we use an if check anyway to make use of the type predicate
    ? (is_function(ys) && xs === ys)
    : false;
  }
  
  function is_number(x) { return typeof x === 'number'; }
  
  function is_boolean(x) { return typeof x === 'boolean'; }
  
  function is_string(x) { return typeof x === 'string'; }
  
  function is_function(x) { return typeof x === 'function'; }
  
  // contributed by GitHub user tttinkl
  
  function assoc(key, records, same_key) {
    return is_null(records)
      ? undefined
      : same_key(key, head(head(records)))
      ? head(records)
      : assoc(key, tail(records), same_key);
  }
  
  
  function make_table(same_key) {
    const local_table = list("*table");
  
    const get_value = tail;
  
    function is_table(t) {
      return is_pair(t) && head(t) === "*table";
    }
  
    function lookup(keys) {
      function lookup_generic(keys, table) {
        if (is_null(keys)) {
          return table;
        }
        const key_1 = head(keys);
        const key_rest = tail(keys);
        const record = assoc(key_1, tail(table), same_key);
        if (is_undefined(record)) {
          return undefined;
        }
        if (is_null(key_rest)) {
          return get_value(record);
        } else if (is_table(get_value(record))) {
          return lookup_generic(key_rest, get_value(record));
        } else {
          error('invalid key');
        }
      }
      return lookup_generic(keys, local_table);
    }
  
  
    function insert(keys, value) {
      function insert_generic(keys, value, table) {
        const key_1 = head(keys);
        const key_rest = tail(keys);
        const record = assoc(key_1, tail(table), same_key);
        if (is_undefined(record)) {
          if (is_null(key_rest)) {
            set_tail(
              table,
              pair(pair(key_1, value), tail(table)));
          } else {
            const new_subtable = list("*table");
            set_tail(
              table,
              pair(pair(key_1, new_subtable), tail(table))
            );
            insert_generic(key_rest, value, new_subtable);
          }
        } else {
          if (is_null(key_rest)) {
            set_tail(record, value);
          } else {
            if (is_table(get_value(record))) {
              insert_generic(key_rest, value, get_value(record));
            } else {
              const new_subtable = list("*table");
              set_tail(record, new_subtable);
              insert_generic(key_rest, value, new_subtable);
            }
          }
        }
      }
      insert_generic(keys, value, local_table);
    }
  
    function dispatch(m) {
      return m === "lookup"
        ? lookup
        : m === "insert"
        ? insert
        : m === "show"
        ? () => {
          display(local_table);
          return local_table;
        }
        : error(m, "unknown operation -- table");
    }
    return dispatch;
  }
  
  const table = make_table(equal);
  
  const get = table('lookup');
  const put = table('insert');
  const show = table('show');
  
  put(list("a"), 1);
  put(list("b", "c"), 2);
  put(list("d", "e", "f"), 3);
  
  display(get(list("a")));
  display(get(list("b", "c")));
  display(get(list("d", "e", "f")));
  
  put(list("a", "b"), 1);
  display(get(list("a")));
  put(list("b", "c", "d"), 2);
  display(get(list("b", "c")));
  put(list("b"), 1);
  return (display(get(list("b"))));
}
