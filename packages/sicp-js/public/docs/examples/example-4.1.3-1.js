// Prerequisites used by this example (explicit local definitions).
function is_boolean(x) { return typeof x === 'boolean'; }

function error(x,message='') { throw new Error(message + ' ' + stringify(x)); }

function stringify(x) { return typeof x === 'string' ? x : JSON.stringify(x); }

function is_truthy(x) {
    return is_boolean(x) 
           ? x
           : error(x, "boolean expected, received");
}
function is_falsy(x) { return ! is_truthy(x); }
