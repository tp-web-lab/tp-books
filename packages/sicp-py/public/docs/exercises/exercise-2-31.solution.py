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

def _is_llist_shape(xs):
    return xs is None or (is_pair(xs) and _is_llist_shape(xs[1]))

def _print_llist_str(xs):
    if not _is_llist_shape(xs):
        if not is_pair(xs):
            return repr(xs)
        return '[' + _print_llist_str(xs[0]) + ', ' + _print_llist_str(xs[1]) + ']'
    parts = []
    current = xs
    while is_pair(current):
        parts.append(_print_llist_str(current[0]))
        current = current[1]
    return 'llist(' + ', '.join(parts) + ')'

def print_llist(xs):
    print(_print_llist_str(xs))
    return None

def tail(p):
    return p[1]

def run_exercise():
    def map(fun, items):
        return (None if is_none(items)
                else pair(fun(head(items)),
                          map(fun, tail(items))))

    def square(x): return x * x

    # tree_map to be written by student

    def square_tree(tree): return tree_map(square, tree)

    # square_tree to be written by student

    def tree_map(f, tree):
        return map(lambda sub_tree: (None if is_none(sub_tree)
                                     else tree_map(f, sub_tree)
                                     if is_pair(sub_tree)
                                     else f(sub_tree)),
                   tree)

    return print_llist(square_tree(llist(1, llist(2, llist(3, 4), 5), llist(6, 7))))
