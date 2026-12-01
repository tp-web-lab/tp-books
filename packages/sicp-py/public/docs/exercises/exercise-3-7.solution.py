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
    print(a('ben', 'withdraw')(40))  # incorrect password

    def make_joint(linked_acc, linked_pw, joint_pw):
        def joint(input_pw, message):

            # Check authentication for joint account
            if input_pw != joint_pw:
                return lambda x: 'Wrong joint account password'
            else:
                access_linked = linked_acc(linked_pw, message)

                # Check authentication for linked account
                if access_linked(0) == 'Incorrect password':
                    # access_linked(0) does deposit / withdrawal of 0
                    # to test for 'Incorrect password' message.
                    return lambda x: 'Wrong linked account password'
                else:
                    # All authentication passed, return accessed
                    # account to user
                    return access_linked
        return joint

    peter_acc = make_account(100, 'open sesame')
    peter_acc('open sesame', 'withdraw')(10)  # Withdraws 10
    peter_acc('ben', 'withdraw')(40)  # Incorrect password

    # Make Joint Account
    paul_acc = make_joint(peter_acc, 'open sesame', 'rosebud')

    return paul_acc('rosebud', 'withdraw')(50)
