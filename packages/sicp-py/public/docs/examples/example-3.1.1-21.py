# Definitions used below.
def error(*args):
    """Abort with the given message (Source Academy ``error``)."""
    raise Exception('Error: ' + ' '.join((str(a) for a in args)))

def make_account(balance):
    def withdraw(amount):
        nonlocal balance
        if balance >= amount:
            balance = balance - amount
            return balance
        else:
            return 'Insufficient funds'
    def deposit(amount):
        nonlocal balance
        balance = balance + amount
        return balance
    def dispatch(m):
        return (withdraw if m == 'withdraw'
                else deposit if m == 'deposit'
                else error('unknown request -- make_account', m))
    return dispatch

acc = make_account(100)

print(acc('withdraw')(50))

print(acc('withdraw')(60))

print(acc('deposit')(40))
