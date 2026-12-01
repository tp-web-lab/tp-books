# Definitions used below.
def set_head(p, value):
    p[0] = value

def set_tail(p, value):
    p[1] = value

# The book proposes a primitive function get_new_pair.
# Since Python does not provide such a function, let's
# define it as follows, for the sake of the example.

def get_new_pair():
    return [None, None]

def pair(x, y):
    fresh = get_new_pair()
    set_head(fresh, x)
    set_tail(fresh, y)
    return fresh
