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

def tail(p):
    return p[1]

def llist_ref(items, n):
    return (head(items) if n == 0
            else llist_ref(tail(items), n - 1))

squares = llist(1, 4, 9, 16, 25)
