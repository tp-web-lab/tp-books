# Definitions used below.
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

def number_equal(exp, num):
    return is_number(exp) and exp == num

def make_sum(a1, a2):
    return (a2
            if number_equal(a1, 0)
            else a1
            if number_equal(a2, 0)
            else a1 + a2
            if is_number(a1) and is_number(a2)
            else llist('+', a1, a2))
