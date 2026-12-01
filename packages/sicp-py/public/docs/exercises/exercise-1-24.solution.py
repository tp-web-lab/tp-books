# Definitions used below.
import math as _math

math_floor = _math.floor

math_log = _math.log

import random as _random

def random_random():
    """A pseudo-random float in [0, 1)."""
    return _random.random()

def run_exercise():
    from time import perf_counter
    get_time = lambda: perf_counter() * 1000
    def square(x): return x * x

    def is_even(n):
        return n % 2 == 0

    def expmod(base, exp, m):
        return (1 if exp == 0
                else square(expmod(base, exp // 2, m)) % m if is_even(exp)
                else (base * expmod(base, exp - 1, m)) % m)

    def random(n):
        return math_floor(random_random() * n)

    def fermat_test(n):
        def try_it(a):
            return expmod(a, n, n) == a
        return try_it(1 + math_floor(random_random() * (n - 1)))

    def fast_is_prime(n, times):
        return (True if times == 0
                else fast_is_prime(n, times - 1) if fermat_test(n)
                else False)

    def timed_prime_test(n):
        print(n)
        return start_prime_test(n, get_time())
    def start_prime_test(n, start_time):
        return (report_prime(get_time() - start_time)
                if fast_is_prime(n, math_floor(math_log(n)))
                else True)
    def report_prime(elapsed_time):
        print(' *** ')
        print(elapsed_time)

    return timed_prime_test(10007)
