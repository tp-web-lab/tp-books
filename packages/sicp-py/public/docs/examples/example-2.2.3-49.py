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

def reverse(xs):
    reversed_acc = None
    while not is_none(xs):
        reversed_acc = pair(head(xs), reversed_acc)
        xs = tail(xs)
    return reversed_acc

def filter(pred, xs):
    acc = None
    while not is_none(xs):
        if pred(head(xs)):
            acc = pair(head(xs), acc)
        xs = tail(xs)
    return reverse(acc)

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

def reduce(f, initial, xs):
    elements = []
    while not is_none(xs):
        elements.append(head(xs))
        xs = tail(xs)
    result = initial
    for x in reversed(elements):
        result = f(x, result)
    return result

def remove(item, sequence):
    return filter(lambda x: x != item,
                  sequence)

def map(fun, items):
    return (None if is_none(items)
            else pair(fun(head(items)),
                      map(fun, tail(items))))

def flatmap(f, seq):
    return reduce(append, None, map(f, seq))

def permutations(s):
    return (llist(None)       # sequence containing empty set
            if is_none(s)     # empty set?
            else flatmap(lambda x: map(lambda p: pair(x, p),
                                       permutations(remove(x, s))),
                         s))
