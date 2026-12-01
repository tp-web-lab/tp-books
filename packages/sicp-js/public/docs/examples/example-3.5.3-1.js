function average(x, y) {
    return (x + y) / 2;
}

function sqrt_improve(guess, x) {
    return average(guess, x / guess);
}
