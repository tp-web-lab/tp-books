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

def partial_sums(s, total=0):
    value=total+head(s)
    return pair(value,lambda:partial_sums(stream_tail(s),value))
def euler_transform(s):
    a,b,c=take(s,3)
    denominator=a-2*b+c
    value=c if denominator==0 else c-(c-b)**2/denominator
    return pair(value,lambda:euler_transform(stream_tail(s)))
def accelerated_sequence(transform,s):
    return pair(head(s),lambda:accelerated_sequence(transform,transform(s)))
def run_exercise():
    terms=stream_map(lambda n:(1 if n%2 else -1)/n,integers_starting_from(1))
    sums=partial_sums(terms)
    return [take(sums,6),take(euler_transform(sums),6),take(accelerated_sequence(euler_transform,sums),6)]
