"""Small SVG implementation of the planar painter operations used in SICPy."""
heart = '<path d="M.5 .88C.38 .73 .07 .51 .07 .29C.07 .05 .38 .01 .5 .23C.62 .01 .93 .05 .93 .29C.93 .51 .62 .73 .5 .88Z"/>'
corner = '<path d="M0 0H1V.18H.18V1H0Z"/>'
def _transform(painter, matrix):
    return '<g transform="' + matrix + '">' + painter + '</g>'
def beside(left, right):
    return _transform(left, 'scale(.5 1)') + _transform(right, 'translate(.5 0) scale(.5 1)')
def stack(top, bottom):
    return _transform(top, 'scale(1 .5)') + _transform(bottom, 'translate(0 .5) scale(1 .5)')
def flip_vert(painter): return _transform(painter, 'translate(0 1) scale(1 -1)')
def flip_horiz(painter): return _transform(painter, 'translate(1 0) scale(-1 1)')
def quarter_turn_left(painter): return _transform(painter, 'rotate(-90 .5 .5)')
def quarter_turn_right(painter): return _transform(painter, 'rotate(90 .5 .5)')
def turn_upside_down(painter): return _transform(painter, 'rotate(180 .5 .5)')
def show(painter):
    svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1" width="320" height="320" fill="currentColor" role="img" aria-label="SICPy painter">' + painter + '</svg>'
    try:
        from js import window
        host = window.frameElement.parentElement
        output = host.querySelector('.tp-interpreter-output')
        element = host.ownerDocument.createElement('div')
        element.style.maxWidth = '100%'
        element.innerHTML = svg
        element.firstElementChild.style.maxWidth = '100%'
        element.firstElementChild.style.height = 'auto'
        output.appendChild(element)
    except ImportError:
        pass  # CPython verifies construction; the browser check verifies the SVG.


def square_of_four(tl, tr, bl, br):
    return lambda painter: stack(beside(tl(painter), tr(painter)),
                            beside(bl(painter), br(painter)))

def identity(x):
    return x

def right_split(painter, n):
    if n == 0:
        return painter
    else:
        smaller = right_split(painter, n - 1)
        return beside(painter, stack(smaller, smaller))

def up_split(painter, n):
    if n == 0:
        return painter
    else:
        smaller = up_split(painter, n - 1)
        return stack(beside(smaller, smaller), painter)

def corner_split(painter, n):
    if n == 0:
        return painter
    else:
        up = up_split(painter, n - 1)
        right = right_split(painter, n - 1)
        top_left = beside(up, up)
        bottom_right = stack(right, right)
        corner = corner_split(painter, n - 1)
        return stack(beside(top_left, corner),
                     beside(painter, bottom_right))

def square_limit(painter, n):
    combine4 = square_of_four(flip_horiz, identity, 
                                    turn_upside_down, flip_vert)
    return combine4(corner_split(painter, n))
