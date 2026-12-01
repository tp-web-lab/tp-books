# Definitions used below.
def error(*args):
    """Abort with the given message (Source Academy ``error``)."""
    raise Exception('Error: ' + ' '.join((str(a) for a in args)))

def head(p):
    return p[0]

def pair(a, b):
    return [a, b]

def llist(*args):
    result = None
    for x in reversed(args):
        result = pair(x, result)
    return result

def set_head(p, value):
    p[0] = value

def test_and_set(cell):
    previous = head(cell)
    set_head(cell, True)
    return previous

# SICPy 3.4.2

def make_mutex():
    cell = llist(False)
    def the_mutex(m):
        return ((the_mutex('acquire')  # retry
                     if test_and_set(cell)
                 else True)
                   if m == 'acquire'
                else clear(cell) if m == 'release'
                else error('unknown request -- mutex', m))
    return the_mutex

def clear(cell):
    set_head(cell, False)

def make_serializer():
    mutex = make_mutex()
    def serializer(f):
        def serialized_f(*args, **kwargs):
            mutex('acquire')
            val = f(*args, **kwargs)
            mutex('release')
            return val
        return serialized_f
    return serializer

def make_account_and_serializer(balance):
    def withdraw(amount):
        nonlocal balance
        if balance >= amount:
            balance = balance - amount
            return balance
        else:
            return 'Insufficient funds'
    def deposit(amount):
        nonlocal balance
        balance = balance + amount
        return balance
    balance_serializer = make_serializer()
    return lambda m: (withdraw if m == 'withdraw'
                      else deposit if m == 'deposit'
                      else balance if m == 'balance'
                      else balance_serializer if m == 'serializer'
                      else error('unknown request -- make_account', m))

def deposit(account, amount):
    s = account('serializer')
    d = account('deposit')
    s(d)(amount)

my_account = make_account_and_serializer(100)

deposit(my_account, 200)
