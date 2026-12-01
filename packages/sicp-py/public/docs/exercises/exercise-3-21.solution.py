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

def set_head(p, value):
    p[0] = value

def set_tail(p, value):
    p[1] = value

def tail(p):
    return p[1]

def run_exercise():
    def make_queue():
        return pair(None, None)

    def front_ptr(queue):
        return head(queue)

    def rear_ptr(queue):
        return tail(queue)

    def set_front_ptr(queue, item):
        set_head(queue, item)

    def set_rear_ptr(queue, item):
        set_tail(queue, item)

    def insert_queue(queue, item):
        new_pair = pair(item, None)
        if is_empty_queue(queue):
            set_front_ptr(queue, new_pair)
            set_rear_ptr(queue, new_pair)
        else:
            set_tail(rear_ptr(queue), new_pair)
            set_rear_ptr(queue, new_pair)
        return queue

    def is_empty_queue(queue):
        return is_none(front_ptr(queue))

    def delete_queue(queue):
        if is_empty_queue(queue):
            error('delete_queue called with an empty queue', queue)
        else:
            set_front_ptr(queue, tail(front_ptr(queue)))
            return queue

    def print_queue(q):
        return print(head(q))

    q1 = make_queue()
    print_queue(q1)  # prints: None
    insert_queue(q1, 'a')
    print_queue(q1)  # prints: ['a', None]
    insert_queue(q1, 'b')
    print_queue(q1)  # prints: ['a', ['b', None]]
    delete_queue(q1)
    return print_queue(q1)
