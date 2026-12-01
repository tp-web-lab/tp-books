from heapq import heappush,heappop
from itertools import count
class Agenda:
    def __init__(self):self.time=0;self.events=[];self.sequence=count()
    def after(self,delay,action):heappush(self.events,(self.time+delay,next(self.sequence),action))
    def propagate(self):
        while self.events:
            self.time,_,action=heappop(self.events);action()
class Wire:
    def __init__(self):self.signal=0;self.actions=[]
    def set(self,value):
        if value not in (0,1):raise ValueError('A wire carries 0 or 1')
        if value!=self.signal:
            self.signal=value
            for action in self.actions[:]:action()
    def add_action(self,action):self.actions.append(action);action()
def gate(agenda,operation,inputs,output,delay):
    def action():
        value=operation(*(wire.signal for wire in inputs))
        agenda.after(delay,lambda:output.set(value))
    for wire in inputs:wire.add_action(action)
def inverter(a,x,y):gate(a,lambda v:1-v,[x],y,2)
def and_gate(a,x,y,z):gate(a,lambda x,y:x&y,[x,y],z,3)
def or_gate(a,x,y,z):gate(a,lambda x,y:x|y,[x,y],z,5)
def half_adder(a,x,y,s,c):
    d,e=Wire(),Wire();or_gate(a,x,y,d);and_gate(a,x,y,c);inverter(a,c,e);and_gate(a,d,e,s)
def full_adder(a,x,y,carry,s,out):
    t,c1,c2=Wire(),Wire(),Wire();half_adder(a,y,carry,t,c1);half_adder(a,x,t,s,c2);or_gate(a,c1,c2,out)
def ripple_carry_adder(a,xs,ys,sums,carry_out):
    if not(len(xs)==len(ys)==len(sums)):raise ValueError('Mismatched bit counts')
    carry=Wire()
    for i,(x,y,s) in enumerate(zip(xs,ys,sums)):
        next_carry=carry_out if i==len(xs)-1 else Wire()
        full_adder(a,x,y,carry,s,next_carry);carry=next_carry
def add_binary(x,y,width=4):
    a=Agenda();xs=[Wire() for _ in range(width)];ys=[Wire() for _ in range(width)];s=[Wire() for _ in range(width)];carry=Wire()
    ripple_carry_adder(a,xs,ys,s,carry)
    for i in range(width):xs[i].set((x>>i)&1);ys[i].set((y>>i)&1)
    a.propagate()
    return sum(w.signal<<i for i,w in enumerate(s))+(carry.signal<<width)
def run_exercise():return [add_binary(x,y) for x,y in [(0,0),(1,1),(3,5),(15,1),(15,15)]]+[all(add_binary(x,y)==x+y for x in range(16) for y in range(16))]
