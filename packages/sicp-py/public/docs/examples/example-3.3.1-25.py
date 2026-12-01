# Definitions used below.
def pair(a, b):
    return [a, b]

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

z2 = pair(llist('a', 'b'), llist('a', 'b'))
