def run_exercise():
    def compose(f, g):
        return lambda x: f(g(x))

    def square(x): return x * x

    def repeated(f, n):
        return (lambda x: x) if n == 0 else compose(f, repeated(f, n - 1))

    return repeated(square, 2)(5)
