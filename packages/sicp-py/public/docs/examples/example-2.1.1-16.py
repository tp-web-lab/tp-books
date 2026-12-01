# Definitions used below.
def head(p):
    return p[0]

def pair(a, b):
    return [a, b]

def tail(p):
    return p[1]

def numer(x):
    return head(x)
def denom(x):
    return tail(x)

def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)

def make_rat(n, d):
    g = gcd(n, d)
    return pair(n // g, d // g)

def add_rat(x, y):
    return make_rat(numer(x) * denom(y) + numer(y) * denom(x),
                    denom(x) * denom(y))
def sub_rat(x, y):
    return make_rat(numer(x) * denom(y) - numer(y) * denom(x),
                    denom(x) * denom(y))
def mul_rat(x, y):
    return make_rat(numer(x) * numer(y),
                    denom(x) * denom(y))
def div_rat(x, y):
    return make_rat(numer(x) * denom(y),
                    denom(x) * numer(y))
def equal_rat(x, y):
    return numer(x) * denom(y) == numer(y) * denom(x)

one_third = make_rat(1, 3)

def print_rat(x):
    print(str(numer(x)) + ' / ' + str(denom(x)))
