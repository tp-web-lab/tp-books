# Definitions used below.
def head(p):
    return p[0]

def pair(a, b):
    return [a, b]

def tail(p):
    return p[1]

def make_rat(n, d): return pair(n, d)

def numer(x): return head(x)

def denom(x): return tail(x)

def print_rat(x):
    print(str(numer(x)) + ' / ' + str(denom(x)))

one_half = make_rat(1, 2)
