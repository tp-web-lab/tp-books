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

def scale_llist(items, factor):
    return (None if is_none(items)
            else pair(head(items) * factor,
                      scale_llist(tail(items), factor)))
