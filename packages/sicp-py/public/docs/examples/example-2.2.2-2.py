# Definitions used below.
def pair(a, b):
    return [a, b]

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

x = pair(llist(1, 2), llist(3, 4))
