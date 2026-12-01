# Definitions used below.
def head(p):
    return p[0]

def is_none(x):
    return x is None

def pair(a, b):
    return [a, b]

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

import math as _math

math_sqrt = _math.sqrt

def tail(p):
    return p[1]

def run_exercise():
    def reduce(op, initial, sequence):
        return (initial if is_none(sequence)
                else op(head(sequence),
                        reduce(op, initial, tail(sequence))))

    def map(f, sequence):
        return reduce(lambda x, y: pair(f(x), y),
                      None,
                      sequence)
    def append(seq1, seq2):
        return reduce(pair, seq2, seq1)
    def length(sequence):
        return reduce(lambda x, y: y + 1,
                      0,
                      sequence)

    return map(math_sqrt, llist(1, 2, 3, 4))
