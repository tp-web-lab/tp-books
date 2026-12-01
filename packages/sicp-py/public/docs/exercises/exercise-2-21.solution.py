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
    def square(x): return x * x

    def square_llist(items):
        return (None if is_none(items)
                else pair(square(head(items)),
                          square_llist(tail(items))))

    return square_llist(llist(1, 2, 3, 4))
