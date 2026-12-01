// Prerequisites used by this example (explicit local definitions).
function stream_map(f, s) {
  return is_null(s)
    ? null
    : pair(f(head(s)),
      () => stream_map(f, stream_tail(s)));
}

function is_null(x) { return x === null; }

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

function eval_stream(s, n) {
    function es(s, n) {
        return n === 1 
               ? list(head(s))
               : pair(head(s), 
                      es(stream_tail(s), n - 1));
    }
    return n === 0 
           ? null
           : es(s, n);
}

function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }

function scale_stream(stream, factor) {
    return stream_map(x => x * factor,
                      stream);
}

const twos = pair(2, () => twos);
const sixes = scale_stream(twos, 3);
