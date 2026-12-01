from fractions import Fraction
from math import sin,cos,sqrt,atan2
methods={}
def tag(x):return 'rational' if isinstance(x,Fraction) else 'number'
for name,operation in [('sin',sin),('cos',cos),('sqrt',sqrt)]:
    for kind in ('number','rational'):methods[name,kind]=operation
def generic(name,x):return methods[name,tag(x)](x)
def make_complex(real,imag):return (real,imag)
def add_complex(a,b):return (a[0]+b[0],a[1]+b[1])
def mul_complex(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def magnitude(z):return generic('sqrt',z[0]*z[0]+z[1]*z[1])
def make_polar(radius,angle):return (radius*generic('cos',angle),radius*generic('sin',angle))
def snapshot(z):return [(x.numerator,x.denominator) if isinstance(x,Fraction) else x for x in z]
def run_exercise():
    a=make_complex(Fraction(1,2),Fraction(1,3));b=make_complex(Fraction(1,2),Fraction(-1,3))
    return [snapshot(add_complex(a,b)),snapshot(mul_complex(a,b)),magnitude(a),snapshot(make_polar(Fraction(2),Fraction(0)))]
