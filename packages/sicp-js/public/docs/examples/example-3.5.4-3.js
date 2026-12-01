// Prerequisites used by this example (explicit local definitions).
function is_null(x) { return x === null; }

function error(x,message='') { throw new Error(message + ' ' + stringify(x)); }

function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }

function pair(x,y) { return [x,y]; }

function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }

function is_pair(x) { return Array.isArray(x) && x.length === 2; }

function length(xs) {
  return $length(xs, 0);
}

function $length(xs, acc) {
    return is_null(xs) ? acc : $length(tail(xs), acc + 1);
}

function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }

function stream_tail(s) { return tail(s)(); }

function stream_map(f, s) {
  return is_null(s)
    ? null
    : pair(f(head(s)),
      () => stream_map(f, stream_tail(s)));
}

function stream_ref(s, n) {
  return n === 0
    ? head(s)
    : stream_ref(stream_tail(s), n - 1);
}

const math_round = Math.round;

function memo(fun) {	    
    let already_run = false;
    let result = undefined;
    return () => {
               if (!already_run) {
                   result = fun();
                   already_run = true;
                   return result;
               } else {
                   return result;
               }
           };
}

function stream_map_2(f, s1, s2) {
    return is_null(s1) && is_null(s2)
           ? null
           : is_null(s1) || is_null(s2)
           ? error(null, "unexpected argument -- stream_map_2")
           : pair(f(head(s1), head(s2)),
                  memo(() => stream_map_2(f, stream_tail(s1),
                                          stream_tail(s2))));
}

function add_streams(s1, s2) {
    return stream_map_2((x1, x2) => x1 + x2, s1, s2);
}

function scale_stream(stream, factor) {
    return stream_map(x => x * factor,
                      stream);
}

function integral(delayed_integrand, initial_value, dt) {
    const integ =
        pair(initial_value,
             () => {
                 const integrand = delayed_integrand();
                 return add_streams(scale_stream(integrand, dt), 
                                    integ);
             });
    return integ;
}

function numbers_starting_from(t, dt) {
    return pair(t,
                () => numbers_starting_from(t + dt, dt)
               );
}
const dt = 0.01;	
const linear = numbers_starting_from(0, dt);	       
const linear_integral = integral(() => linear, 0, dt);
// computing integral from 0 to 3 of f(x) = x
// (the integral is g(x) = 0.5 x^2, and therefore
// the result is near 0.5 * 3^2 = 4.5)
