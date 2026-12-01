def run_exercise():
    def improve(guess, x): return (guess + x / guess) / 2
    def abs(x):
        return x if x >= 0 else - x

    def average(x, y):
        return (x + y) / 2

    def sqrt_iter(guess, x):
        return (guess
                if is_good_enough(guess, x)
                else sqrt_iter(improve(guess, x), x))

    def sqrt(x):
        return sqrt_iter(1, x)

    def square(x): return x * x

    relative_tolerance = 0.0001
    def is_good_enough(guess, x):
        return abs(square(guess) - x) < guess * relative_tolerance

    print(sqrt(0.0001))
    return sqrt(4000000000000)
