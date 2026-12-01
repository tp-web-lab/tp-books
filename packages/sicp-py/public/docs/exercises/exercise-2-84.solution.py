from fractions import Fraction
from math import isfinite
# Promotion edges define the ordering; apply_generic contains no fixed rank table.
promotions={
    'integer':('rational',lambda x:Fraction(x)),
    'rational':('real',float),
    'real':('complex',complex),
}
def promote(x):
    target,convert=promotions[x[0]]
    return (target,convert(x[1]))
def ancestors(x):
    result=[x]
    while x[0] in promotions:
        x=promote(x);result.append(x)
    return result
methods={('add',tag):lambda x,y:x+y for tag in ('integer','rational','real','complex')}
def apply_generic(operation,a,b):
    left=ancestors(a);right={x[0]:x for x in ancestors(b)}
    for tag,value in left:
        if tag in right and (operation,tag) in methods:return (tag,methods[operation,tag](value,right[tag][1]))
    raise TypeError('No common method')
def project(x):
    tag,value=x
    if tag=='complex':return ('real',value.real)
    if tag=='real':
        if not isfinite(value):raise ValueError('Non-finite real')
        return ('rational',Fraction(value))
    if tag=='rational':return ('integer',value.numerator//value.denominator)
    return None
def drop(x):
    while True:
        lower=project(x)
        if lower is None or promote(lower)[1]!=x[1]:return x
        x=lower
def snapshot(x):
    tag,value=x
    if isinstance(value,Fraction):value=(value.numerator,value.denominator)
    elif isinstance(value,complex):value=(value.real,value.imag)
    return (tag,value)
def run_exercise():return [snapshot(apply_generic('add',('integer',2),('rational',Fraction(1,2)))),snapshot(apply_generic('add',('rational',Fraction(1,2)),('complex',complex(2,3))))]
