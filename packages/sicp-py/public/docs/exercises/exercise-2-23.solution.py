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
    # for_each to be given by student

    def for_each(fun, items):
        if is_none(items):
            return None
        else:
            fun(head(items))
            for_each(fun, tail(items))

    return for_each(lambda x: print(x), llist(57, 321, 88))
