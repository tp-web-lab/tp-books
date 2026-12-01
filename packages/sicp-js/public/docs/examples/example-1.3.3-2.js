function abs(x) {
    return x >= 0 ? x : - x;
}

function close_enough(x, y) {
    return abs(x - y) < 0.001;
}
