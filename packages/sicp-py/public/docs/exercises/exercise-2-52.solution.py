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

def polyline(points):return list(zip(points,points[1:]))
wave_segments=(polyline([(0,.65),(.15,.4),(.3,.6),(.4,.6),(.35,.85),(.4,1)])+
               polyline([(.6,1),(.65,.85),(.6,.6),(.75,.6),(1,.35)])+
               polyline([(1,.15),(.6,.4),(.75,0)])+
               polyline([(.6,0),(.5,.3),(.4,0)])+
               polyline([(.25,0),(.4,.45),(.3,.5),(.15,.25),(0,.45)]))
wave=segments_to_painter(wave_segments)
smiling_wave=segments_to_painter(wave_segments+polyline([(.43,.78),(.5,.74),(.57,.78)]))
def corner_split(p,n):
    if n==0:return p
    up=up_split(p,n-1);right=right_split(p,n-1);corner=corner_split(p,n-1)
    return beside(below(p,up),below(right,corner))
def square_of_four(tl,tr,bl,br):
    return lambda p:below(beside(bl(p),br(p)),beside(tl(p),tr(p)))
def square_limit(p,n):
    # Reverse the horizontal orientation of each quarter to face outward.
    combine=square_of_four(lambda x:x,flip_horiz,flip_vert,rotate180)
    return combine(corner_split(p,n))
def run_exercise():return [len(wave(unit_frame)),len(smiling_wave(unit_frame)),len(corner_split(smiling_wave,2)(unit_frame)),len(square_limit(smiling_wave,2)(unit_frame))]
