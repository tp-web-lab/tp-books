"""Select explicit, readable prerequisites; never load a runtime in a lesson.
The unchanged Apache-2.0 source wheel is only read by this build-time generator.
"""
import ast
import symtable
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG = {}
with zipfile.ZipFile(next((ROOT / 'source/runtime').glob('*.whl'))) as archive:
    for module in ('misc', 'math', 'linked_list', 'pair_mutators', 'list', 'stream', 'mce'):
        for node in ast.parse(archive.read(f'sicp/{module}.py')).body:
            if isinstance(node, ast.ImportFrom):
                continue
            names = []
            if isinstance(node, (ast.FunctionDef, ast.ClassDef)):
                names = [node.name]
            elif isinstance(node, ast.Assign):
                names = [target.id for target in node.targets if isinstance(target, ast.Name)]
            elif isinstance(node, ast.Import):
                names = [alias.asname or alias.name for alias in node.names]
            for name in names:
                CATALOG[name] = ast.unparse(node)

# Elementary representations stay readable at their first introduction.
CATALOG.update({
    'head': 'def head(p):\n    return p[0]',
    'tail': 'def tail(p):\n    return p[1]',
    'set_head': 'def set_head(p, value):\n    p[0] = value',
    'set_tail': 'def set_tail(p, value):\n    p[1] = value',
})

def strip_loader(code):
    lines = code.splitlines()
    tree = ast.parse(code)
    for node in reversed(tree.body):
        if isinstance(node, ast.Try) and any(isinstance(n, ast.ImportFrom) and n.module == 'sicp' for n in ast.walk(node)):
            del lines[node.lineno - 1:node.end_lineno]
        elif isinstance(node, ast.ImportFrom) and node.module == 'sicp':
            del lines[node.lineno - 1:node.end_lineno]
    return '\n'.join(line for line in lines if line != '# Source Academy SICP primitives (local copy, Apache-2.0).').strip() + '\n'

def global_references(code):
    table = symtable.symtable(code, '<lesson>', 'exec')
    bound = {s.get_name() for s in table.get_symbols() if s.is_assigned() or s.is_imported() or s.is_namespace()}
    names = set()
    def visit(scope):
        for symbol in scope.get_symbols():
            if symbol.is_referenced() and symbol.is_global():
                names.add(symbol.get_name())
        for child in scope.get_children():
            visit(child)
    visit(table)
    return names - bound, bound

def localize(code, query=''):
    code = strip_loader(code)
    needed, bound = global_references(code + '\n' + query)
    selected, visiting = [], set()
    def add(name):
        if name in bound or name in visiting or name not in CATALOG:
            return
        visiting.add(name)
        for dependency in sorted(global_references(CATALOG[name])[0]):
            add(dependency)
        selected.append(CATALOG[name])
    for name in sorted(needed):
        add(name)
    prefix = '\n\n'.join(selected)
    if prefix:
        prefix = '# Definitions used below.\n' + prefix + '\n\n'
    return prefix + code
