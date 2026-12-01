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

def is_pair(x):
    return isinstance(x, list) and len(x) == 2

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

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

def square(x): return x * x

def plus(x, y):
    return x + y

def is_odd(n):
    return n % 2 == 1

def enumerate_tree(tree):
    return (None if is_none(tree)
            else llist(tree) if not is_pair(tree)
            else append(enumerate_tree(head(tree)),
                        enumerate_tree(tail(tree))))

def sum_odd_squares(tree):
    return reduce(plus,
                  0,
                  map(square,
                      filter(is_odd,
                             enumerate_tree(tree))))
