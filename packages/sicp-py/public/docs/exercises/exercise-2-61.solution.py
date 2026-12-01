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
    def adjoin_set(x, set):
        return (llist(x)
                if is_none(set)
                else set
                if x == head(set)
                else pair(x, set)
                if x < head(set)
                else pair(head(set),
                          adjoin_set(x, tail(set))))

    return adjoin_set(10, adjoin_set(15, adjoin_set(20, None)))
