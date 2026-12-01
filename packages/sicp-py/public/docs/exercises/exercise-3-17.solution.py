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

def set_tail(p, value):
    p[1] = value

def tail(p):
    return p[1]

def run_exercise():
    # solution provided by GitHub user clean99

    def count_pairs(x):
        counted_pairs = None
        def is_counted_pair(current_counted_pairs, x):
            return (False if is_none(current_counted_pairs)
                    else True if head(current_counted_pairs) is x
                    else is_counted_pair(tail(current_counted_pairs), x))
        def count(x):
            nonlocal counted_pairs
            if not is_pair(x) or is_counted_pair(counted_pairs, x):
                return 0
            else:
                counted_pairs = pair(x, counted_pairs)
                return (count(head(x)) +
                        count(tail(x)) +
                        1)
        return count(x)

    three_list = llist('a', 'b', 'c')
    one = pair('d', 'e')
    two = pair(one, one)
    four_list = pair(two, 'f')
    seven_list = pair(two, two)
    cycle = llist('g', 'h', 'i')
    set_tail(tail(tail(cycle)), cycle)

    # return 3; return 3; return 3
    print(count_pairs(three_list))
    print(count_pairs(four_list))
    print(count_pairs(seven_list))

    # return 3
    return count_pairs(cycle)
