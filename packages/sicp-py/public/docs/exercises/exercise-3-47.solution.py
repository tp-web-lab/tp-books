# Cooperative simulation: each test-and-set is one indivisible scheduler step.
# Native OS threads are not available in the browser.
def test_and_set(cell):
    previous=cell[0];cell[0]=True;return previous
class MutexSemaphore:
    def __init__(self,n):
        if n<1:raise ValueError('Positive capacity required')
        self.capacity=n;self.used=0;self.mutex=[False]
    def acquire(self):
        while True:
            if not test_and_set(self.mutex):
                granted=self.used<self.capacity
                if granted:self.used+=1
                self.mutex[0]=False
                if granted:return
            yield 'waiting'
    def release(self):
        if self.used==0:raise ValueError('Unbalanced release')
        self.used-=1
class AtomicSemaphore:
    def __init__(self,n):
        if n<1:raise ValueError('Positive capacity required')
        self.slots=[[False] for _ in range(n)]
    def acquire(self):
        while True:
            for i,cell in enumerate(self.slots):
                if not test_and_set(cell):return i
            yield 'waiting'
    def release(self,token):
        if not self.slots[token][0]:raise ValueError('Unbalanced release')
        self.slots[token][0]=False
def run_exercise():
    results=[]
    for kind in (MutexSemaphore,AtomicSemaphore):
        s=kind(2);tokens=[]
        for _ in range(2):
            try:next(s.acquire())
            except StopIteration as done:tokens.append(done.value)
        waiting=s.acquire();results.append(next(waiting))
        if kind is AtomicSemaphore:s.release(tokens[0])
        else:s.release()
        try:next(waiting)
        except StopIteration:results.append('acquired after release')
    return results
