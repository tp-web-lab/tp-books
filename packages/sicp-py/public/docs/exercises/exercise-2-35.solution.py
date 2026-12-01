# Definitions used below.
def head(p):
    return p[0]

def is_none(x):
    return x is None

def is_pair(x):
    return isinstance(x, list) and len(x) == 2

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
    def map(fun, items):
        return (None if is_none(items)
                else pair(fun(head(items)),
                          map(fun, tail(items))))

    def reduce(op, initial, sequence):
        return (initial if is_none(sequence)
                else op(head(sequence),
                        reduce(op, initial, tail(sequence))))

    def count_leaves(t):
        return reduce(lambda leaves, total: leaves + total,
                      0,
                      map(lambda sub_tree: (count_leaves(sub_tree)
                                            if is_pair(sub_tree)
                                            else 1),
                          t))

    return count_leaves(pair(llist(1, 2), llist(3, 4)))
