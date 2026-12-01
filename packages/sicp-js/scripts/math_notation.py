"""Split source pseudo-code before HTML escaping; only unescaped dollars delimit TeX."""
import html

def fragments(line):
    start=0
    opening=None
    slashes=0
    for i,char in enumerate(line):
        if char=='$' and slashes % 2 == 0:
            if opening is None:
                if i>start:yield False,line[start:i]
                opening=i
            else:
                yield True,line[opening+1:i]
                opening=None
                start=i+1
        slashes=slashes+1 if char=='\\' else 0
    if opening is not None:
        yield False,line[opening:]
    elif start<len(line):
        yield False,line[start:]

def render_pseudocode(code):
    def line_html(line):
        return ''.join('<tp-math value="'+html.escape(value,quote=True)+'"></tp-math>' if math and value else html.escape(value,quote=True) for math,value in fragments(line))
    return '\n\n'+''.join('<p>'+line_html(line)+'</p>' for line in code.splitlines())+'\n\n'
