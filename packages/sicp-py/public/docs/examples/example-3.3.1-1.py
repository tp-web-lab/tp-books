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

x = llist(llist('a', 'b'), 'c')
y = llist('e', 'f')

z = pair(y, tail(x))
