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

def interleave(a,delayed_b):
    if a is None: return delayed_b()
    return pair(head(a),lambda:interleave(delayed_b(),lambda:stream_tail(a)))
def pairs(s,t):
    return pair((head(s),head(t)),lambda:interleave(stream_map(lambda y:(head(s),y),stream_tail(t)),lambda:interleave(stream_map(lambda x:(x,head(t)),stream_tail(s)),lambda:pairs(stream_tail(s),stream_tail(t)))))
def run_exercise(): return take(pairs(integers_starting_from(1),integers_starting_from(1)),16)
