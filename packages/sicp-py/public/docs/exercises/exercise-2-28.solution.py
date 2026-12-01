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
    def append(list1, list2):
        return (list2 if is_none(list1)
                else pair(head(list1), append(tail(list1), list2)))

    x = llist(llist(1, 2), llist(3, 4))

    def length(items):
        return (0 if is_none(items)
                else 1 + length(tail(items)))

    # fringe to be written by student

    def fringe(x):
        return (None if is_none(x)
                else append(fringe(head(x)), fringe(tail(x)))
                if is_pair(x)
                else llist(x))

    return print_llist(fringe(llist(x, x)))
