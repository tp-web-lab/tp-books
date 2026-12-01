# Definitions used below.
def pair(a, b):
    return [a, b]

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

x = llist('a', 'b')
z1 = pair(x, x)
