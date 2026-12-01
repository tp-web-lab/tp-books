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

def run_exercise():
    def append(list1, list2):
        return (list2 if is_none(list1)
                else pair(head(list1), append(tail(list1), list2)))

    def reverse(items):
        return (None if is_none(items)
                else append(reverse(tail(items)),
                                        pair(head(items), None)))

    return reverse(llist(1, 4, 5, 9, 16, 25))
