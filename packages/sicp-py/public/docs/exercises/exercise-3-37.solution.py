# Definitions used below.
def error(*args):
    """Abort with the given message (Source Academy ``error``)."""
    raise Exception('Error: ' + ' '.join((str(a) for a in args)))

def head(p):
    return p[0]

def is_none(x):
    return x is None

def pair(a, b):
    return [a, b]

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

def tail(p):
    return p[1]

def run_exercise():
    def member(item, x):
        return (None if is_none(x)
                else x if item == head(x)
                else member(item, tail(x)))
    
    def for_each_except(exception, fun, list):
        def loop(items):
            if is_none(items):
                return 'done'
            elif head(items) is exception:
                return loop(tail(items))
            else:
                fun(head(items))
                return loop(tail(items))
        return loop(list)
    
    def inform_about_value(constraint):
        return constraint('I have a value.')
    
    def inform_about_no_value(constraint):
        return constraint('I lost my value.')
    
    def has_value(connector):
        return connector('has_value')
    
    def get_value(connector):
        return connector('value')
    
    def set_value(connector, new_value, informant):
        return connector('set_value')(new_value, informant)
    
    def forget_value(connector, retractor):
        return connector('forget')(retractor)
    
    def connect(connector, new_constraint):
        return connector('connect')(new_constraint)
    
    def make_connector():
        value = False
        informant = False
        constraints = None
        def set_my_value(newval, setter):
            nonlocal value, informant
            if not has_value(me):
                value = newval
                informant = setter
                return for_each_except(setter,
                                       inform_about_value,
                                       constraints)
            elif value != newval:
                error('contradiction', llist(value, newval))
            else:
                return 'ignored'
        def forget_my_value(retractor):
            nonlocal informant
            if retractor is informant:
                informant = False
                return for_each_except(retractor,
                                       inform_about_no_value,
                                       constraints)
            else:
                return 'ignored'
        def connect(new_constraint):
            nonlocal constraints
            if is_none(member(new_constraint, constraints)):
                constraints = pair(new_constraint, constraints)
            else:
                pass
            if has_value(me):
                inform_about_value(new_constraint)
            else:
                pass
            return 'done'
        def me(request):
            if request == 'has_value':
                return informant is not False
            elif request == 'value':
                return value
            elif request == 'set_value':
                return set_my_value
            elif request == 'forget':
                return forget_my_value
            elif request == 'connect':
                return connect
            else:
                error('unknown operation -- connector', request)
        return me
    
    def multiplier(m1, m2, product):
        def process_new_value():
            if ((has_value(m1) and get_value(m1) == 0)
                    or (has_value(m2) and get_value(m2) == 0)):
                set_value(product, 0, me)
            elif has_value(m1) and has_value(m2):
                set_value(product, get_value(m1) * get_value(m2), me)
            elif has_value(product) and has_value(m1):
                set_value(m2, get_value(product) / get_value(m1), me)
            elif has_value(product) and has_value(m2):
                set_value(m1, get_value(product) / get_value(m2), me)
            else:
                pass
        def process_forget_value():
            forget_value(product, me)
            forget_value(m1, me)
            forget_value(m2, me)
            process_new_value()
        def me(request):
            if request == 'I have a value.':
                process_new_value()
            elif request == 'I lost my value.':
                process_forget_value()
            else:
                error('unknown request -- multiplier', request)
        connect(m1, me)
        connect(m2, me)
        connect(product, me)
        return me
    
    def adder(a1, a2, sum):
        def process_new_value():
            if has_value(a1) and has_value(a2):
                set_value(sum, get_value(a1) + get_value(a2), me)
            elif has_value(a1) and has_value(sum):
                set_value(a2, get_value(sum) - get_value(a1), me)
            elif has_value(a2) and has_value(sum):
                set_value(a1, get_value(sum) - get_value(a2), me)
            else:
                pass
        def process_forget_value():
            forget_value(sum, me)
            forget_value(a1, me)
            forget_value(a2, me)
            process_new_value()
        def me(request):
            if request == 'I have a value.':
                process_new_value()
            elif request == 'I lost my value.':
                process_forget_value()
            else:
                error('unknown request -- adder', request)
        connect(a1, me)
        connect(a2, me)
        connect(sum, me)
        return me
    
    def constant(value, connector):
        def me(request):
            error('unknown request -- constant', request)
        connect(connector, me)
        set_value(connector, value, me)
        return me
    
    def celsius_fahrenheit_converter(c, f):
        u = make_connector()
        v = make_connector()
        w = make_connector()
        x = make_connector()
        y = make_connector()
        multiplier(c, w, u)
        multiplier(v, x, u)
        adder(v, y, f)
        constant(9, w)
        constant(5, x)
        constant(32, y)
        return 'ok'
    
    C = make_connector()
    F = make_connector()

    def cplus(x,y):
        z=make_connector();adder(x,y,z);return z
    def cminus(x,y):
        z=make_connector();adder(y,z,x);return z
    def cmul(x,y):
        z=make_connector();multiplier(x,y,z);return z
    def cdiv(x,y):
        z=make_connector();multiplier(y,z,x);return z
    def cv(value):
        z=make_connector();constant(value,z);return z
    C=make_connector();F=cplus(cmul(cdiv(cv(9),cv(5)),C),cv(32))
    set_value(C,25,'user');forward=get_value(F)
    forget_value(C,'user');set_value(F,212,'user')
    return [forward,get_value(C),get_value(cminus(cv(8),cv(3)))]
