# Definitions used below.
def error(*args):
    """Abort with the given message (Source Academy ``error``)."""
    raise Exception('Error: ' + ' '.join((str(a) for a in args)))

def head(p):
    return p[0]

def is_none(x):
    return x is None

def pair(a, b):
    return [a, b]

def is_function(x):
    return callable(x)

def is_pair(x):
    return isinstance(x, list) and len(x) == 2

def tail(p):
    return p[1]

def stream_tail(xs):
    if is_pair(xs):
        the_tail = tail(xs)
        if is_function(the_tail):
            return the_tail()
        else:
            error('stream_tail(xs) expects a function as the tail of the argument pair xs, but encountered', the_tail)
    else:
        error('stream_tail(xs) expects a pair as argument xs, but encountered', xs)

def eval_stream(s, n):
    if n < 0:
        error('eval_stream expects a nonnegative count, but encountered', n)
    elements = []
    while n > 0 and (not is_none(s)):
        elements.append(head(s))
        s = stream_tail(s)
        n -= 1
    result = None
    for x in reversed(elements):
        result = pair(x, result)
    return result

def integers_from(n):
    return pair(n, lambda: integers_from(n + 1))

def run_exercise():
    def stream_tail(stream):
        return tail(stream)()

    def memo(fun):
        already_run = False
        result = None
        def memoized():
            nonlocal already_run, result
            if not already_run:
                result = fun()
                already_run = True
                return result
            else:
                return result
        return memoized

    def stream_map_2(f, s1, s2):
        return (None if is_none(s1) or is_none(s2)
                else pair(f(head(s1), head(s2)),
                          lambda: stream_map_2(f, stream_tail(s1), stream_tail(s2))))

    def stream_map_2_optimized(f, s1, s2):
        return (None if is_none(s1) or is_none(s2)
                else pair(f(head(s1), head(s2)),
                          memo(lambda: stream_map_2_optimized(f, stream_tail(s1), stream_tail(s2)))))

    ints1 = integers_from(1)
    ints0 = integers_from(0)
    adds = lambda x, y: x + y

    print(eval_stream(stream_map_2(adds, ints1, ints0), 5))
    return eval_stream(stream_map_2_optimized(adds, ints1, ints0), 5)
