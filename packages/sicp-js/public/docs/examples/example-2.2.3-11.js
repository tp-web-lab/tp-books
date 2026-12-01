// Prerequisites used by this example (explicit local definitions).
function pair(x,y) { return [x,y]; }

function enumerate_interval(low, high) {
    return low > high
           ? null
           : pair(low,
                  enumerate_interval(low + 1, high));
}
