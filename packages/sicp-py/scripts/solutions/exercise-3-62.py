# Streams are pairs whose delayed tail is memoized.
def pair(value, delayed):
    cached = []
    def force():
        if not cached: cached.append(delayed())
        return cached[0]
    return [value, force]
def head(s): return s[0]
def stream_tail(s): return s[1]()
def stream_from(values):
    iterator = iter(values)
    def next_item():
        try: value = next(iterator)
        except StopIteration: return None
        return pair(value, next_item)
    return next_item()
def take(s, count):
    result = []
    while s is not None and len(result) < count:
        result.append(head(s))
        if len(result) < count: s = stream_tail(s)
    return result
def integers_starting_from(n): return pair(n, lambda: integers_starting_from(n+1))
def stream_map(f, *streams):
    if any(s is None for s in streams): return None
    return pair(f(*(head(s) for s in streams)), lambda: stream_map(f, *(stream_tail(s) for s in streams)))
def add_streams(a,b): return stream_map(lambda x,y:x+y,a,b)
def scale_stream(s,k): return stream_map(lambda x:k*x,s)
def stream_ref(s,n):
    for _ in range(n): s=stream_tail(s)
    return head(s)
def integral(delayed, initial, dt):
    def rest():
        s=delayed()
        return None if s is None else integral(lambda:stream_tail(s),initial+dt*head(s),dt)
    return pair(initial,rest)

def mul_series(a,b):
    return pair(head(a)*head(b),lambda:add_streams(scale_stream(stream_tail(b),head(a)),mul_series(stream_tail(a),b)))
def invert_unit_series(s):
    if head(s)!=1: raise ValueError('Constant term must be one')
    inverse=pair(1,lambda:scale_stream(mul_series(stream_tail(s),inverse),-1))
    return inverse
def div_series(a,b):
    if head(b)==0: raise ValueError('Zero constant term')
    return scale_stream(mul_series(a,invert_unit_series(scale_stream(b,1/head(b)))),1/head(b))
def trig_series(kind):
    from fractions import Fraction
    from math import factorial
    def terms():
        n=0
        while True:
            value=Fraction(0)
            if n%2==(1 if kind=='sin' else 0): value=Fraction((-1)**(n//2),factorial(n))
            yield value
            n+=1
    return stream_from(terms())
def floats(s,n): return [float(x) for x in take(s,n)]
def run_exercise():
    tangent=floats(div_series(trig_series('sin'),trig_series('cos')),8)
    try: div_series(trig_series('cos'),trig_series('sin'))
    except ValueError: rejected=True
    else: rejected=False
    return [tangent,rejected]
