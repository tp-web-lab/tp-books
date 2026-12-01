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

def set_head(p, value):
    p[0] = value

def set_tail(p, value):
    p[1] = value

def tail(p):
    return p[1]

def call_each(functions):
    if is_none(functions):
        return 'done'
    else:
        head(functions)()
        return call_each(tail(functions))

def make_wire():
    signal_value = 0
    action_functions = None
    def set_my_signal(new_value):
        nonlocal signal_value
        if signal_value != new_value:
            signal_value = new_value
            return call_each(action_functions)
        else:
            return 'done'
    def accept_action_function(fun):
        nonlocal action_functions
        action_functions = pair(fun, action_functions)
        fun()
    def dispatch(m):
        return (signal_value if m == 'get_signal'
                else set_my_signal if m == 'set_signal'
                else accept_action_function if m == 'add_action'
                else error('unknown operation -- wire', m))
    return dispatch

def get_signal(wire):
    return wire('get_signal')

def set_signal(wire, new_value):
    return wire('set_signal')(new_value)

def add_action(wire, action_function):
    return wire('add_action')(action_function)

def make_time_segment(time, queue):
    return pair(time, queue)

def segment_time(s):
    return head(s)

def segment_queue(s):
    return tail(s)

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

def is_empty_queue(queue):
    return is_none(front_ptr(queue))

def insert_queue(queue, item):
    new_pair = pair(item, None)
    if is_empty_queue(queue):
        set_front_ptr(queue, new_pair)
        set_rear_ptr(queue, new_pair)
    else:
        set_tail(rear_ptr(queue), new_pair)
        set_rear_ptr(queue, new_pair)
    return queue

def make_agenda():
    return llist(0)

def current_time(agenda):
    return head(agenda)

def set_current_time(agenda, time):
    set_head(agenda, time)

def segments(agenda):
    return tail(agenda)

def set_segments(agenda, segs):
    set_tail(agenda, segs)

def first_segment(agenda):
    return head(segments(agenda))

def rest_segments(agenda):
    return tail(segments(agenda))

def add_to_agenda(time, action, agenda):
    def belongs_before(segs):
        return is_none(segs) or time < segment_time(head(segs))
    def make_new_time_segment(time, action):
        q = make_queue()
        insert_queue(q, action)
        return make_time_segment(time, q)
    def add_to_segments(segs):
        if segment_time(head(segs)) == time:
            insert_queue(segment_queue(head(segs)), action)
        else:
            rest = tail(segs)
            if belongs_before(rest):
                set_tail(segs, pair(make_new_time_segment(time, action),
                                    tail(segs)))
            else:
                add_to_segments(rest)
    segs = segments(agenda)
    if belongs_before(segs):
        set_segments(agenda,
                     pair(make_new_time_segment(time, action), segs))
    else:
        add_to_segments(segs)

the_agenda = make_agenda()
inverter_delay = 2
and_gate_delay = 3
or_gate_delay = 5

def after_delay(delay, action):
    add_to_agenda(delay + current_time(the_agenda),
                  action,
                  the_agenda)

# contributed by GitHub user clean99

def logical_or(s1, s2):
    return (0 if s1 == 0 and s2 == 0
            else (1 if s2 == 0 or s2 == 1
                  else error('invalid signal', s2))
                if s1 == 0 or s1 == 1
            else error('invalid signal', s1))

# contributed by GitHub user clean99

def or_gate(a1, a2, output):
    def or_action_function():
        new_value = logical_or(get_signal(a1),
                               get_signal(a2))
        after_delay(or_gate_delay,
                    lambda: set_signal(output, new_value))
    add_action(a1, or_action_function)
    add_action(a2, or_action_function)
    return 'ok'

def logical_and(s1, s2):
    return (1 if s1 == 1 and s2 == 1
            else (0 if s2 == 0 or s2 == 1
                  else error('invalid signal', s2))
                if s1 == 0 or s1 == 1
            else error('invalid signal', s1))

def and_gate(a1, a2, output):
    def and_action_function():
        new_value = logical_and(get_signal(a1),
                                get_signal(a2))
        after_delay(and_gate_delay,
                    lambda: set_signal(output, new_value))
    add_action(a1, and_action_function)
    add_action(a2, and_action_function)
    return 'ok'

def inverter(input, output):
    def invert_input():
        new_value = logical_not(get_signal(input))
        after_delay(inverter_delay,
                    lambda: set_signal(output, new_value))
    add_action(input, invert_input)
    return 'ok'

def logical_not(s):
    return (1 if s == 0
            else 0 if s == 1
            else error('invalid signal', s))

def half_adder(a, b, s, c):
    d = make_wire()
    e = make_wire()
    or_gate(a, b, d)
    and_gate(a, b, c)
    inverter(c, e)
    and_gate(d, e, s)
    return 'ok'

def probe(name, wire):
    add_action(wire,
               lambda: print(name + ' ' +
                               str(current_time(the_agenda)) +
                               ', new value = ' +
                               str(get_signal(wire))))

input_1 = make_wire()
input_2 = make_wire()
sum = make_wire()
carry = make_wire()

probe('sum', sum)

probe('carry', carry)

print(half_adder(input_1, input_2, sum, carry))

print(set_signal(input_1, 1))

def delete_queue(queue):
    if is_empty_queue(queue):
        error('delete_queue called with an empty queue', queue)
    else:
        set_front_ptr(queue, tail(front_ptr(queue)))
        return queue

def remove_first_agenda_item(agenda):
    q = segment_queue(first_segment(agenda))
    delete_queue(q)
    if is_empty_queue(q):
        set_segments(agenda, rest_segments(agenda))
    else:
        pass

def is_empty_agenda(agenda):
    return is_none(segments(agenda))

def front_queue(queue):
    return (error('front_queue called with an empty queue', queue)
            if is_empty_queue(queue)
            else head(front_ptr(queue)))

def first_agenda_item(agenda):
    if is_empty_agenda(agenda):
        error('agenda is empty -- first_agenda_item')
    else:
        first_seg = first_segment(agenda)
        set_current_time(agenda, segment_time(first_seg))
        return front_queue(segment_queue(first_seg))

def propagate():
    if is_empty_agenda(the_agenda):
        return 'done'
    else:
        first_item = first_agenda_item(the_agenda)
        first_item()
        remove_first_agenda_item(the_agenda)
        return propagate()

print(propagate())

print(set_signal(input_2, 1))
