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

def triples(s,t,u):
    def values():
        a,b,c=[],[],[]
        ss,tt,uu=s,t,u
        while uu is not None:
            c.append(head(uu));uu=stream_tail(uu)
            if ss is not None: a.append(head(ss));ss=stream_tail(ss)
            if tt is not None: b.append(head(tt));tt=stream_tail(tt)
            k=len(c)-1
            for j in range(min(k+1,len(b))):
                for i in range(min(j+1,len(a))): yield (a[i],b[j],c[k])
    return stream_from(values())
def pythagorean(s):
    while True:
        a,b,c=head(s)
        if a*a+b*b==c*c: return pair((a,b,c),lambda:pythagorean(stream_tail(s)))
        s=stream_tail(s)
def run_exercise():
    return take(pythagorean(triples(integers_starting_from(1),integers_starting_from(1),integers_starting_from(1))),5)
