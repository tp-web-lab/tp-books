// Prerequisites used by this example (explicit local definitions).
function is_null(x) { return x === null; }

function display(x) { console.log(x); return x; }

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

function pair(x,y) { return [x,y]; }

function stream_map(f, s) {
  return is_null(s)
    ? null
    : pair(f(head(s)),
      () => stream_map(f, stream_tail(s)));
}

function average(x, y) {
    return (x + y) / 2;
}

function sqrt_improve(guess, x) {
    return average(guess, x / guess);
}

const max_display = 9;
function display_stream(s) {
    function display_stream_iter(st, n) {
        if (is_null(st)) {
        } else if (n === 0) {
            display('', "...");
        } else {
            display(head(st));
            display_stream_iter(stream_tail(st), n - 1);
        }
    }
    display_stream_iter(s, max_display);
}

function sqrt_stream(x) {
   return pair(1, () => stream_map(guess => sqrt_improve(guess, x),
                                   sqrt_stream(x)));
}
