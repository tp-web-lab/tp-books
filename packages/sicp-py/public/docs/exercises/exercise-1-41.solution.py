def run_exercise():
    def inc(n):
        return n + 1

    def double(f):
        return lambda x: f(f(x))

    return double(double(double))(inc)(5)
