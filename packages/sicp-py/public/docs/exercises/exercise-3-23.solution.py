def make_deque():return [None,None]
def is_empty_deque(q):return q[0] is None
def front_deque(q):
    if is_empty_deque(q):raise IndexError('Empty deque')
    return q[0][0]
def rear_deque(q):
    if is_empty_deque(q):raise IndexError('Empty deque')
    return q[1][0]
def front_insert_deque(q,value):
    node=[value,[None,q[0]]]
    if q[0] is None:q[1]=node
    else:q[0][1][0]=node
    q[0]=node
    return q
def rear_insert_deque(q,value):
    node=[value,[q[1],None]]
    if q[1] is None:q[0]=node
    else:q[1][1][1]=node
    q[1]=node
    return q
def front_delete_deque(q):
    value=front_deque(q);q[0]=q[0][1][1]
    if q[0] is None:q[1]=None
    else:q[0][1][0]=None
    return value
def rear_delete_deque(q):
    value=rear_deque(q);q[1]=q[1][1][0]
    if q[1] is None:q[0]=None
    else:q[1][1][1]=None
    return value
def run_exercise():
    q=make_deque();rear_insert_deque(q,2);front_insert_deque(q,1);rear_insert_deque(q,3)
    values=[front_delete_deque(q),rear_delete_deque(q),rear_delete_deque(q),is_empty_deque(q)]
    try:front_deque(q)
    except IndexError:values.append('empty rejected')
    return values
