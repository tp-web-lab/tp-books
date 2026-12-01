from numbers import Number
def attach_tag(tag,value):return value if tag=='python_number' else (tag,value)
def type_tag(value):
    if isinstance(value,Number):return 'python_number'
    if isinstance(value,tuple) and len(value)==2:return value[0]
    raise TypeError('Invalid tagged datum')
def contents(value):return value if isinstance(value,Number) else value[1]
def run_exercise():
    a=attach_tag('python_number',5);b=attach_tag('rational',(2,3))
    return [a,type_tag(a),contents(a),type_tag(b),contents(b)]
