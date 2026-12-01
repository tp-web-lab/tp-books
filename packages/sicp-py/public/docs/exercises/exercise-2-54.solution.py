# Definitions used below.
def head(p):
    return p[0]

def is_function(x):
    return callable(x)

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

def is_pair(x):
    return isinstance(x, list) and len(x) == 2

def is_string(x):
    return isinstance(x, str)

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
    # function equal to be written by student

    def equal(xs, ys):
        return ((is_pair(ys) and
                 equal(head(xs), head(ys)) and
                 equal(tail(xs), tail(ys)))
                if is_pair(xs)
                else is_none(ys)
                if is_none(xs)
                else (is_number(ys) and xs == ys)
                if is_number(xs)
                else (is_string(ys) and xs == ys)
                if is_string(xs)
                else is_none(ys)
                if is_none(xs)
                else
                # we know now that xs is a function
                (is_function(ys) and xs == ys))

    return llist('this', 'is', 'a', 'linked', 'list') == llist('this', 'is', 'a', 'linked', 'list')
