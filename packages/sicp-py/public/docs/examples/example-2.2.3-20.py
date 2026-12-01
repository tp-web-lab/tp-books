# Definitions used below.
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

def map(fun, items):
    return (None if is_none(items)
            else pair(fun(head(items)),
                      map(fun, tail(items))))

def filter(predicate, sequence):
    return (None if is_none(sequence)
            else pair(head(sequence),
                      filter(predicate, tail(sequence)))
            if predicate(head(sequence))
            else filter(predicate, tail(sequence)))

def reduce(op, initial, sequence):
    return (initial if is_none(sequence)
            else op(head(sequence),
                    reduce(op, initial, tail(sequence))))

def salary_of_highest_paid_programmer(records):
    return reduce(max,
                  0,
                  map(salary,
                      filter(is_programmer, records)))

my_records = llist(llist('Linus', 'programmer', 30000),
                         llist('Richard', 'programmer', 25000),
                         llist('Bill', 'manager', 2500000))
def is_programmer(record):
    return head(tail(record)) == 'programmer'
def salary(record):
    return head(tail(tail(record)))
