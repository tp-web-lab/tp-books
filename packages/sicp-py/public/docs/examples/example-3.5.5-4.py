# Definitions used below.
def head(p):
    return p[0]

def is_none(x):
    return x is None

import math as _math

math_inf = _math.inf

math_sqrt = _math.sqrt

def pair(a, b):
    return [a, b]

def tail(p):
    return p[1]

def stream_tail(stream):
    return tail(stream)()

def stream_ref(s, n):
    return (head(s) if n == 0
            else stream_ref(stream_tail(s), n - 1))

def stream_map(f, s):
    return (None if is_none(s)
            else pair(f(head(s)),
                      lambda: stream_map(f, stream_tail(s))))

def stream_for_each(fun, s):
    if is_none(s):
        return True
    else:
        fun(head(s))
        return stream_for_each(fun, stream_tail(s))

# A very simple rand_update function computes a number
# from 0 (inclusive) to 200560490131 (a large prime)
# from a value x by multiplying it with a constant a,
# adding a constant b, and then taking the remainder
# of dividing it by the large prime. We used it here
# for illustration only, and do not claim any
# statistical properties.
m = 200560490131
a = 1103515245
b = 12345

def rand_update(x):
    return (a * x + b) % m

random_init = 123456789

random_numbers = pair(random_init,
                      lambda: stream_map(rand_update, random_numbers))

def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)

def map_successive_pairs(f, s):
    return pair(f(head(s), head(stream_tail(s))),
                lambda: map_successive_pairs(
                            f,
                            stream_tail(stream_tail(s))))

dirichlet_stream = map_successive_pairs(lambda r1, r2: gcd(r1, r2) == 1,
                                        random_numbers)

def monte_carlo(experiment_stream, passed, failed):
    def next(passed, failed):
        return pair(passed / (passed + failed),
                    lambda: monte_carlo(stream_tail(experiment_stream),
                                        passed, failed))
    return (next(passed + 1, failed)
            if head(experiment_stream)
            else next(passed, failed + 1))

pi = stream_map(lambda p: math_sqrt(6 / p if p != 0 else math_inf),
                monte_carlo(dirichlet_stream, 0, 0))
