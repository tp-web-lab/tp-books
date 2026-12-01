# A painter returns transformed segments; each segment is a pair of points.
unit_frame=((0,0),(1,0),(0,1))
def make_vect(x,y):return (x,y)
def frame_coord_map(frame):
    o,a,b=frame
    return lambda v:(o[0]+v[0]*a[0]+v[1]*b[0],o[1]+v[0]*a[1]+v[1]*b[1])
def segments_to_painter(segments):
    def painter(frame):
        coord=frame_coord_map(frame)
        return [(coord(a),coord(b)) for a,b in segments]
    return painter
def transform_painter(painter,origin,c1,c2):
    def transformed(frame):
        m=frame_coord_map(frame);o=m(origin);a=m(c1);b=m(c2)
        return painter((o,(a[0]-o[0],a[1]-o[1]),(b[0]-o[0],b[1]-o[1])))
    return transformed
def beside(left,right):
    a=transform_painter(left,(0,0),(.5,0),(0,1));b=transform_painter(right,(.5,0),(1,0),(.5,1))
    return lambda frame:a(frame)+b(frame)
def below(bottom,top):
    a=transform_painter(bottom,(0,0),(1,0),(0,.5));b=transform_painter(top,(0,.5),(1,.5),(0,1))
    return lambda frame:a(frame)+b(frame)
def flip_horiz(p):return transform_painter(p,(1,0),(0,0),(1,1))
def flip_vert(p):return transform_painter(p,(0,1),(1,1),(0,0))
def rotate180(p):return transform_painter(p,(1,1),(0,1),(1,0))
def rotate270(p):return transform_painter(p,(0,1),(0,0),(1,1))
def split(first,second):
    def recur(p,n):
        if n<0:raise ValueError('Nonnegative split depth required')
        if n==0:return p
        smaller=recur(p,n-1)
        return first(p,second(smaller,smaller))
    return recur
right_split=split(beside,below)
up_split=split(below,beside)
x_painter=segments_to_painter([((0,0),(1,1)),((0,1),(1,0))])

def up_split(p,n):
    if n==0:return p
    smaller=up_split(p,n-1)
    return below(p,beside(smaller,smaller))
def run_exercise():return [len(up_split(x_painter,n)(unit_frame)) for n in range(4)]+[up_split(x_painter,1)(unit_frame)]
