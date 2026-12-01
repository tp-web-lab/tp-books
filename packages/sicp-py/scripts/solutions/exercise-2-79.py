from fractions import Fraction
from math import sin,cos,hypot,atan2
operations={}
def install(operation,types,method):operations[operation,tuple(types)]=method
def type_tag(x):
    if isinstance(x,complex):return 'complex'
    if isinstance(x,Fraction):return 'rational'
    return 'python_number'
def apply_generic(operation,*args):
    types=tuple(type_tag(x) for x in args)
    try:method=operations[operation,types]
    except KeyError:raise TypeError((operation,types))
    return method(*args)
for tag in ('python_number','rational','complex'):
    install('equal',(tag,tag),lambda a,b:a==b)
    install('zero',(tag,),lambda x:x==0)
def is_equal(a,b):return apply_generic('equal',a,b)
def is_equal_to_zero(x):return apply_generic('zero',x)
def run_exercise():return [is_equal(2,2),is_equal(Fraction(1,2),Fraction(2,4)),is_equal(complex(1,2),complex(1,2)),is_equal(complex(1,2),complex(2,1))]
