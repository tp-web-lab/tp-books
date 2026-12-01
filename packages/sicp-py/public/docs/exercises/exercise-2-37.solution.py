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
    def map(fun, items):
        return (None if is_none(items)
                else pair(fun(head(items)),
                          map(fun, tail(items))))

    def reduce(op, initial, sequence):
        return (initial if is_none(sequence)
                else op(head(sequence),
                        reduce(op, initial, tail(sequence))))

    def reduce_n(op, init, seqs):
        return (None if is_none(head(seqs))
                else pair(reduce(op, init, map(lambda x: head(x), seqs)),
                          reduce_n(op, init, map(lambda x: tail(x), seqs))))

    def plus(x, y):
        return x + y

    def times(x, y):
        return x * y

    def dot_product(v, w):
        return reduce(plus, 0, reduce_n(times, 1, llist(v, w)))

    def matrix_times_vector(m, v):
        return map(lambda row: dot_product(row, v), m)
    def transpose(mat):
        return reduce_n(pair, None, mat)
    def matrix_times_matrix(n, m):
        cols = transpose(m)
        return map(lambda x: map(lambda y: dot_product(x, y), cols), n)

    v = llist(10, 20, 30)
    m1 = llist(llist(1, 2, 3), llist(3, 5, 1), llist(1, 1, 1))
    m2 = llist(llist(1, 2, 3), llist(4, 5, 6), llist(7, 8, 9))

    return matrix_times_vector(m1, v)
