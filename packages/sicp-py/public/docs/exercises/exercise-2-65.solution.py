# Definitions used below.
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
    def union_set(set1, set2):
        if is_none(set1):
            return set2
        elif is_none(set2):
            return set1
        else:
            x1 = head(set1)
            x2 = head(set2)
            return (pair(x1, union_set(tail(set1),
                                       tail(set2)))
                    if x1 == x2
                    else pair(x1, union_set(tail(set1), set2))
                    if x1 < x2
                    else pair(x2, union_set(set1, tail(set2))))

    def length(items):
        return (0 if is_none(items)
                else 1 + length(tail(items)))

    def entry(tree): return head(tree)

    def left_branch(tree): return head(tail(tree))

    def right_branch(tree): return head(tail(tail(tree)))

    def make_tree(entry, left, right):
        return llist(entry, left, right)

    def llist_to_tree(elements):
        return head(partial_tree(elements, length(elements)))
    def partial_tree(elts, n):
        if n == 0:
            return pair(None, elts)
        else:
            left_size = (n - 1) // 2
            left_result = partial_tree(elts, left_size)
            left_tree = head(left_result)
            non_left_elts = tail(left_result)
            right_size = n - (left_size + 1)
            this_entry = head(non_left_elts)
            right_result = partial_tree(tail(non_left_elts), right_size)
            right_tree = head(right_result)
            remaining_elts = tail(right_result)
            return pair(make_tree(this_entry, left_tree, right_tree),
                        remaining_elts)

    def tree_to_llist_2(tree):
        def copy_to_llist(tree, result_list):
            return (result_list
                    if is_none(tree)
                    else copy_to_llist(left_branch(tree),
                             pair(entry(tree),
                                  copy_to_llist(right_branch(tree),
                                               result_list))))
        return copy_to_llist(tree, None)

    def union_set_as_tree(set1, set2):
        list1 = tree_to_llist_2(set1)
        list2 = tree_to_llist_2(set2)
        return llist_to_tree(union_set(list1, list2))

    return tree_to_llist_2(union_set_as_tree(llist_to_tree(llist(1, 3, 5, 7)), llist_to_tree(llist(2, 4, 6, 8))))
