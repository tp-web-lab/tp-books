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

def estimate_integral(predicate,x1,x2,y1,y2,seed=2026):
    from random import Random
    rng=Random(seed)
    def estimates():
        successes=0
        trials=0
        while True:
            trials+=1
            if predicate(rng.uniform(x1,x2),rng.uniform(y1,y2)):successes+=1
            yield (x2-x1)*(y2-y1)*successes/trials
    return stream_from(estimates())
def run_exercise():
    estimates=estimate_integral(lambda x,y:x*x+y*y<=1,-1,1,-1,1)
    results=[]
    for n in range(1,10001):
        if n in (100,1000,10000):results.append(head(estimates))
        if n<10000:estimates=stream_tail(estimates)
    return results
