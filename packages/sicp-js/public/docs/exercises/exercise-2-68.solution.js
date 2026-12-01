function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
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
  
  function append(xs, ys) {
      return $append(xs, ys, xs => xs);
  }
  
  function $append(xs, ys, cont) {
      return is_null(xs)
             ? cont(ys)
             : $append(tail(xs), ys, zs => cont(pair(head(xs), zs)));
  }
  
  function error(x,message='') { throw new Error(message + ' ' + stringify(x)); }
  
  function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }
  
  function member(v, xs) {
    return is_null(xs)
           ? null
  	 : v === head(xs)
  	 ? xs
  	 : member(v, tail(xs));
  }
  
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
  
  function is_undefined(x) { return x === undefined; }
  
  function is_function(x) { return typeof x === 'function'; }
  
  function make_leaf(symbol, weight) {
      return list("leaf", symbol, weight);
  }
  function is_leaf(object) {
      return head(object) === "leaf";
  }
  function symbol_leaf(x) { return head(tail(x)); }
  
  function weight_leaf(x) { return head(tail(tail(x))); }
  
  function left_branch(tree) { return head(tail(tree)); }
  
  function right_branch(tree) { return head(tail(tail(tree))); }
  
  function symbols(tree) {
      return is_leaf(tree)
             ? list(symbol_leaf(tree))
             : head(tail(tail(tail(tree))));
  }
  function weight(tree) {
      return is_leaf(tree)
             ? weight_leaf(tree)
             : head(tail(tail(tail(tail(tree)))));
  }
  
  function make_code_tree(left, right) {
      return list("code_tree", left, right,
                  append(symbols(left), symbols(right)),
                  weight(left) + weight(right));
  }
  
  function decode(bits, tree) {
      function decode_1(bits, current_branch) {
          if (is_null(bits)) {
              return null;
          } else {
              const next_branch = choose_branch(head(bits),
                                                current_branch);
              return is_leaf(next_branch)
                     ? pair(symbol_leaf(next_branch),
                            decode_1(tail(bits), tree))
                     : decode_1(tail(bits), next_branch);
          }
      }
      return decode_1(bits, tree);
  }
  
  function choose_branch(bit, branch) {
      return bit === 0
             ? left_branch(branch)
             : bit === 1
             ? right_branch(branch)
             : error(bit, "bad bit -- choose_branch");
  }
  
  // encode_symbol function to be written by students
  
  function encode(message, tree) {
      return is_null(message)
             ? null
             : append(encode_symbol(head(message), tree),
                      encode(tail(message), tree));
  }
  
  const sample_tree = make_code_tree(make_leaf("A", 4),
                                     make_code_tree(make_leaf("B", 2),
                                                    make_code_tree(
                                                        make_leaf("D", 1),
                                                        make_leaf("C", 1))));
  const sample_message = list(0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0);
  
  function encode_symbol(symbol, tree) {
      function contains_symbol(symbol, current_tree) {
          return ! is_null(member(symbol, symbols(current_tree)));
      }
      if (is_leaf(tree)) {
          return null;
      } else {
          const left_tree = left_branch(tree);
  	const right_tree = right_branch(tree);
  	return contains_symbol(symbol, left_tree)
                 ? pair(0, encode_symbol(symbol, left_tree))
                 : contains_symbol(symbol, right_tree)
                 ? pair(1, encode_symbol(symbol, right_tree))
                 : error("symbol not found -- encode_symbol");
      }
  }
  return (equal(encode(decode(sample_message, sample_tree),
             sample_tree),
      sample_message));
}
