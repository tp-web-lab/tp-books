from fractions import Fraction
from math import gcd,lcm
class Polynomial:
    def __init__(self,variable,terms):
        self.variable=variable
        self.terms={int(order):value for order,value in terms.items() if not is_zero(value)}
    def __repr__(self):return repr(snapshot(self))
def is_zero(x):return not x.terms if isinstance(x,Polynomial) else x==0
def as_poly(x,var):return x if isinstance(x,Polynomial) and x.variable==var else Polynomial(var,{0:x})
def common_variable(a,b):return min(x.variable for x in (a,b) if isinstance(x,Polynomial))
def add(a,b):
    if not isinstance(a,Polynomial) and not isinstance(b,Polynomial):return a+b
    var=common_variable(a,b);a,b=as_poly(a,var),as_poly(b,var)
    return Polynomial(var,{n:add(a.terms.get(n,0),b.terms.get(n,0)) for n in a.terms.keys()|b.terms.keys()})
def neg(a):return Polynomial(a.variable,{n:neg(c) for n,c in a.terms.items()}) if isinstance(a,Polynomial) else -a
def sub(a,b):return add(a,neg(b))
def mul(a,b):
    if not isinstance(a,Polynomial) and not isinstance(b,Polynomial):return a*b
    var=common_variable(a,b);a,b=as_poly(a,var),as_poly(b,var);terms={}
    for i,x in a.terms.items():
        for j,y in b.terms.items():terms[i+j]=add(terms.get(i+j,0),mul(x,y))
    return Polynomial(var,terms)
def div_terms(a,b):
    a={n:Fraction(c) for n,c in a.items() if c};b={n:Fraction(c) for n,c in b.items() if c}
    if not b:raise ZeroDivisionError('Zero polynomial')
    q={};degree=max(b)
    while a and max(a)>=degree:
        n=max(a)-degree;c=a[max(a)]/b[degree];q[n]=q.get(n,0)+c
        for k,v in b.items():
            a[k+n]=a.get(k+n,0)-c*v
            if not a[k+n]:del a[k+n]
    return q,a
def remainder_terms(a,b):return div_terms(a,b)[1]
def primitive(terms):
    if not terms:return {}
    denominator=lcm(*(Fraction(x).denominator for x in terms.values()))
    integers={k:int(Fraction(v)*denominator) for k,v in terms.items()}
    factor=gcd(*integers.values())
    if integers[max(integers)]<0:factor=-factor
    return {k:v//factor for k,v in integers.items()}
def gcd_terms(a,b):
    while b:a,b=b,remainder_terms(a,b)
    return primitive(a)
def pseudoremainder_terms(a,b):
    if not b:raise ZeroDivisionError('Zero polynomial')
    if not a or max(a)<max(b):return a.copy()
    factor=b[max(b)]**(1+max(a)-max(b))
    return remainder_terms({n:c*factor for n,c in a.items()},b)
def pseudo_gcd(a,b):
    while b:a,b=b,primitive(pseudoremainder_terms(a,b))
    return primitive(a)
def gcd_poly(a,b):
    if a.variable!=b.variable:raise ValueError('Different polynomial variables')
    return Polynomial(a.variable,gcd_terms(a.terms,b.terms))
def greatest_common_divisor(a,b):return gcd_poly(a,b) if isinstance(a,Polynomial) else gcd(a,b)
def dense_to_sparse(coefficients):return {len(coefficients)-i-1:c for i,c in enumerate(coefficients) if c}
def sparse_to_dense(terms):return [terms.get(i,0) for i in range(max(terms,default=-1),-1,-1)]
def snapshot(x):
    if isinstance(x,Polynomial):return (x.variable,[(n,snapshot(v)) for n,v in sorted(x.terms.items(),reverse=True)])
    if isinstance(x,Fraction):return x.numerator if x.denominator==1 else (x.numerator,x.denominator)
    if isinstance(x,(list,tuple)):return [snapshot(v) for v in x]
    return x
class Rational:
    def __init__(self,n,d,reduce=False):
        if is_zero(d):raise ZeroDivisionError('Zero denominator')
        if reduce and isinstance(n,Polynomial):
            if n.variable!=d.variable:raise ValueError('Different polynomial variables')
            nn,dd=reduce_terms(n.terms,d.terms);n,d=Polynomial(n.variable,nn),Polynomial(d.variable,dd)
        self.n,self.d=n,d
    def add(self,other,reduce=False):return Rational(add(mul(self.n,other.d),mul(other.n,self.d)),mul(self.d,other.d),reduce)
    def snapshot(self):return [snapshot(self.n),snapshot(self.d)]
def reduce_terms(n,d):
    if not d:raise ZeroDivisionError('Zero denominator')
    g=pseudo_gcd(n,d);nn,rn=div_terms(n,g);dd,rd=div_terms(d,g)
    if rn or rd:raise ArithmeticError('Non-exact GCD division')
    scale=dd[max(dd)]
    return ({k:v/scale for k,v in nn.items()},{k:v/scale for k,v in dd.items()})

def terms(value):return dense_to_sparse(value[1]) if value[0]=='dense' else dict(value[1])
def make_terms(kind,data):return (kind,sparse_to_dense(data) if kind=='dense' else data)
def add_term_lists(a,b):
    x,y=terms(a),terms(b)
    return make_terms(a[0],{n:x.get(n,0)+y.get(n,0) for n in x.keys()|y.keys() if x.get(n,0)+y.get(n,0)})
def mul_term_lists(a,b):
    result={}
    for i,x in terms(a).items():
        for j,y in terms(b).items():result[i+j]=result.get(i+j,0)+x*y
    return make_terms(a[0],{n:c for n,c in result.items() if c})
def run_exercise():
    a=('dense',[1,0,1]);b=('sparse',{1:1,0:-1})
    return [add_term_lists(a,b),mul_term_lists(a,b),mul_term_lists(b,a)]
