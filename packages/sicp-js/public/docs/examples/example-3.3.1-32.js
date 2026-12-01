// Prerequisites used by this example (explicit local definitions).
function error(x,message='') { throw new Error(message + ' ' + stringify(x)); }

function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }

function pair(x, y) {
    function dispatch(m) {
        return m === "head"
               ? x
               : m === "tail"
               ? y
               : error(m, "undefined operation -- pair");
    }
    return dispatch;	      
}

function head(z) { return z("head"); }

function tail(z) { return z("tail"); }

const x = pair(1, 2);
