# Definitions used below.
def head(p):
    return p[0]

def pair(a, b):
    return [a, b]

def set_head(p, value):
    p[0] = value

def set_tail(p, value):
    p[1] = value

def tail(p):
    return p[1]

def front_ptr(queue):
    return head(queue)

def rear_ptr(queue):
    return tail(queue)

def set_front_ptr(queue, item):
    set_head(queue, item)

def set_rear_ptr(queue, item):
    set_tail(queue, item)

q = pair(1, 2)
set_front_ptr(q, 42)
