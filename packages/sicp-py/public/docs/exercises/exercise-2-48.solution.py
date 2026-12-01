# Definitions used below.
def head(p):
    return p[0]

def pair(a, b):
    return [a, b]

def tail(p):
    return p[1]

def run_exercise():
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

    def make_segment(v_start, v_end):
        return pair(v_start, v_end)
    def start_segment(v):
        return head(v)
    def end_segment(v):
        return tail(v)

    my_start = make_vect(0, 1)
    my_end = make_vect(1, 1)
    my_segment = make_segment(my_start, my_end)

    return my_segment
