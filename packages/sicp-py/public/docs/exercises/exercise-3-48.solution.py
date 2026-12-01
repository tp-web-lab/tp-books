# Ordered acquisition prevents circular wait: every dependency goes upward.
# This demonstration records lock order in the browser's single-threaded runtime.
def make_account(number,balance,events):
    account={'number':number,'balance':balance}
    def serializer(f):
        def protected(*args):
            events.append(('acquire',number))
            try:return f(*args)
            finally:events.append(('release',number))
        return protected
    account['serializer']=serializer
    return account
def exchange(a,b):a['balance'],b['balance']=b['balance'],a['balance']
def serialized_exchange(a,b):
    if a is b:return
    if a['number']==b['number']:raise ValueError('Account numbers must be unique')
    low,high=sorted((a,b),key=lambda x:x['number'])
    return low['serializer'](high['serializer'](exchange))(a,b)
def run_exercise():
    events=[];a=make_account(1,10,events);b=make_account(2,20,events)
    serialized_exchange(b,a)
    return [a['balance'],b['balance'],events]
