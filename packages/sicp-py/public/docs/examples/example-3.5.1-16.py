# Definitions used below.
def head(p):
    return p[0]

def is_none(x):
    return x is None

def pair(a, b):
    return [a, b]

def error(*args):
    """Abort with the given message (Source Academy ``error``)."""
    raise Exception('Error: ' + ' '.join((str(a) for a in args)))

def stream_ref(s, n):
    if n < 0:
        error('stream_ref: index out of bounds')
    while n > 0:
        s = stream_tail(s)
        n -= 1
    return head(s)

def tail(p):
    return p[1]

def stream_tail(stream):
    return tail(stream)()

def stream_map(f, s):
    return (None if is_none(s)
            else pair(f(head(s)),
                      lambda: stream_map(f, stream_tail(s))))

my_stream = pair(4, lambda: pair(5, lambda: None))

my_stream_2 = stream_map(print, my_stream)

stream_ref(my_stream_2, 1)
