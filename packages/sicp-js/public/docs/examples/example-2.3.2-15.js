// Prerequisites used by this example (explicit local definitions).
function is_number(x) { return typeof x === 'number'; }

function number_equal(exp, num) {
    return is_number(exp) && exp === num;
}
