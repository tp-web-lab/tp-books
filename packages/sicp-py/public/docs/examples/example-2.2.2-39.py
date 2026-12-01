# Definitions used below.
def head(p):
    return p[0]

def is_none(x):
    return x is None

def is_pair(x):
    return isinstance(x, list) and len(x) == 2

def pair(a, b):
    return [a, b]

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

def tail(p):
    return p[1]

def map(fun, items):
    return (None if is_none(items)
            else pair(fun(head(items)),
                      map(fun, tail(items))))

def scale_tree(tree, factor):
    return map(lambda sub_tree: (scale_tree(sub_tree, factor)
                                 if is_pair(sub_tree)
                                 else sub_tree * factor),
               tree)
