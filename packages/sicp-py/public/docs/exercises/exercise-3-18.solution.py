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

def set_tail(p, value):
    p[1] = value

def tail(p):
    return p[1]

def run_exercise():
    # solution provided by GitHub user clean99

    def contains_cycle(x):
        counted_pairs = None
        def is_counted_pair(counted_pairs, x):
            return (False if is_none(counted_pairs)
                    else True if head(counted_pairs) is x
                    else is_counted_pair(tail(counted_pairs), x))
        def detect_cycle(x):
            nonlocal counted_pairs
            if is_none(x):
                return False
            elif is_counted_pair(counted_pairs, x):
                return True
            else:
                counted_pairs = pair(x, counted_pairs)
                return detect_cycle(tail(x))
        return detect_cycle(x)

    three_list = llist('a', 'b', 'c')
    cycle = llist('g', 'h', 'i')
    set_tail(tail(tail(cycle)), cycle)

    # displays False
    print(contains_cycle(three_list))

    # displays True
    return contains_cycle(cycle)
