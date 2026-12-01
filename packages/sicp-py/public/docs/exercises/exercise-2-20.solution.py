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
    def plus_curried(x):
        return lambda y: x + y

    # brooks to be written by the student

    def brooks(f, items):
        return (f if is_none(items)
                else brooks(f(head(items)), tail(items)))

    return brooks(plus_curried, llist(3, 4))
