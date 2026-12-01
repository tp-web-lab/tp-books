// Prerequisites used by this example (explicit local definitions).
const math_exp = Math.exp;

const math_log = Math.log;

function square(x) {
    return math_exp(double(math_log(x)));
}
function double(x) {
    return x + x;
}
