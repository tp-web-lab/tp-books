def memo(fun):
    already_run = False
    result = None
    def memoized():
        nonlocal already_run, result
        if not already_run:
            result = fun()
            already_run = True
            return result
        else:
            return result
    return memoized

def square_4():
    result = 4 * 4
    print('multiplication carried out')
    return result

memo_square_4 = memo(square_4)
print(memo_square_4())  # shows multipl..
