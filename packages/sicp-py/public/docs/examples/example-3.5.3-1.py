def average(x, y):
    return (x + y) / 2

def sqrt_improve(guess, x):
    return average(guess, x / guess)
