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
