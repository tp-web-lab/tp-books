# Definitions used below.
def error(*args):
    """Abort with the given message (Source Academy ``error``)."""
    raise Exception('Error: ' + ' '.join((str(a) for a in args)))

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

def run_exercise():
    def make_leaf(symbol, weight):
        return llist('leaf', symbol, weight)
    def is_leaf(object):
        return head(object) == 'leaf'
    def symbol_leaf(x): return head(tail(x))

    def weight_leaf(x): return head(tail(tail(x)))

    def left_branch(tree): return head(tail(tree))

    def right_branch(tree): return head(tail(tail(tree)))

    def symbols(tree):
        return (llist(symbol_leaf(tree))
                if is_leaf(tree)
                else head(tail(tail(tail(tree)))))
    def weight(tree):
        return (weight_leaf(tree)
                if is_leaf(tree)
                else head(tail(tail(tail(tail(tree))))))

    def member(item, x):
        return (None if is_none(x)
                else x if item == head(x)
                else member(item, tail(x)))

    def append(list1, list2):
        return (list2 if is_none(list1)
                else pair(head(list1), append(tail(list1), list2)))

    def make_code_tree(left, right):
        return llist('code_tree', left, right,
                     append(symbols(left), symbols(right)),
                     weight(left) + weight(right))

    def decode(bits, tree):
        def decode_1(bits, current_branch):
            if is_none(bits):
                return None
            else:
                next_branch = choose_branch(head(bits),
                                            current_branch)
                return (pair(symbol_leaf(next_branch),
                             decode_1(tail(bits), tree))
                        if is_leaf(next_branch)
                        else decode_1(tail(bits), next_branch))
        return decode_1(bits, tree)

    def choose_branch(bit, branch):
        return (left_branch(branch)
                if bit == 0
                else right_branch(branch)
                if bit == 1
                else error('bad bit -- choose_branch', bit))

    # encode_symbol function to be written by students

    def encode(message, tree):
        return (None
                if is_none(message)
                else append(encode_symbol(head(message), tree),
                            encode(tail(message), tree)))

    sample_tree = make_code_tree(make_leaf('A', 4),
                                 make_code_tree(make_leaf('B', 2),
                                                make_code_tree(
                                                    make_leaf('D', 1),
                                                    make_leaf('C', 1))))
    sample_message = llist(0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0)

    def encode_symbol(symbol, tree):
        def contains_symbol(symbol, current_tree):
            return not is_none(member(symbol, symbols(current_tree)))
        if is_leaf(tree):
            return None
        else:
            left_tree = left_branch(tree)
            right_tree = right_branch(tree)
            return (pair(0, encode_symbol(symbol, left_tree))
                    if contains_symbol(symbol, left_tree)
                    else pair(1, encode_symbol(symbol, right_tree))
                    if contains_symbol(symbol, right_tree)
                    else error('symbol not found -- encode_symbol'))

    return encode(decode(sample_message, sample_tree), sample_tree) == sample_message
