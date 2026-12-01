# Definitions used below.
import math as _math

math_sqrt = _math.sqrt

def run_exercise():
    def make_monitored(f):
        calls = 0
        def monitored(x):
            nonlocal calls
            if x == 'how many calls': return calls
            if x == 'reset count':
                calls = 0
                return None
            calls += 1
            return f(x)
        return monitored
    s = make_monitored(math_sqrt)
    s(100)
    print(s('how many calls'))
    s(5)
    return s('how many calls')
