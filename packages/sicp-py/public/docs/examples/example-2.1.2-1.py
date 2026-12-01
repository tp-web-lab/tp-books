# Definitions used below.
def head(p):
    return p[0]

def pair(a, b):
    return [a, b]

def tail(p):
    return p[1]

def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)

def make_rat(n, d):
    return pair(n, d)
def numer(x):
    g = gcd(head(x), tail(x))
    return head(x) // g
def denom(x):
    g = gcd(head(x), tail(x))
    return tail(x) // g

# printing the rational in one line requires some string
# manipulation: str turns a number into a string
# and the operator + can be applied to strings for
# string concatenation
def print_rat(x):
    print(str(numer(x)) + '/' + str(denom(x)))

one_half = make_rat(1, 2)
