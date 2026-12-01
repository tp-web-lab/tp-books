def run_exercise():
    v = -0.5

    def f(x):
        nonlocal v
        v = x + v
        return v

    # try these separately
    print(f(0) + f(1))  # returns 0
    return f(1) + f(0)
