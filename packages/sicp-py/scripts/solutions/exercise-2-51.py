def run_exercise():
    lines = []
    def make_vect(x, y): return (x, y)
    def transform_painter(painter, origin, corner1, corner2):
        def transformed(frame):
            o, e1, e2 = frame
            def coord(v): return (o[0]+v[0]*e1[0]+v[1]*e2[0], o[1]+v[0]*e1[1]+v[1]*e2[1])
            p, a, b = coord(origin), coord(corner1), coord(corner2)
            painter((p, (a[0]-p[0], a[1]-p[1]), (b[0]-p[0], b[1]-p[1])))
        return transformed
    def x_painter(frame):
        o, a, b = frame
        lines.append((o, (o[0]+a[0]+b[0], o[1]+a[1]+b[1])))
        lines.append(((o[0]+a[0], o[1]+a[1]), (o[0]+b[0], o[1]+b[1])))
    unit_frame = ((0, 0), (1, 0), (0, 1))
    def beside(painter1, painter2):
        split_point = make_vect(0.5, 0)
        paint_left  = transform_painter(painter1,
                                        make_vect(0, 0),
                                        split_point,
                                        make_vect(0, 1))
        paint_right = transform_painter(painter2,
                                        split_point,
                                        make_vect(1, 0),
                                        make_vect(0.5, 1))
        def painter(frame):
            paint_left(frame)
            paint_right(frame)
        return painter

    def rotate90(painter):
        return transform_painter(painter,
                                 make_vect(1, 0),
                                 make_vect(1, 1),
                                 make_vect(0, 0))

    def rotate270(painter):
        return transform_painter(
                   painter, 
                   make_vect(0, 1),  # new origin
                   make_vect(0, 0),  # new end of edge1
                   make_vect(1, 0)); # new end of edge2

    def below(painter1, painter2):
        return rotate270(beside(rotate90(painter1),
                                rotate90(painter2)))

    below(x_painter, x_painter)(unit_frame)
    return lines
