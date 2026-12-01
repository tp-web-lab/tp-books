# Definitions used below.
def head(p):
    return p[0]

def is_none(x):
    return x is None

def pair(a, b):
    return [a, b]

def tail(p):
    return p[1]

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

max_display = 9
def print_stream(s):
    def print_stream_iter(st, n):
        if is_none(st):
            pass
        elif n == 0:
            print('', '...')
        else:
            print(head(st))
            print_stream_iter(stream_tail(st), n - 1)
    print_stream_iter(s, max_display)

def stream_filter(pred, stream):
    return (None if is_none(stream)
            else pair(head(stream),
                      lambda: stream_filter(pred, stream_tail(stream)))
                if pred(head(stream))
            else stream_filter(pred, stream_tail(stream)))

my_stream = pair(5, lambda: pair(6, lambda: pair(7, lambda: None)))
my_filtered_stream = stream_filter(lambda x: x % 2 == 0, my_stream)
