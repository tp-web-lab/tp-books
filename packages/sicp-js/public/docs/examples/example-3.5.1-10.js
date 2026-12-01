// Prerequisites used by this example (explicit local definitions).
function tail(p) { if (!is_pair(p)) throw new Error('tail expects a pair'); return p[1]; }

function is_pair(x) { return Array.isArray(x) && x.length === 2; }

function length(xs) {
  return $length(xs, 0);
}

function $length(xs, acc) {
    return is_null(xs) ? acc : $length(tail(xs), acc + 1);
}

function is_null(x) { return x === null; }

function display(x) { console.log(x); return x; }

function head(p) { if (!is_pair(p)) throw new Error('head expects a pair'); return p[0]; }

function pair(x,y) { return [x,y]; }

function stream_tail(stream) {
    return tail(stream)();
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

function stream_filter(pred, stream) {
    return is_null(stream)
           ? null
           : pred(head(stream))
           ? pair(head(stream),
                  () => stream_filter(pred, stream_tail(stream)))
           : stream_filter(pred, stream_tail(stream));
}

const my_stream = pair(5, () => pair(6, () => pair(7, () => null)));
const my_filtered_stream =
    stream_filter(x => x % 2 === 0, my_stream);
