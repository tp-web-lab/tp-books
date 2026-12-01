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

def tail(p):
    return p[1]

def stream_tail(stream):
    return tail(stream)()

def stream_filter(pred, stream):
    return (None if is_none(stream)
            else pair(head(stream),
                      lambda: stream_filter(pred, stream_tail(stream)))
                if pred(head(stream))
            else stream_filter(pred, stream_tail(stream)))

def square(x): return x * x

def is_divisible(x, y):
    return x % y == 0

def integers_starting_from(n):
    return pair(n, lambda: integers_starting_from(n + 1))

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

def is_prime(n):
    def iter(ps):
        return (True if square(head(ps)) > n
                else False if is_divisible(n, head(ps))
                else iter(stream_tail(ps)))
    return iter(primes)

primes = pair(2,
              lambda: stream_filter(is_prime,
                                    integers_starting_from(3)))
