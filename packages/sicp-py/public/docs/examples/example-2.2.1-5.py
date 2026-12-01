# Definitions used below.
def pair(a, b):
    return [a, b]

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

def tail(p):
    return p[1]

one_through_four = llist(1, 2, 3, 4)
