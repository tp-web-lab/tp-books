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

def tail(p):
    return p[1]

def length(items):
    return (0 if is_none(items)
            else 1 + length(tail(items)))

x = pair(llist(1, 2), llist(3, 4))
