# Definitions used below.
def head(p):
    return p[0]

def is_none(x):
    return x is None

def pair(a, b):
    return [a, b]

def tail(p):
    return p[1]

def append(xs, ys):
    elements = []
    while not is_none(xs):
        elements.append(head(xs))
        xs = tail(xs)
    result = ys
    for x in reversed(elements):
        result = pair(x, result)
    return result

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

def run_exercise():
    def map(fun, items):
        return (None if is_none(items)
                else pair(fun(head(items)),
                          map(fun, tail(items))))

    def filter(predicate, sequence):
        return (None if is_none(sequence)
                else pair(head(sequence),
                          filter(predicate, tail(sequence)))
                if predicate(head(sequence))
                else filter(predicate, tail(sequence)))

    def reduce(op, initial, sequence):
        return (initial if is_none(sequence)
                else op(head(sequence),
                        reduce(op, initial, tail(sequence))))

    def enumerate_interval(low, high):
        return (None if low > high
                else pair(low,
                          enumerate_interval(low + 1, high)))

    def flatmap(f, seq):
        return reduce(append, None, map(f, seq))

    def unique_triples(n):
        return flatmap(lambda i: flatmap(lambda j: map(lambda k: llist(i, j, k),
                                                       enumerate_interval(1, j - 1)),
                                         enumerate_interval(1, i - 1)),
                       enumerate_interval(1, n))
    def plus(x, y):
        return x + y
    def triples_that_sum_to(s, n):
        return filter(lambda items: reduce(plus, 0, items) == s,
                      unique_triples(n))

    return triples_that_sum_to(10, 6)
