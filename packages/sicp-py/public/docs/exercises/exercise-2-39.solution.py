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
    def reverse(items):
        def reverse_iter(items, result):
            return (result if is_none(items)
                    else reverse_iter(tail(items),
                                      pair(head(items), result)))
        return reverse_iter(items, None)

    return reverse(llist(1, 4, 5, 9, 16, 25))
