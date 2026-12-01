function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function is_string(x) { return typeof x === 'string'; }
  
  function is_number(x) { return typeof x === 'number'; }
  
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
  
  function is_boolean(x) { return typeof x === 'boolean'; }
  
  function is_undefined(x) { return x === undefined; }
  
  function is_function(x) { return typeof x === 'function'; }
  
  function set_tail(p,x) { p[1]=x; }
  
  function error(x,message='') { throw new Error(message + ' ' + stringify(x)); }
  
  function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }
  
  function is_variable(x) { return is_string(x); }
  
  function is_same_variable(v1, v2) {
      return is_variable(v1) && is_variable(v2) && v1 === v2;
  }
  
  function deriv(exp, variable) {
      return is_number(exp)
             ? 0
             : is_variable(exp)
             ? is_same_variable(exp, variable) ? 1 : 0
             : get("deriv", operator(exp))(operands(exp), variable);
  }
  function operator(exp) { return head(exp); }
  
  function operands(exp) { return tail(exp); }
  
  function make_sum(a1, a2) {
      return list("+", a1, a2);
  }
              
  function make_product(m1, m2) {
      return list("*", m1, m2);
  }
              
  function addend(operands) {
      return head(operands);
  }
              
  function augend(operands) {
      return head(tail(operands));
  }
              
  function multiplier(operands) {
      return head(operands);
  }
              
  function multiplicand(operands) {
      return head(tail(operands));
  }
  
  function make_exponentiation(base, exp) {
      return list("**", base, exp);
  }
  function base(operands) {
      return head(operands);
  }
  function exponent(operands) {
      return head(tail(operands));
  }
  
  // operation_table, put and get
  // from chapter 3 (section 3.3.3)
  
  function assoc(key, records) {
      return is_null(records)
             ? undefined
             : equal(key, head(head(records)))
             ? head(records)
             : assoc(key, tail(records));
  }
  
  function make_table() {
      const local_table = list("*table*");
      function lookup(key_1, key_2) {
          const subtable = assoc(key_1, tail(local_table));
          if (is_undefined(subtable)) {
              return undefined;
          } else {
              const record = assoc(key_2, tail(subtable));
              return is_undefined(record)
                     ? undefined
                     : tail(record);
          }
      }
      function insert(key_1, key_2, value) {
          const subtable = assoc(key_1, tail(local_table));
          if (is_undefined(subtable)) {
              set_tail(local_table,
                       pair(list(key_1, pair(key_2, value)),
                            tail(local_table)));
          } else {
              const record = assoc(key_2, tail(subtable));
              if (is_undefined(record)) {
                  set_tail(subtable,
                           pair(pair(key_2, value), tail(subtable)));
              } else {
                  set_tail(record, value);
              }
          }
      }
      function dispatch(m) {
          return m === "lookup"
                 ? lookup
                 : m === "insert"
                 ? insert
                 : error(m, "unknown operation -- table");
      }
      return dispatch;
  }
  
  const operation_table = make_table();
  const get = operation_table("lookup");
  const put = operation_table("insert");
  
  function deriv_exponentiation(operands, variable) {		
      const bas = base(operands);
      const exp = exponent(operands);
      return make_product(exp,
                 make_product(make_exponentiation(bas, make_sum(exp, -1)),
  	                    deriv(bas, variable)));
  }
  function install_exponentiation_extension() {
      put("deriv", "**", deriv_exponentiation);
      return "done";
  }
  install_exponentiation_extension();
  return (deriv(list("**", "x", 4), "x"));
}
