# Definitions used below.
def head(p):
    return p[0]

def is_none(x):
    return x is None

def is_complex(x):
    return isinstance(x, complex)

def is_float(x):
    return type(x) is float

def is_integer(x):
    return type(x) is int

def is_number(x):
    return is_integer(x) or is_float(x) or is_complex(x)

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
    def make_mobile(left, right):
        return llist(left, right)

    def length(items):
        return (0 if is_none(items)
                else 1 + length(tail(items)))

    def make_branch(length, structure):
        return llist(length, structure)

    def left_branch(m):
        return head(m)
    def right_branch(m):
        return head(tail(m))
    def branch_length(b):
        return head(b)
    def branch_structure(b):
        return head(tail(b))

    def is_weight(x):
        return is_number(x)
    def total_weight(x):
        return (x if is_weight(x)
                else total_weight(branch_structure(
                                    left_branch(x))) +
                     total_weight(branch_structure(
                                    right_branch(x))))

    m = make_mobile(
                  make_branch(10,
                      make_mobile(make_branch(10, 2), 
                          make_branch(4, 5))), 
                  make_branch(10, 23))      
    return total_weight(m)
