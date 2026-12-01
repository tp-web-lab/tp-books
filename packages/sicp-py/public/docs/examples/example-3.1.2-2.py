# Definitions used below.
import math as _math

math_sqrt = _math.sqrt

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

def make_rand():
    x = random_init
    def rand():
        nonlocal x
        x = rand_update(x)
        return x
    return rand

rand = make_rand()

def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)

def estimate_pi(trials):
    return math_sqrt(6 / monte_carlo(trials, dirichlet_test))

def dirichlet_test():
    return gcd(rand(), rand()) == 1

def monte_carlo(trials, experiment):
    passed = 0
    for _ in range(trials):
        if experiment():
            passed += 1
    return passed / trials
