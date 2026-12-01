"""Use the interpreter's value display instead of a terminal print wrapper."""
import ast
import symtable

def query_expression(code, expression):
    value = expression.value
    symbols = symtable.symtable(code, '<example>', 'exec')
    printed = (isinstance(value, ast.Call)
               and isinstance(value.func, ast.Name) and value.func.id == 'print'
               and len(value.args) == 1 and not value.keywords
               and not isinstance(value.args[0], ast.Starred))
    if printed:
        symbol = symbols.lookup('print')
        if not symbol.is_assigned() and not symbol.is_imported():
            query = ast.get_source_segment(code, value.args[0]).strip()
            try:
                ast.parse(query, mode='eval')
            except SyntaxError:
                query = '(' + query + ')'
            return query
    return ast.get_source_segment(code, expression).strip()
