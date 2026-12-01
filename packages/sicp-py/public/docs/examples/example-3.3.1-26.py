# Definitions used below.
def head(p):
    return p[0]

def pair(a, b):
    return [a, b]

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

def set_head(p, value):
    p[0] = value

def set_to_wow(x):
    set_head(head(x), 'wow')
    return x

z2 = pair(llist('a', 'b'), llist('a', 'b'))
