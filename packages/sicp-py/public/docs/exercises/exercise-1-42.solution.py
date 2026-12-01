def run_exercise():
    def inc(n):
        return n + 1

    def square(x): return x * x

    def compose(f, g):
        return lambda x: f(g(x))

    return compose(square, inc)(6)
