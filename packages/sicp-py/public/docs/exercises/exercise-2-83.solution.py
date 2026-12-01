# Definitions used below.
def head(p):
    return p[0]

def tail(p):
    return p[1]

def apply_in_underlying_python(fun, args_list):
    """Apply ``fun`` to the elements of the linked list ``args_list``."""
    args = []
    while args_list is not None:
        args.append(head(args_list))
        args_list = tail(args_list)
    return fun(*args)

def error(*args):
    """Abort with the given message (Source Academy ``error``)."""
    raise Exception('Error: ' + ' '.join((str(a) for a in args)))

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

import math as _math

math_atan2 = _math.atan2

math_cos = _math.cos

math_sin = _math.sin

math_sqrt = _math.sqrt

def set_tail(p, value):
    p[1] = value

def run_exercise():
    # operation_table, put and get
    # from chapter 3 (section 3.3.3)
    def assoc(key, records):
        return (None
                if is_none(records)
                else head(records)
                if key == head(head(records))
                else assoc(key, tail(records)))
    def make_table():
        local_table = llist('*table*')
        def lookup(key_1, key_2):
            subtable = assoc(key_1, tail(local_table))
            if is_none(subtable):
                return None
            else:
                record = assoc(key_2, tail(subtable))
                if is_none(record):
                    return None
                else:
                    return tail(record)
        def insert(key_1, key_2, value):
            subtable = assoc(key_1, tail(local_table))
            if is_none(subtable):
                set_tail(local_table,
                         pair(llist(key_1, pair(key_2, value)),
                              tail(local_table)))
            else:
                record = assoc(key_2, tail(subtable))
                if is_none(record):
                    set_tail(subtable,
                             pair(pair(key_2, value),
                                  tail(subtable)))
                else:
                    set_tail(record, value)
        def dispatch(m):
            return (lookup
                    if m == 'lookup'
                    else insert
                    if m == 'insert'
                    else 'undefined operation -- table')
        return dispatch
    operation_table = make_table()
    get = operation_table('lookup')
    put = operation_table('insert')

    # In Source, most functions have a fixed number of arguments.
    # (The function llist is the only exception, to this so far.)
    # The function apply_in_underlying_python allows us to
    # apply any given function fun to all elements of the 
    # linked list args, as if they were separate arguments
    def apply(fun, args):
        return apply_in_underlying_python(fun, args)
    def add(x, y):
        return apply_generic('add', llist(x, y))
    def sub(x, y):
        return apply_generic('sub', llist(x, y))
    def mul(x, y):
        return apply_generic('mul', llist(x, y))
    def div(x, y):
        return apply_generic('div', llist(x, y))

    def attach_tag(type_tag, contents):
        return pair(type_tag, contents)
    def type_tag(datum):
        return (head(datum)
                if is_pair(datum)
                else error('bad tagged datum -- type_tag', datum))
    def contents(datum):
        return (tail(datum)
                if is_pair(datum)
                else error('bad tagged datum -- contents', datum))

    def install_python_number_package():
        def tag(x):
            return attach_tag('python_number', x)
        put('add', llist('python_number', 'python_number'),
            lambda x, y: tag(x + y))
        put('sub', llist('python_number', 'python_number'),
            lambda x, y: tag(x - y))
        put('mul', llist('python_number', 'python_number'),
            lambda x, y: tag(x * y))
        put('div', llist('python_number', 'python_number'),
            lambda x, y: tag(x / y))
        put('make', 'python_number',
            lambda x: tag(x))
        return 'done'
    install_python_number_package()

    def make_python_number(n):
        return get('make', 'python_number')(n)

    def gcd(a, b):
        return a if b == 0 else gcd(b, a % b)

    def install_rational_package():
        # internal functions
        def numer(x):
            return head(x)
        def denom(x):
            return tail(x)
        def make_rat(n, d):
            g = gcd(n, d)
            return pair(n // g, d // g)
        def add_rat(x, y):
            return make_rat(numer(x) * denom(y) +
                            numer(y) * denom(x),
                            denom(x) * denom(y))
        def sub_rat(x, y):
            return make_rat(numer(x) * denom(y) -
                            numer(y) * denom(x),
                            denom(x) * denom(y))
        def mul_rat(x, y):
            return make_rat(numer(x) * numer(y),
                            denom(x) * denom(y))
        def div_rat(x, y):
            return make_rat(numer(x) * denom(y),
                            denom(x) * numer(y))
        # interface to rest of the system
        def tag(x):
            return attach_tag('rational', x)
        put('add', llist('rational', 'rational'),
            lambda x, y: tag(add_rat(x, y)))
        put('sub', llist('rational', 'rational'),
            lambda x, y: tag(sub_rat(x, y)))
        put('mul', llist('rational', 'rational'),
            lambda x, y: tag(mul_rat(x, y)))
        put('div', llist('rational', 'rational'),
            lambda x, y: tag(div_rat(x, y)))
        put('make', 'rational',
            lambda n, d: tag(make_rat(n, d)))
    install_rational_package()

    def make_rational(n, d):
        return get('make', 'rational')(n, d)

    # generic selector functions for complex numbers

    def real_part(z):
        return apply_generic('real_part', llist(z))
    def imag_part(z):
        return apply_generic('imag_part', llist(z))
    def magnitude(z):
        return apply_generic('magnitude', llist(z))
    def angle(z):
        return apply_generic('angle', llist(z))
    def square(x):
        return x * x

    def install_rectangular_package():
        def real_part(z): return head(z)
        def imag_part(z): return tail(z)
        def make_from_real_imag(x, y): return pair(x, y)
        def magnitude(z):
            return math_sqrt(square(real_part(z)) +
                       square(imag_part(z)))
        def angle(z):
            return math_atan2(imag_part(z), real_part(z))
        def make_from_mag_ang(r, a):
            return pair(r * math_cos(a), r * math_sin(a))
        # interface to the rest of the system
        def tag(x):
            return attach_tag('rectangular', x)
        put('real_part', llist('rectangular'), real_part)
        put('imag_part', llist('rectangular'), imag_part)
        put('magnitude', llist('rectangular'), magnitude)
        put('angle', llist('rectangular'), angle)
        put('make_from_real_imag', 'rectangular',
            lambda x, y: tag(make_from_real_imag(x, y)))
        put('make_from_mag_ang', 'rectangular',
            lambda r, a: tag(make_from_mag_ang(r, a)))
        return 'done'
    install_rectangular_package()

    def install_polar_package():
        # internal functions
        def magnitude(z): return head(z)
        def angle(z): return tail(z)
        def make_from_mag_ang(r, a): return pair(r, a)
        def real_part(z):
            return magnitude(z) * math_cos(angle(z))
        def imag_part(z):
            return magnitude(z) * math_sin(angle(z))
        def make_from_real_imag(x, y):
            return pair(math_sqrt(square(x) + square(y)),
                        math_atan2(y, x))

        # interface to the rest of the system
        def tag(x): return attach_tag('polar', x)
        put('real_part', llist('polar'), real_part)
        put('imag_part', llist('polar'), imag_part)
        put('magnitude', llist('polar'), magnitude)
        put('angle', llist('polar'), angle)
        put('make_from_real_imag', 'polar',
            lambda x, y: tag(make_from_real_imag(x, y)))
        put('make_from_mag_ang', 'polar',
            lambda r, a: tag(make_from_mag_ang(r, a)))
        return 'done'
    install_polar_package()

    def install_complex_package():
        # imported functions from rectangular and polar packages
        def make_from_real_imag(x, y):
            return get('make_from_real_imag', 'rectangular')(x, y)
        def make_from_mag_ang(r, a):
            return get('make_from_mag_ang', 'polar')(r, a)

        # internal functions
        def add_complex(z1, z2):
            return make_from_real_imag(real_part(z1) +
                                       real_part(z2),
                                       imag_part(z1) +
                                       imag_part(z2))
        def sub_complex(z1, z2):
            return make_from_real_imag(real_part(z1) -
                                       real_part(z2),
                                       imag_part(z1) -
                                       imag_part(z2))
        def mul_complex(z1, z2):
            return make_from_mag_ang(magnitude(z1) *
                                     magnitude(z2),
                                     angle(z1) +
                                     angle(z2))
        def div_complex(z1, z2):
            return make_from_mag_ang(magnitude(z1) /
                                     magnitude(z2),
                                     angle(z1) -
                                     angle(z2))

        # interface to rest of the system
        def tag(z):
            return attach_tag('complex', z)
        put('add', llist('complex', 'complex'),
            lambda z1, z2: tag(add_complex(z1, z2)))
        put('sub', llist('complex', 'complex'),
            lambda z1, z2: tag(sub_complex(z1, z2)))
        put('mul', llist('complex', 'complex'),
            lambda z1, z2: tag(mul_complex(z1, z2)))
        put('div', llist('complex', 'complex'),
            lambda z1, z2: tag(div_complex(z1, z2)))
        put('make_from_real_imag', 'complex',
            lambda x, y: tag(make_from_real_imag(x, y)))
        put('make_from_mag_ang', 'complex',
            lambda r, a: tag(make_from_mag_ang(r, a)))
        return 'done'
    install_complex_package()

    def make_complex_from_real_imag(x, y):
        return get('make_from_real_imag', 'complex')(x, y)
    def make_complex_from_mag_ang(r, a):
        return get('make_from_mag_ang', 'complex')(r, a)

    # coercion support

    coercion_list = None

    def clear_coercion_list():
        nonlocal coercion_list
        coercion_list = None

    def put_coercion(type1, type2, item):
        nonlocal coercion_list
        if is_none(get_coercion(type1, type2)):
            coercion_list = pair(llist(type1, type2, item),
                                 coercion_list)
        else:
            return coercion_list

    def get_coercion(type1, type2):
        def get_type1(list_item):
            return head(list_item)
        def get_type2(list_item):
            return head(tail(list_item))
        def get_item(list_item):
            return head(tail(tail(list_item)))
        def get_coercion_iter(items):
            if is_none(items):
                return None
            else:
                top = head(items)
                return (get_item(top)
                        if type1 == get_type1(top) and
                           type2 == get_type2(top)
                        else get_coercion_iter(tail(items)))
        return get_coercion_iter(coercion_list)

    def length(items):
        return (0 if is_none(items)
                else 1 + length(tail(items)))

    def map(fun, items):
        return (None if is_none(items)
                else pair(fun(head(items)),
                          map(fun, tail(items))))

    def apply_generic(op, args):
        type_tags = map(type_tag, args)
        fun = get(op, type_tags)
        if not is_none(fun):
            return apply(fun, map(contents, args))
        else:
            if length(args) == 2:
                type1 = head(type_tags)
                type2 = head(tail(type_tags))
                a1 = head(args)
                a2 = head(tail(args))
                t1_to_t2 = get_coercion(type1, type2)
                t2_to_t1 = get_coercion(type2, type1)
                return (apply_generic(op, llist(t1_to_t2(a1), a2))
                        if not is_none(t1_to_t2)
                        else apply_generic(op, llist(a1, t2_to_t1(a2)))
                        if not is_none(t2_to_t1)
                        else error('no method for these types',
                                   llist(op, type_tags)))
            else:
                return error('no method for these types',
                             llist(op, type_tags))

    def promote(x):
        return apply_generic('promote', llist(x))

    # add to Python-number package
    put('promote', llist('python_number'),
        lambda x: make_rational(x, 1))
    #### add to rational package
    # put('promote', llist('rational'),
    #     lambda x: make_real(div, numer(x), denom(x)))
    # put('promote', llist('rational'),
    #     lambda x: make_complex_from_real_imag(x, 0))
    #### add to real package
    # put('promote', llist('real'),
    #     lambda x: make_complex_from_real_imag(x, 0))

    a = make_python_number(2)
    b = make_rational(2, 3)
    return promote(a)
