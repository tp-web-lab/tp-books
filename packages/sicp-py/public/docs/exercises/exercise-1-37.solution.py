def run_exercise():
    # recursive process
    def cont_frac(n, d, k):
        def fraction(i):
            return 0 if i > k else n(i) / (d(i) + fraction(i + 1))
        return fraction(1)

    return cont_frac(lambda i: 1, lambda i: 1, 20)
