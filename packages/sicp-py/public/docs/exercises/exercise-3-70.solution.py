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

def merge_weighted(a,b,weight):
    if a is None:return b
    if b is None:return a
    if weight(head(a))<=weight(head(b)):
        return pair(head(a),lambda:merge_weighted(stream_tail(a),b,weight))
    return pair(head(b),lambda:merge_weighted(a,stream_tail(b),weight))
def weighted_pairs(s,t,weight):
    return pair((head(s),head(t)),lambda:merge_weighted(stream_map(lambda y:(head(s),y),stream_tail(t)),weighted_pairs(stream_tail(s),stream_tail(t),weight),weight))
def repeated_weights(s,weight,count):
    while s is not None:
        group=[head(s)];w=weight(head(s));s=stream_tail(s)
        while s is not None and weight(head(s))==w:
            group.append(head(s));s=stream_tail(s)
        if len(group)>=count:
            return pair((w,group),lambda remaining=s:repeated_weights(remaining,weight,count))
    return None
def run_exercise():
    first=take(weighted_pairs(integers_starting_from(1),integers_starting_from(1),lambda p:p[0]+p[1]),10)
    def eligible():
        n=1
        while True:
            if all(n%d for d in (2,3,5)):yield n
            n+=1
    second=take(weighted_pairs(stream_from(eligible()),stream_from(eligible()),lambda p:2*p[0]+3*p[1]+5*p[0]*p[1]),10)
    return [first,second]
