"""Indent the reading pages without reserializing markup or embedded sources."""
from html.parser import HTMLParser
from pathlib import Path
import re

BLOCKS = set("""
    article blockquote caption dd details div dl dt figcaption figure header h1 h2 h3 h4 h5 h6
    li ol p section summary table tbody td th thead tr ul tp-biblio tp-card tp-equanum
    tp-exercise tp-question tp-global-listof tp-graph-geometric-optics tp-listof tp-post-it tp-sidebar tp-tikz tp-timeline tp-toc
""".split())
PROTECTED = {"code", "math", "pre", "script", "style", "svg", "textarea"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "wbr"}


class PageLayout(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=False)
        self.source = source
        self.lines = [0] + [m.end() for m in re.finditer("\n", source)]
        self.stack = []
        self.breaks = []
        self.feed(source)
        self.close()

    def line_before(self, blank=False):
        line, column = self.getpos()
        end = self.lines[line - 1] + column
        start = end
        while start and self.source[start - 1] in " \t\r\n":
            start -= 1
        space = ("\n\n" if blank else "\n") if start else ""
        self.breaks.append((start, end, space + "  " * len(self.stack)))

    def handle_data(self, data):
        if not self.stack or any(name in PROTECTED for name, _ in self.stack):
            return
        line, column = self.getpos()
        offset = self.lines[line - 1] + column
        indent = "  " * len(self.stack)
        for word in re.finditer(r"[^ \t\r\n]+|\n", data):
            if word[0] == "\n":
                column = -word.end()
            elif (column + word.end() > 100 and word.start() > 0
                  and data[word.start() - 1] == " " and not data[:word.start()].rstrip(" \t").endswith("\n")
                  and data[:word.start()].strip()):
                start = word.start() - 1
                self.breaks.append((offset + start, offset + word.start(), "\n" + indent))
                column = len(indent) - word.start()

    def handle_starttag(self, tag, attrs):
        if tag == "p" and self.stack and self.stack[-1][0] == "p":
            self.stack.pop()
        parent = self.stack[-1][0] if self.stack else None
        protected = any(name in PROTECTED for name, _ in self.stack)
        if not protected and (tag in BLOCKS or parent in {"figure", "tp-tikz", "tp-graph-geometric-optics"}):
            self.line_before(blank=not parent or (parent == "tp-timeline" and tag == "dl"))
            if self.stack:
                self.stack[-1] = (parent, True)
        if tag not in VOID:
            self.stack.append((tag, False))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.stack.pop()

    def handle_endtag(self, tag):
        for i in reversed(range(len(self.stack))):
            if self.stack[i][0] == tag:
                _, multiline = self.stack[i]
                del self.stack[i:]
                if multiline:
                    self.line_before()
                break

    def formatted(self):
        parts = []
        pos = 0
        for start, end, space in self.breaks:
            parts.extend((self.source[pos:start], space))
            pos = end
        return "".join(parts) + self.source[pos:].rstrip() + "\n"


def format_pages(directory):
    for page in directory.glob("*.html"):
        source = page.read_text()
        formatted = PageLayout(source).formatted()
        if formatted != source:
            page.write_text(formatted)


if __name__ == "__main__":
    format_pages(Path(__file__).resolve().parents[1] / "public/docs")
