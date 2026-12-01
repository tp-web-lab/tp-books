# Definitions used below.
def error(*args):
    """Abort with the given message (Source Academy ``error``)."""
    raise Exception('Error: ' + ' '.join((str(a) for a in args)))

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
    def reduce(op, initial, sequence):
        return (initial if is_none(sequence)
                else op(head(sequence),
                        reduce(op, initial, tail(sequence))))

    def is_variable(x): return is_string(x)

    def is_same_variable(v1, v2):
        return is_variable(v1) and is_variable(v2) and v1 == v2

    def is_sum(x):
        return is_pair(x) and head(x) == '+'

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

    def make_product(m1, m2):
        return (0
                if number_equal(m1, 0) or number_equal(m2, 0)
                else m2
                if number_equal(m1, 1)
                else m1
                if number_equal(m2, 1)
                else m1 * m2
                if is_number(m1) and is_number(m2)
                else llist('*', m1, m2))

    def addend(s): return head(tail(s))

    def is_product(x):
        return is_pair(x) and head(x) == '*'

    def multiplier(s): return head(tail(s))

    # change the representation of terms
    # by defining augend and multiplicand

    def deriv(exp, variable):
        return (0
                if is_number(exp)
                else (1 if is_same_variable(exp, variable) else 0)
                if is_variable(exp)
                else make_sum(deriv(addend(exp), variable),
                              deriv(augend(exp), variable))
                if is_sum(exp)
                else make_sum(make_product(multiplier(exp),
                                           deriv(multiplicand(exp), variable)),
                              make_product(deriv(multiplier(exp), variable),
                                           multiplicand(exp)))
                if is_product(exp)
                else error('unknown expression type -- deriv', exp))

    def augend(s):
        return reduce(make_sum, 0, tail(tail(s)))
    def multiplicand(s):
        return reduce(make_product, 1, tail(tail(s)))

    return deriv(llist('*', 'x', 'y', llist('+', 'x', 3)), 'x')
