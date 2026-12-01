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
    # A priority queue gives the same increasing-weight order without deep
    # recursive merge chains. The positive weights here are monotone in i,j.
    from heapq import heappush,heappop
    def values():
        left,right=[],[]
        ss,tt=s,t
        def get_left(i):
            nonlocal ss
            while len(left)<=i:
                left.append(head(ss));ss=stream_tail(ss)
            return left[i]
        def get_right(j):
            nonlocal tt
            while len(right)<=j:
                right.append(head(tt));tt=stream_tail(tt)
            return right[j]
        heap=[(weight((get_left(0),get_right(0))),0,0)]
        while heap:
            _,i,j=heappop(heap)
            yield (get_left(i),get_right(j))
            heappush(heap,(weight((get_left(i),get_right(j+1))),i,j+1))
            if i==j:heappush(heap,(weight((get_left(i+1),get_right(j+1))),i+1,j+1))
    return stream_from(values())
def repeated_weights(s,weight,count):
    while s is not None:
        group=[head(s)];w=weight(head(s));s=stream_tail(s)
        while s is not None and weight(head(s))==w:
            group.append(head(s));s=stream_tail(s)
        if len(group)>=count:
            return pair((w,group),lambda remaining=s:repeated_weights(remaining,weight,count))
    return None
def run_exercise():
    weight=lambda p:p[0]**3+p[1]**3
    stream=weighted_pairs(integers_starting_from(1),integers_starting_from(1),weight)
    return take(repeated_weights(stream,weight,2),6)
