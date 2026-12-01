# Definitions used below.
def error(*args):
    """Abort with the given message (Source Academy ``error``)."""
    raise Exception('Error: ' + ' '.join((str(a) for a in args)))

def head(p):
    return p[0]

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
    def is_variable(x): return is_string(x)

    def is_same_variable(v1, v2):
        return is_variable(v1) and is_variable(v2) and v1 == v2

    def is_sum(x):
        return is_pair(x) and head(x) == '+'

    def make_sum(a1, a2): return llist('+', a1, a2)

    def make_product(m1, m2): return llist('*', m1, m2)

    def addend(s): return head(tail(s))

    def augend(s): return head(tail(tail(s)))

    def is_product(x):
        return is_pair(x) and head(x) == '*'

    def multiplier(s): return head(tail(s))

    def multiplicand(s): return head(tail(tail(s)))

    def number_equal(exp, num):
        return is_number(exp) and exp == num

    def base(e):
        return head(tail(e))
    def exponent(e):
        return head(tail(tail(e)))
    def make_exp(base, exp):
        return (1
                if number_equal(exp, 0)
                else base
                if number_equal(exp, 1)
                else llist('**', base, exp))
    def is_exp(x):
        return is_pair(x) and head(x) == '**'
    def deriv(exp, variable):
        return (0
                if is_number(exp)
                else (1 if is_same_variable(exp, variable) else 0)
                if is_variable(exp)
                else make_sum(deriv(addend(exp), variable),
                              deriv(augend(exp), variable))
                if is_sum(exp)
                else make_sum(make_product(multiplier(exp),
                                           deriv(multiplicand(exp), 
                                                 variable)),
    		          make_product(deriv(multiplier(exp),
                                                 variable),
                                           multiplicand(exp)))
                if is_product(exp)
                else make_product(make_product(exponent(exp),
                                               make_exp(base(exp),
                                                        exponent(exp) - 1)),
                                  deriv(base(exp), variable))
                if is_exp(exp)
                else error('unknown expression type -- deriv', exp))

    return deriv(llist('**', 'x', 4), 'x')
