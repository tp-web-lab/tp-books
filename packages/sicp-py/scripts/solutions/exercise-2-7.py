def make_interval(a, b): return [a, b]
def lower_bound(interval): return interval[0]
def upper_bound(interval): return interval[1]
def run_exercise():
    return [(lower_bound(make_interval(a,b)), upper_bound(make_interval(a,b))) for a,b in [(-3,4),(0,0),(2,5)]]
