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

def for_each(fun, items):
    if is_none(items):
        return None
    else:
        fun(head(items))
        for_each(fun, tail(items))

def llist_ref(items, n):
    return (head(items) if n == 0
            else llist_ref(tail(items), n - 1))

def make_vect(x, y):
    return pair(x, y)
def xcor_vect(vector):
    return head(vector)
def ycor_vect(vector):
    return tail(vector)
def scale_vect(factor, vector):
    return make_vect(factor * xcor_vect(vector), 
                     factor * ycor_vect(vector))
def add_vect(vector1, vector2):
    return make_vect(xcor_vect(vector1)  
                     + xcor_vect(vector2), 
                     ycor_vect(vector1)  
                     + ycor_vect(vector2))
def sub_vect(vector1, vector2):
    return make_vect(xcor_vect(vector1)  
                     - xcor_vect(vector2), 
                     ycor_vect(vector1)  
                     - ycor_vect(vector2))

def make_frame(origin, edge1, edge2):
    return llist(origin, edge1, edge2)
def origin_frame(frame):
    return llist_ref(frame, 0)
def edge1_frame(frame):
    return llist_ref(frame, 1)
def edge2_frame(frame):
    return llist_ref(frame, 2)

def frame_coord_map(frame):
    return lambda v: add_vect(origin_frame(frame), 
                         add_vect(scale_vect(xcor_vect(v), 
                                             edge1_frame(frame)), 
                                  scale_vect(ycor_vect(v), 
                                             edge2_frame(frame))))

def make_segment(v_start, v_end):
    return pair(v_start, v_end)
def start_segment(v):
    return head(v)
def end_segment(v):
    return tail(v)

# 'drawing a line' here simulated
# by printing the coordinates of
# the start and end of the line
def draw_line(v_start, v_end):
    print('line starting at')
    print(v_start)
    print('line ending at')
    print(v_end)

def segments_to_painter(segment_list):
    return lambda frame: \
             for_each(lambda segment:
                        draw_line(
                            frame_coord_map(frame)
                                (start_segment(segment)), 
                            frame_coord_map(frame)
                                (end_segment(segment))), 
                      segment_list)

my_origin = make_vect(1, 2)
my_edge_1 = make_vect(3, 4)
my_edge_2 = make_vect(5, 6)
my_frame = make_frame(my_origin, my_edge_1, my_edge_2)

my_start_1 = make_vect(0, 1)
my_end_1 = make_vect(1, 1)
my_segment_1 = make_segment(my_start_1, my_end_1)

my_start_2 = make_vect(0, 2)
my_end_2 = make_vect(2, 2)
my_segment_2 = make_segment(my_start_2, my_end_2)

my_painter = segments_to_painter(
                 llist(my_segment_1, my_segment_2))
