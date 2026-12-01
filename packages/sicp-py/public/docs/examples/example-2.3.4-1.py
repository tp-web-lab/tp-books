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

def make_leaf(symbol, weight):
    return llist('leaf', symbol, weight)
def is_leaf(object):
    return head(object) == 'leaf'
def symbol_leaf(x): return head(tail(x))

def weight_leaf(x): return head(tail(tail(x)))

my_leaf = make_leaf('A', 8)
