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

def run_exercise():
    def stream_tail(stream):
        return tail(stream)()

    def stream_ref(s, n):
        return (head(s) if n == 0
                else stream_ref(stream_tail(s), n - 1))

    def stream_map(f, s):
        return (None if is_none(s)
                else pair(f(head(s)),
                          lambda: stream_map(f, stream_tail(s))))

    def stream_for_each(fun, s):
        if is_none(s):
            return True
        else:
            fun(head(s))
            return stream_for_each(fun, stream_tail(s))

    def scale_stream(stream, factor):
        return stream_map(lambda x: x * factor,
                          stream)

    def merge(s1, s2):
        if is_none(s1):
            return s2
        elif is_none(s2):
            return s1
        else:
            s1head = head(s1)
            s2head = head(s2)
            return (pair(s1head, lambda: merge(stream_tail(s1), s2))
                        if s1head < s2head
                    else pair(s2head, lambda: merge(s1, stream_tail(s2)))
                        if s1head > s2head
                    else pair(s1head, lambda: merge(stream_tail(s1), stream_tail(s2))))

    def integers_starting_from(n):
        return pair(n, lambda: integers_starting_from(n + 1))

    S = pair(1, lambda: merge(scale_stream(S, 2),
                              merge(scale_stream(S, 3),
                                    scale_stream(S, 5))))

    return eval_stream(S, 50)
