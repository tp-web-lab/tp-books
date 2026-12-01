def cube(x):
    return x * x * x

def sum(term, a, next, b):
    total = 0
    while a <= b:
        total += term(a)
        a = next(a)
    return total

def integral(f, a, b, dx):
    def add_dx(x):
        return x + dx
    return sum(f, a + dx / 2, add_dx, b) * dx
