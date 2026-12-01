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
    # first_denomination, except_first_denomination
    # and no_more to be given by student

    def cc(amount, coin_values):
        return (1 if amount == 0
                else 0 if amount < 0 or no_more(coin_values)
                else cc(amount, except_first_denomination(coin_values)) +
                     cc(amount - first_denomination(coin_values), coin_values))

    us_coins = llist(50, 25, 10, 5, 1)
    uk_coins = llist(100, 50, 20, 10, 5, 2, 1)

    def first_denomination(coin_values):
        return head(coin_values)
    def except_first_denomination(coin_values):
        return tail(coin_values)
    def no_more(coin_values):
        return is_none(coin_values)

    return cc(100, us_coins)
