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

def tail(p):
    return p[1]

def run_exercise():
    def reduce(op, initial, sequence):
        return (initial if is_none(sequence)
                else op(head(sequence),
                        reduce(op, initial, tail(sequence))))

    def horner_eval(x, coefficient_sequence):
        return reduce(lambda this_coeff, higher_terms:
                      x * higher_terms + this_coeff,
                      0,
                      coefficient_sequence)

    return horner_eval(2, llist(1, 3, 0, 5, 0, 1))
