def run_exercise():
    def make_accumulator(current):
        def add(arg):
            nonlocal current
            current = current + arg
            return current
        return add

    a = make_accumulator(5)
    a(10)
    return a(10)
