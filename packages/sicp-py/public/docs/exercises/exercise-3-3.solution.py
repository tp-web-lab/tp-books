def run_exercise():
    def make_account(balance, p):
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
        def dispatch(q, m):
            if p == q:
                return (withdraw if m == 'withdraw'
                        else deposit if m == 'deposit'
                        else 'unknown request -- make_account')
            else:
                return lambda q: 'Incorrect password'
        return dispatch

    a = make_account(100, 'eva')
    a('eva', 'withdraw')(50)  # withdraws 50
    return a('ben', 'withdraw')(40)
