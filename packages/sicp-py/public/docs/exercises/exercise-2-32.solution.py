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
    def append(list1, list2):
        return (list2 if is_none(list1)
                else pair(head(list1), append(tail(list1), list2)))

    def map(fun, items):
        return (None if is_none(items)
                else pair(fun(head(items)),
                          map(fun, tail(items))))

    def length(items):
        return (0 if is_none(items)
                else 1 + length(tail(items)))

    def subsets(s):
        if is_none(s):
            return llist(None)
        else:
            rest = subsets(tail(s))
            return append(rest, map(lambda x: pair(head(s), x), rest))

    return subsets(llist(1, 2, 3))
