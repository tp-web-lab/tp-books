def pair(x,y): return [x,y]
def head(p): return p[0]
def tail(p): return p[1]
def llist(*items):
    result = None
    for x in reversed(items): result = pair(x,result)
    return result
def run_exercise():
    first = llist(1,3,llist(5,7),9)
    second = llist(llist(7))
    third = llist(1,llist(2,llist(3,llist(4,llist(5,llist(6,7))))))
    a = head(tail(head(tail(tail(first)))))
    b = head(head(second))
    c = third
    for _ in range(6): c = head(tail(c))
    return [a,b,c]
