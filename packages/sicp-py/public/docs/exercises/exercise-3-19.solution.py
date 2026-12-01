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

def set_tail(p, value):
    p[1] = value

def tail(p):
    return p[1]

def run_exercise():
    def append(list1, list2):
        return (list2 if is_none(list1)
                else pair(head(list1), append(tail(list1), list2)))

    def last_pair(x):
        return (x if is_none(tail(x))
                else last_pair(tail(x)))

    def make_cycle(x):
        set_tail(last_pair(x), x)
        return x

    def contains_cycle(x):
        def detect_cycle(fast, slow):
            return (False if is_none(fast) or is_none(tail(fast))
                    else True if fast is slow
                    else detect_cycle(tail(tail(fast)), tail(slow)))
        return detect_cycle(tail(x), x)

    c = make_cycle(llist('c', 'd', 'e'))
    c1 = append(llist('a', 'b'), c)

    return contains_cycle(c1)
