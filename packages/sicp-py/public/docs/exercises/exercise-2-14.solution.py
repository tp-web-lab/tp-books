def mul_interval(x, y):
    products = [a*b for a in x for b in y]
    return (min(products), max(products))
def div_interval(x, y):
    if y[0] <= 0 <= y[1]: raise ValueError('Interval contains zero')
    return mul_interval(x, (1/y[1], 1/y[0]))
def center_percent(x):
    center = (x[0]+x[1])/2
    return (center, 100*(x[1]-x[0])/(2*abs(center)))
def run_exercise():
    a, b = (99,101), (198,202)
    return [center_percent(div_interval(a,a)), center_percent(div_interval(a,b))]
