# Definitions used below.
def is_none(x):
    return x is None

def pair(a, b):
    return [a, b]

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

def is_pair(x):
    return isinstance(x, list) and len(x) == 2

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
    # last_pair to be given by student

    def last_pair(items):
        return (items if is_none(tail(items))
                else last_pair(tail(items)))

    return print_llist(last_pair(llist(23, 72, 149, 34)))
