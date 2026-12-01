# Definitions used below.
def is_complex(x):
    return isinstance(x, complex)

def is_float(x):
    return type(x) is float

def is_integer(x):
    return type(x) is int

def is_number(x):
    return is_integer(x) or is_float(x) or is_complex(x)

def number_equal(exp, num):
    return is_number(exp) and exp == num
